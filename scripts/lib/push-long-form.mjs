/**
 * Shared by scripts/push-prp.mjs, push-hair-loss.mjs and push-microneedling.mjs.
 *
 * Pushes one long-form main treatment that has NO sub-treatment pages to Sanity:
 * the main page content, plus the rows shown on it (sub-treatment documents).
 *
 *   • main document — sets the page content and lists the rows in order
 *     (subTreatments). Created first when the content file marks it `create: true`.
 *     Older fields (benefits, ideal, second image, prices) are left in place:
 *     the long-form page does not read them.
 *   • row documents — only the row fields (cardTitle, cardBody, cardLinkLabel,
 *     cardLinkUrl). A row marked `create: true` is created if it is missing
 *     (name, slug, parent, order and its photo); existing rows keep their
 *     name, slug, image and older fields.
 *   • documents listed in <PREFIX>_HIDDEN_IDS are never touched.
 * Safe to re-run: it always sets the same values.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const PROJECT_ID = 'puzajrus';
const DATASET = 'production';
const API_VERSION = 'v2024-01-01';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

/* Load a content file as ESM whatever the Node version / package type. */
async function loadContent(contentFile) {
  const src = fs.readFileSync(path.join(ROOT, contentFile), 'utf8');
  const tmp = path.join(os.tmpdir(), `${path.basename(contentFile, '.js')}-${process.pid}-${Date.now()}.mjs`);
  fs.writeFileSync(tmp, src);
  try {
    return await import(pathToFileURL(tmp).href);
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}

const sections = (list = [], prefix) =>
  list.map((s, i) => ({
    _type: 'pageSection',
    _key: `${prefix}-${i + 1}`,
    heading: s.heading,
    body: s.body,
    ...(s.linkLabel ? { linkLabel: s.linkLabel } : {}),
    ...(s.linkUrl ? { linkUrl: s.linkUrl } : {}),
  }));

const faqs = (list = []) =>
  list.map((f, i) => ({
    _type: 'faq',
    _key: `faq-${i + 1}`,
    q: f.q,
    a: f.a,
    ...(f.linkLabel && f.linkUrl ? { linkLabel: f.linkLabel, linkUrl: f.linkUrl } : {}),
  }));

/* Sanity image field for a photo that is already in the library (from its CDN address). */
function imageField(url) {
  const m = typeof url === 'string' && url.match(/\/([0-9a-f]{40})-(\d+x\d+)\.([a-z0-9]+)(?:\?|$)/i);
  return m ? { _type: 'image', asset: { _type: 'reference', _ref: `image-${m[1]}-${m[2]}-${m[3]}` } } : null;
}

/* Split a field map into Sanity `set` (values) and `unset` (empty values). */
function setUnset(fields) {
  const set = {};
  const unset = [];
  for (const [k, v] of Object.entries(fields)) {
    if (v === null || v === undefined || v === '') unset.push(k);
    else set[k] = v;
  }
  return { set, unset };
}

function buildMutations(c, prefix) {
  const slug = c[`${prefix}_SLUG`];
  const mainId = c[`${prefix}_MAIN_ID`];
  const m = c[`${prefix}_MAIN`];
  const subs = c[`${prefix}_SUBS`];
  const parentRef = { _type: 'reference', _ref: mainId };
  const mutations = [];
  const summary = [];

  // A new main treatment has to exist before its rows can point to it.
  if (m.create) {
    const image = imageField(m.image);
    mutations.push({
      createIfNotExists: {
        _id: mainId,
        _type: 'mainTreatment',
        label: m.label,
        slug: { _type: 'slug', current: slug },
        num: m.num,
        ...(image ? { image } : {}),
      },
    });
  }

  for (const s of subs) {
    if (s.create) {
      const image = imageField(s.image);
      mutations.push({
        createIfNotExists: {
          _id: s._id,
          _type: 'subTreatment',
          label: s.label,
          slug: { _type: 'slug', current: s.slug },
          parentTreatment: parentRef,
          num: s.num,
          ...(image ? { image } : {}),
        },
      });
    }
    // Rows: only the fields shown in the row on the main page.
    const { set, unset } = setUnset({
      cardTitle: s.cardTitle,
      cardBody: s.cardBody,
      cardLinkLabel: s.cardLinkLabel,
      cardLinkUrl: s.cardLinkUrl,
    });
    mutations.push({ patch: { id: s._id, set, ...(unset.length ? { unset } : {}) } });
    summary.push({
      id: s._id,
      shows: `row: ${s.cardTitle}`,
      action: s.create ? 'create if missing + row fields' : 'update row fields',
      image: s.image ? 'kept' : 'none (add in Studio)',
      sections: '—',
      faqs: '—',
      link: s.cardLinkUrl || '—',
    });
  }

  const main = setUnset({
    seoTitle: m.seoTitle,
    seoDescription: m.seoDescription,
    heroTitle: m.heroTitle,
    tagline: m.tagline,
    description: m.description,
    heroCtaLabel: m.heroCtaLabel,
    introSections: sections(m.introSections, 'intro'),
    treatmentsHeading: m.treatmentsHeading,
    treatmentsIntro: m.treatmentsIntro,
    pageSections: sections(m.pageSections, 'section'),
    faqHeading: m.faqHeading,
    faqs: faqs(m.faqs),
    ctaHeading: m.ctaHeading,
    ctaBody: m.ctaBody,
    ctaAddress: m.ctaAddress,
    ctaPhone: m.ctaPhone,
    ctaLabel: m.ctaLabel,
    subTreatments: subs.map((s) => ({ _type: 'reference', _ref: s._id, _key: `sub-${s.slug}` })),
  });
  mutations.push({ patch: { id: mainId, set: main.set, ...(main.unset.length ? { unset: main.unset } : {}) } });
  summary.push({
    id: mainId,
    shows: `/main-treatments/${slug}`,
    action: m.create ? 'create if missing + update' : 'update',
    image: 'kept',
    sections: m.introSections.length + m.pageSections.length,
    faqs: m.faqs.length,
    link: `${subs.length} rows listed`,
  });

  return { mutations, summary };
}

/**
 * @param {object} o
 * @param {string} o.contentFile  path from the project root, e.g. 'src/data/prpContent.js'
 * @param {string} o.prefix       export prefix in that file, e.g. 'PRP' (PRP_MAIN, PRP_SUBS …)
 * @param {string} o.outName      dry-run file name: scripts/out/<outName>-mutations.json
 */
export async function pushLongForm({ contentFile, prefix, outName }) {
  const APPLY = process.argv.includes('--apply');
  const content = await loadContent(contentFile);
  const { mutations, summary } = buildMutations(content, prefix);

  const outDir = path.join(ROOT, 'scripts/out');
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, `${outName}-mutations.json`);
  fs.writeFileSync(outFile, JSON.stringify({ mutations }, null, 2));

  console.table(summary);
  console.log(`\n${mutations.length} mutations written to ${path.relative(ROOT, outFile)}`);
  const hidden = content[`${prefix}_HIDDEN_IDS`] || [];
  console.log('Not touched (not shown as rows):', hidden.length ? hidden.join(', ') : '—');

  if (!APPLY) {
    console.log('\nDry run only — nothing was sent to Sanity. Add --apply to write.');
    return;
  }

  const TOKEN = process.env.SANITY_TOKEN;
  if (!TOKEN) {
    console.error('\nERROR: set SANITY_TOKEN (Editor token) to apply.');
    process.exit(1);
  }

  const base = `https://${PROJECT_ID}.api.sanity.io/${API_VERSION}/data`;
  const headers = { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' };

  // Warn about unpublished drafts: Studio would show those instead of the new content.
  const ids = summary.map((s) => `drafts.${s.id}`);
  const draftRes = await fetch(`${base}/query/${DATASET}?query=${encodeURIComponent('*[_id in $ids]._id')}&$ids=${encodeURIComponent(JSON.stringify(ids))}`, { headers });
  const drafts = (await draftRes.json()).result || [];
  if (drafts.length) {
    console.warn('\nWARNING: these documents have unpublished drafts in Studio (they will hide the new content there):');
    drafts.forEach((d) => console.warn('  -', d));
  }

  const res = await fetch(`${base}/mutate/${DATASET}?returnIds=true&visibility=sync`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ mutations }),
  });
  const body = await res.json();
  if (!res.ok) {
    console.error('\nSanity rejected the changes:', JSON.stringify(body, null, 2));
    process.exit(1);
  }
  console.log(`\nDone. Transaction ${body.transactionId}: ${body.results.length} operations applied.`);
  console.log('Rebuild and deploy the site so the static pages pick up the new content.');
}
