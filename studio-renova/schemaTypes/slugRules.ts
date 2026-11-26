import type { SlugRule } from 'sanity'

/**
 * Slug rules shared by every page type.
 *
 * The website is a static export: each slug becomes one page file and one URL
 * segment. A slug with a space, a "/" or a "/blog/" prefix can't become a page,
 * so the site would keep showing old content (this happened in Nov 2026 with
 * "anti-wrinkle-treatments/injections" and "/blog/profhilo-vs-skinvive Newcastle ").
 * The website applies the same check at build time (src/lib/slugs.js).
 */
const URL_SLUG = /^[A-Za-z0-9][A-Za-z0-9-]*$/

export const slugValidation = (Rule: SlugRule) =>
  Rule.required().custom((value) => {
    const slug = value?.current
    if (!slug) return true
    if (slug !== slug.trim()) return 'Remove the space at the start or end of the slug.'
    if (slug.includes('/')) return 'A slug is a single part of the address: no "/" (don\'t type /blog/ or the parent page).'
    if (/\s/.test(slug)) return 'Use hyphens instead of spaces, e.g. "profhilo-vs-skinvive-newcastle".'
    if (!URL_SLUG.test(slug)) return 'Use only letters, numbers and hyphens.'
    return true
  })

/** "Generate" button: lower-case words joined by hyphens. */
export const slugify = (input: string) =>
  input
    .toLowerCase()
    .trim()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 96)

export const PAGE_SLUG_WARNING =
  'This is the page address (URL). Changing it moves the page: old links and Google results stop working until the developer adds a redirect, and the website code must know the new address. Ask the developer before changing it.'
