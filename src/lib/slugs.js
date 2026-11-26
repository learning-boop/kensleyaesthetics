/**
 * Build-time guard for slugs that come from Sanity.
 *
 * The site is a static export: every page is a file named after its slug.
 * A slug typed with a space, a slash or a "/blog/" prefix (e.g.
 * "anti-wrinkle-treatments/injections" or "/blog/profhilo-vs-skinvive Newcastle ")
 * can't be a page URL, so it is skipped and reported in the build log instead
 * of producing a broken page or failing the whole deploy.
 *
 * Studio validates slugs the same way (studio-renova/schemaTypes/slugRules.ts).
 */
const URL_SLUG = /^[A-Za-z0-9][A-Za-z0-9-]*$/;

export const isUrlSlug = (slug) => typeof slug === 'string' && URL_SLUG.test(slug);

/** Keep only usable slugs; log the rest so they show up in the GitHub Actions log. */
export function usableSlugs(slugs, where = 'Sanity') {
  const ok = [];
  for (const slug of slugs || []) {
    if (isUrlSlug(slug)) ok.push(slug);
    else if (slug) console.warn(`[slugs] Skipped invalid slug from ${where}: ${JSON.stringify(slug)} — fix it in Studio (letters, numbers and hyphens only).`);
  }
  return ok;
}
