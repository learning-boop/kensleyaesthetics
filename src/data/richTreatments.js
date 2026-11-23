/**
 * Treatments whose pages use the long-form layout (content sections,
 * treatment rows, closing call to action).
 *
 * Most of them also have their own sub-treatment pages at
 * /main-treatments/<slug>/<sub-slug> (SUB_PAGE_PARENTS). PRP, Hair Loss
 * Treatments and Microneedling are long-form too, but their rows have no
 * pages of their own (prpContent.js, hairLossContent.js, microneedlingContent.js).
 *
 * Sub-treatment pages were removed site-wide in Nov 2026. Only the
 * treatments listed in SUB_PAGE_PARENTS have them again; every other
 * /main-treatments/<slug>/<sub> URL still answers 410 Gone (public/.htaccess).
 *
 * Slugs in this file are the short ones stored in Sanity ("dermal-fillers").
 * The page address adds the location ending: see src/lib/treatmentUrls.js.
 *
 * Sanity is the source of truth. The local content below is used only
 * until the new fields have been pushed to Sanity (or if Sanity can't be
 * reached at build time), so the pages can be previewed locally first.
 */
import {
  DERMAL_FILLERS_SLUG,
  DERMAL_FILLERS_MAIN,
  DERMAL_FILLERS_SUBS,
} from './dermalFillersContent';
import {
  ANTI_WRINKLE_SLUG,
  ANTI_WRINKLE_MAIN,
  ANTI_WRINKLE_SUBS,
} from './antiWrinkleContent';
import {
  SKIN_BOOSTERS_SLUG,
  SKIN_BOOSTERS_MAIN,
  SKIN_BOOSTERS_SUBS,
} from './skinBoostersContent';
import { PRP_SLUG, PRP_MAIN, PRP_SUBS } from './prpContent';
import { HAIR_LOSS_SLUG, HAIR_LOSS_MAIN, HAIR_LOSS_SUBS } from './hairLossContent';
import { MICRONEEDLING_SLUG, MICRONEEDLING_MAIN, MICRONEEDLING_SUBS } from './microneedlingContent';
import { toUrlSlug, fromUrlSlug, subTreatmentUrl } from '../lib/treatmentUrls';

export const SUB_PAGE_PARENTS = [DERMAL_FILLERS_SLUG, ANTI_WRINKLE_SLUG, SKIN_BOOSTERS_SLUG];

const LOCAL_CONTENT = {
  [DERMAL_FILLERS_SLUG]: { main: DERMAL_FILLERS_MAIN, subs: DERMAL_FILLERS_SUBS },
  [ANTI_WRINKLE_SLUG]: { main: ANTI_WRINKLE_MAIN, subs: ANTI_WRINKLE_SUBS },
  [SKIN_BOOSTERS_SLUG]: { main: SKIN_BOOSTERS_MAIN, subs: SKIN_BOOSTERS_SUBS },
  // Long-form main page only: their rows have no pages of their own (not in SUB_PAGE_PARENTS).
  [PRP_SLUG]: { main: PRP_MAIN, subs: PRP_SUBS },
  [HAIR_LOSS_SLUG]: { main: HAIR_LOSS_MAIN, subs: HAIR_LOSS_SUBS },
  [MICRONEEDLING_SLUG]: { main: MICRONEEDLING_MAIN, subs: MICRONEEDLING_SUBS },
};

/** Every long-form main treatment. Built even if its Sanity document does not exist yet. */
export const LONG_FORM_SLUGS = Object.keys(LOCAL_CONTENT);

/** True when the treatment has its own sub-treatment pages. */
export const hasSubPages = (slug) => SUB_PAGE_PARENTS.includes(slug);

/** True when the treatment's main page uses the long-form layout (with or without sub-pages). */
export const isLongForm = (slug) => Boolean(LOCAL_CONTENT[slug]);

/** Address of a sub-treatment page (with the location ending on both parts). */
export const subTreatmentPath = (parentSlug, subSlug) => subTreatmentUrl(parentSlug, subSlug);

/** True once a document carries the long-form fields (i.e. it has been pushed). */
export const isRich = (doc) =>
  Boolean(doc && ((doc.pageSections && doc.pageSections.length) || (doc.introSections && doc.introSections.length)));

/** Shape a local sub-treatment like the main page query returns it. */
function localCard(sub) {
  return {
    slug: sub.slug,
    name: sub.label,
    title: null,
    tagline: sub.tagline,
    image: sub.image || null,
    cardTitle: sub.cardTitle,
    cardBody: sub.cardBody,
    cardLinkLabel: sub.cardLinkLabel,
    cardLinkUrl: sub.cardLinkUrl || null,
  };
}

const normQ = (s) => (s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/**
 * Links that stay in the local content until Sanity stores them: the row
 * button (`cardLinkUrl`) and the FAQ "Related page" link (`linkLabel` + `linkUrl`).
 * Sanity wins wherever it has a value; the local content only fills the gaps
 * (rows are matched by slug, FAQs by their question).
 */
function withLocalLinks(slug, doc) {
  const local = LOCAL_CONTENT[slug];
  if (!local || !doc) return doc;
  const rowLinks = Object.fromEntries(local.subs.filter((s) => s.cardLinkUrl).map((s) => [s.slug, s]));
  const faqLinks = Object.fromEntries((local.main.faqs || []).filter((f) => f.linkUrl).map((f) => [normQ(f.q), f]));
  const out = { ...doc };
  if (Object.keys(rowLinks).length && Array.isArray(doc.subTreatments)) {
    out.subTreatments = doc.subTreatments.map((s) => {
      const link = s && !s.cardLinkUrl && rowLinks[s.slug];
      return link ? { ...s, cardLinkUrl: link.cardLinkUrl, cardLinkLabel: s.cardLinkLabel || link.cardLinkLabel } : s;
    });
  }
  if (Object.keys(faqLinks).length && Array.isArray(doc.faqs)) {
    out.faqs = doc.faqs.map((f) => {
      const link = f && !f.linkUrl && faqLinks[normQ(f.q)];
      return link ? { ...f, linkLabel: link.linkLabel, linkUrl: link.linkUrl } : f;
    });
  }
  return out;
}

/**
 * Main treatment page: if Sanity doesn't have the long-form fields yet,
 * lay the local content over whatever Sanity returned (keeping its image).
 */
export function withLocalMain(slug, sanityDoc) {
  const local = LOCAL_CONTENT[slug];
  if (!local) return sanityDoc;
  if (isRich(sanityDoc)) return withLocalLinks(slug, sanityDoc);
  const { image, create, ...main } = local.main;
  return {
    ...(sanityDoc || {}),
    ...main,
    slug,
    image: sanityDoc?.image || image || null,
    image_second: null,
    reviews: sanityDoc?.reviews || [],
    subTreatments: local.subs.map(localCard),
  };
}

/** Sub-treatment slug as it is in the address → its slug in the local content / Sanity. */
export function resolveSubSlug(parentSlug, urlSubSlug) {
  const wanted = toUrlSlug(urlSubSlug);
  return localSubSlugs(parentSlug).find((s) => toUrlSlug(s) === wanted) || fromUrlSlug(urlSubSlug);
}

/** Sub-treatment slugs from local content (used before the Sanity push). */
export function localSubSlugs(slug) {
  return (LOCAL_CONTENT[slug]?.subs || []).map((s) => s.slug);
}

/** A single sub-treatment page from local content, shaped like SUB_TREATMENT_QUERY. */
export function localSub(slug, subSlug) {
  const local = LOCAL_CONTENT[slug];
  if (!local) return null;
  const sub = local.subs.find((s) => s.slug === subSlug);
  if (!sub) return null;
  const bySlug = Object.fromEntries(local.subs.map((s) => [s.slug, s]));
  const { _id, oldSlug, related, ...fields } = sub;
  return {
    ...fields,
    relatedTreatments: (related || [])
      .filter((r) => bySlug[r])
      .map((r) => ({ slug: r, name: bySlug[r].label, title: null, parentSlug: slug })),
    parentLabel: local.main.label,
    parentSlug: slug,
  };
}
