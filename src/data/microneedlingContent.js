/**
 * Microneedling — page content (Nov 2026 SEO / AEO / GEO content plan,
 * "PRP_Hair_Mircroneedling_treatment_contents.docx", page 3).
 *
 * Single source of truth for:
 *   • the local preview, before anything is pushed (the page falls back to this
 *     file whenever Sanity has not received the new fields yet)
 *   • scripts/push-microneedling.mjs, which writes this content to Sanity
 *
 * Once pushed, Sanity wins: editors change the copy in Studio and the site
 * reads it from there. This file is then only a fallback.
 *
 * Long-form layout WITHOUT sub-treatment pages (like PRP): the three rows under
 * "What Skin Concerns Can Microneedling Address?" are shown on the main page only.
 * /main-treatments/microneedling/<anything> still answers 410 Gone (public/.htaccess).
 *
 * FAQs can carry a "Related page" link (`linkLabel` + `linkUrl`), shown under the answer.
 *
 * Text format used in every `body` / `description` / `cardBody` field:
 *   - a blank line starts a new paragraph
 *   - lines starting with "- " become a bullet list
 *   - lines starting with "1. ", "2. " … become a numbered list
 *   - a line starting with "## " becomes a sub-heading inside the section
 *   - a line starting with "> " becomes a highlighted quote
 */

export const MICRONEEDLING_SLUG = 'microneedling';
export const MICRONEEDLING_MAIN_ID = 'mainTreatment-microneedling';

/* ── Main page: /main-treatments/microneedling ────────────────────── */
export const MICRONEEDLING_MAIN = {
  label: 'Microneedling',
  image: 'https://cdn.sanity.io/images/puzajrus/production/ba300d56d041348550de05f73b0bc8edf01d9c92-500x500.png',

  seoTitle: 'Microneedling Newcastle | Kensley Aesthetics',
  seoDescription:
    'Explore microneedling for acne scars, uneven skin texture and fine lines at Kensley Aesthetics in Jesmond, Newcastle. View prices and book a consultation.',

  heroTitle: 'Microneedling in Newcastle',
  tagline: 'Acne scars, uneven skin texture or fine lines bothering you?',
  description: `You may notice that your skin looks less smooth than it used to, or that marks from previous breakouts are still visible.

Microneedling is a skin treatment that may help improve the appearance of certain scars, fine lines and uneven texture.

At Kensley Aesthetics in Jesmond, Newcastle upon Tyne, we assess your skin before recommending a treatment, helping you understand what microneedling can realistically achieve.`,
  heroCtaLabel: 'Book a Microneedling Consultation',

  introSections: [
    {
      heading: 'What Is Microneedling and How Does It Work?',
      body: `Microneedling uses a device with very fine needles to create tiny, controlled channels in the skin.

This process encourages the skin's natural repair response and can stimulate collagen production over time.

Collagen helps support the skin's structure. Changes in collagen may improve the appearance of some scars and areas of uneven texture.

Results develop gradually and vary depending on your skin, the concern being treated and the treatment plan.`,
    },
  ],

  treatmentsHeading: 'What Skin Concerns Can Microneedling Address?',
  treatmentsIntro: '',

  pageSections: [
    {
      heading: 'Which Areas Can Be Treated?',
      body: `At Kensley Aesthetics, microneedling treatment options include:

- Face: For selected concerns involving acne scars, texture and fine lines.
- Face and neck: For suitable skin concerns in these areas.

The treatment areas and technique will be selected according to your skin assessment.`,
    },
    {
      heading: 'Is Microneedling Suitable for My Skin?',
      body: `Microneedling can be considered for a range of skin types, but it is not suitable for everyone.

Your clinician will assess your skin and medical history, including any active acne, infection, tendency towards raised scars, recent sun exposure or medicines that may affect healing.

Darker skin tones may also need particular care because of the risk of changes in pigmentation after inflammation.

If microneedling is not appropriate, alternative skin treatments or medical advice may be recommended.`,
    },
    {
      // In the document these are "Step 1: Skin Consultation" … "Step 4: Aftercare".
      heading: 'What Happens During a Microneedling Appointment?',
      body: `1. Skin Consultation: We discuss your main concerns, skin history and expectations.
2. Skin Preparation: Your skin is cleansed and prepared. A topical numbing product may be used where appropriate.
3. Microneedling Treatment: A professional microneedling device is passed over the selected treatment areas using an appropriate technique. You may feel pressure, scratching or discomfort during the procedure.
4. Aftercare: Your practitioner will explain how to care for your skin, which products to avoid and what signs should prompt medical advice.`,
    },
    {
      heading: 'How Many Microneedling Sessions Will I Need?',
      body: `The number of sessions depends on your skin concern.

Some patients may be advised to have a course of treatments, particularly for acne scarring.

Collagen remodelling takes time, so visible changes may develop over several weeks or months.

Your clinician will explain the proposed number of sessions, spacing and realistic expectations. Improvement is not guaranteed.`,
    },
    {
      heading: 'What Are the Risks, Downtime and Aftercare?',
      body: `Redness, tenderness, swelling and temporary sensitivity are common after microneedling.

These effects often settle over the following days, although recovery varies.

Less common complications can include infection, pigmentation changes or scarring.

Your practitioner will provide specific aftercare guidance, including sun protection, skincare restrictions and when to seek medical advice.`,
    },
    {
      heading: 'How Much Does Microneedling Cost in Newcastle?',
      body: `Kensley Aesthetics currently lists:

- Face: £199
- Face — 3 Sessions: £500
- Face and Neck: £300
- Face and Neck — 3 Sessions: £750
- PRP with Microneedling: £500

Prices are subject to confirmation. Complimentary consultations are available.`,
    },
  ],

  faqHeading: 'Frequently Asked Questions',
  faqs: [
    {
      q: 'Does microneedling hurt?',
      a: 'You may experience some discomfort or a scratching sensation. A topical numbing product may be used where appropriate, but the procedure is not guaranteed to be pain-free.',
    },
    {
      q: 'Can microneedling remove acne scars permanently?',
      a: 'Microneedling may improve the appearance of selected acne scars, but complete removal is unlikely. Results depend on scar type, depth and skin response.',
    },
    {
      q: 'Can microneedling be combined with PRP?',
      a: 'Yes, selected patients may be offered PRP alongside microneedling. Research suggests the combination may provide additional improvement for certain depressed acne scars, but outcomes vary.',
      linkLabel: 'PRP Treatments for Hair and Skin in Newcastle',
      linkUrl: '/main-treatments/prp',
    },
    {
      q: 'How is microneedling different from RF microneedling?',
      a: 'Standard microneedling uses fine needles to create controlled channels in the skin. RF microneedling also delivers radiofrequency energy into the skin through the needles. The two procedures have different treatment considerations and risks. Your practitioner can explain which, if either, is appropriate.',
      linkLabel: 'RF Microneedling in Newcastle',
      linkUrl: '/main-treatments/rf-microneedling',
    },
    {
      q: 'Can microneedling be used on the scalp?',
      a: 'Scalp microneedling is being studied for some hair thinning concerns, but evidence and treatment protocols are still developing. It requires a scalp assessment and is not suitable for every cause of hair loss.',
      linkLabel: 'Hair Loss Treatments in Newcastle',
      linkUrl: '/main-treatments/hair-loss-treatments',
    },
    {
      q: 'When can I wear makeup after microneedling?',
      a: 'Your practitioner will advise when it is appropriate to restart makeup and active skincare products based on your treatment and how your skin is healing.',
    },
  ],

  ctaHeading: 'Book a Microneedling Consultation in Newcastle',
  ctaBody:
    'Want to understand what microneedling could do for your skin? Visit Kensley Aesthetics in Jesmond for an individual consultation. We will assess your concerns, explain your options and help you decide whether treatment is right for you.',
  ctaAddress: `Kensley Aesthetics
Old Brewery Court, 156 Sandyford Road
Jesmond, Newcastle upon Tyne, NE2 1XG`,
  ctaPhone: '0333 057 0295',
  ctaLabel: 'Book a Microneedling Consultation',
};

/* ── The 3 rows under "What Skin Concerns Can Microneedling Address?" ──
 * New sub-treatment documents (`create: true`), used only as rows on the
 * main page. Each reuses a photo already in the Microneedling library.
 */
const IMG = 'https://cdn.sanity.io/images/puzajrus/production/';

export const MICRONEEDLING_SUBS = [
  /* 1 ─ Microneedling for Acne Scars ────────────────────────────── */
  {
    _id: 'sub-treatment-microneedling-acne-scars',
    create: true,
    slug: 'acne-scars',
    num: 17,
    label: 'Microneedling for Acne Scars',
    image: `${IMG}9d5d2a93f9b0342e7f737def3c9e4b6e592a7d85-1536x1024.webp`,

    cardTitle: 'Microneedling for Acne Scars',
    cardBody: `Have old spots left small dents or uneven areas on your cheeks?

Some acne scars form when the skin loses collagen during healing, leaving depressed areas.

Microneedling may help improve the appearance of certain depressed acne scars by encouraging skin remodelling.

However, deeper scars may need different or combined treatments. Microneedling cannot guarantee complete scar removal.`,
  },

  /* 2 ─ Uneven Skin Texture and Visible Pores ───────────────────── */
  {
    _id: 'sub-treatment-microneedling-skin-texture-and-pores',
    create: true,
    slug: 'skin-texture-and-pores',
    num: 18,
    label: 'Uneven Skin Texture and Visible Pores',
    image: `${IMG}e7856bad6dbdc1150fddc26a83870c46455175f9-1536x1024.webp`,

    cardTitle: 'Uneven Skin Texture and Visible Pores',
    cardBody: `Your skin may feel rough or look uneven, especially around the cheeks, nose or forehead.

Microneedling may help improve overall skin texture in suitable patients.

It may also make some pores appear less noticeable, although it does not permanently close or remove pores.`,
  },

  /* 3 ─ Fine Lines ──────────────────────────────────────────────── */
  {
    _id: 'sub-treatment-microneedling-fine-lines',
    create: true,
    slug: 'fine-lines',
    num: 19,
    label: 'Fine Lines',
    image: `${IMG}2405673bf9485689807c2401331fe2431fdb1a08-1536x1024.webp`,

    cardTitle: 'Fine Lines',
    cardBody: `Fine lines can develop gradually as skin changes with age.

Microneedling may help soften the appearance of selected fine lines by supporting collagen remodelling.

It does not stop ageing or remove every wrinkle. Your clinician can explain whether it is likely to be suitable for your concerns.`,
  },
];

/* The 16 existing Microneedling sub-treatments (Standard / Calecim / PRP /
 * Exosomes × area × course) are NOT shown as rows — left untouched in Sanity. */
export const MICRONEEDLING_HIDDEN_IDS = [
  'sub-treatment-microneedling-standard-face',
  'sub-treatment-microneedling-standard-face-3-sessions',
  'sub-treatment-microneedling-standard-face-neck',
  'sub-treatment-microneedling-standard-face-neck-3-sessions',
  'sub-treatment-microneedling-calecim-face',
  'sub-treatment-microneedling-calecim-face-3-sessions',
  'sub-treatment-microneedling-calecim-face-neck',
  'sub-treatment-microneedling-calecim-face-neck-3-sessions',
  'sub-treatment-microneedling-prp-face',
  'sub-treatment-microneedling-prp-face-3-sessions',
  'sub-treatment-microneedling-prp-face-neck',
  'sub-treatment-microneedling-prp-face-neck-3-sessions',
  'sub-treatment-microneedling-exosomes-face',
  'sub-treatment-microneedling-exosomes-face-3-sessions',
  'sub-treatment-microneedling-exosomes-face-neck',
  'sub-treatment-microneedling-exosomes-face-neck-3-sessions',
];
