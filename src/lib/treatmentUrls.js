/**
 * Treatment page addresses.
 *
 * Every main treatment and sub-treatment URL ends with the clinic location (Nov 2026):
 *   /main-treatments/dermal-fillers-newcastle-upon-tyne
 *   /main-treatments/dermal-fillers-newcastle-upon-tyne/lip-fillers-newcastle-upon-tyne
 *
 * The ending is added HERE, not in Sanity. Slugs in Sanity and in the content
 * files stay as they are ("dermal-fillers", "lip-fillers"), so:
 *   • nothing has to be renamed in Studio, and a treatment added there gets the
 *     ending automatically;
 *   • slugs that already end in "-newcastle" (the Skin Booster pages) are not
 *     doubled: "profhilo-newcastle" becomes "profhilo-newcastle-upon-tyne".
 *
 * Links written the short way ("/main-treatments/prp", also inside Sanity
 * content) are converted wherever a link is rendered (src/lib/router-compat.js).
 * Old addresses 301 to the new ones in public/.htaccess — keep its sub-treatment
 * lists in sync when sub-treatment pages are added (scripts/htaccess-treatments.mjs
 * prints the block).
 *
 * No imports on purpose: used by client components, server pages and the sitemap.
 */
export const LOCATION_SUFFIX = '-newcastle-upon-tyne';
const SHORT_SUFFIX = '-newcastle';

/** Slug as stored (Sanity / content files) → slug used in the address. Safe to call twice. */
export function toUrlSlug(slug) {
  const s = String(slug ?? '').trim();
  if (!s || s.endsWith(LOCATION_SUFFIX)) return s;
  return (s.endsWith(SHORT_SUFFIX) ? s.slice(0, -SHORT_SUFFIX.length) : s) + LOCATION_SUFFIX;
}

/** Slug from the address → the same slug without the location ending. */
export function fromUrlSlug(urlSlug) {
  const s = String(urlSlug ?? '').trim();
  return s.endsWith(LOCATION_SUFFIX) ? s.slice(0, -LOCATION_SUFFIX.length) : s;
}

/** The slugs an address slug can have in Sanity: "profhilo" or "profhilo-newcastle". */
export function slugCandidates(urlSlug) {
  const base = fromUrlSlug(urlSlug);
  return [...new Set([base, base.endsWith(SHORT_SUFFIX) ? base : base + SHORT_SUFFIX])];
}

/** Address of a main treatment page, from its slug (with or without the ending). */
export const mainTreatmentUrl = (slug) => `/main-treatments/${toUrlSlug(slug)}`;

/** Address of a sub-treatment page, from the two slugs (with or without the ending). */
export const subTreatmentUrl = (parentSlug, subSlug) =>
  `/main-treatments/${toUrlSlug(parentSlug)}/${toUrlSlug(subSlug)}`;

/* Main treatment pages that moved under another treatment (Nov 2026):
 * old main slug → [new parent slug, sub-treatment slug]. They are no longer
 * built or listed in the sitemap; their old URLs 301 in public/.htaccess. */
const MOVED = {
  profhilo: ['skin-boosters', 'profhilo-newcastle'],
  polynucleotides: ['skin-boosters', 'polynucleotides-newcastle'],
};

export const MOVED_MAIN_TREATMENTS = Object.fromEntries(
  Object.entries(MOVED).map(([slug, [parent, sub]]) => [slug, subTreatmentUrl(parent, sub)]),
);

export const isMovedMainTreatment = (slug) => Boolean(MOVED_MAIN_TREATMENTS[fromUrlSlug(slug)]);

/** Link to a main treatment page, following a move if there was one. */
export const mainTreatmentPath = (slug) => MOVED_MAIN_TREATMENTS[fromUrlSlug(slug)] || mainTreatmentUrl(slug);

/**
 * Any link → the same link with the location ending, when it points to a
 * treatment page of this site. Everything else is returned unchanged
 * (other pages, external links, tel:/mailto:, non-strings).
 */
export function localizeTreatmentPath(path) {
  if (typeof path !== 'string') return path;
  const m = path.match(/^(https?:\/\/(?:www\.)?kensleyaesthetics\.com)?\/main-treatments\/([^/?#]+)(?:\/([^/?#]+))?\/?([?#].*)?$/);
  if (!m) return path;
  const [, origin = '', main, sub, tail = ''] = m;
  return `${origin}${sub ? subTreatmentUrl(main, sub) : mainTreatmentPath(main)}${tail}`;
}
