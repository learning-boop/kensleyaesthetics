/**
 * PRP Treatments for Hair and Skin — page content (Nov 2026 SEO / AEO / GEO content plan,
 * "PRP_Hair_Mircroneedling_treatment_contents.docx", page 1).
 *
 * Single source of truth for:
 *   • the local preview, before anything is pushed (the page falls back to this
 *     file whenever Sanity has not received the new fields yet)
 *   • scripts/push-prp.mjs, which writes this content to Sanity
 *
 * Once pushed, Sanity wins: editors change the copy in Studio and the site
 * reads it from there. This file is then only a fallback.
 *
 * PRP uses the long-form layout but has NO sub-treatment pages. The five
 * "What Can PRP Be Used For?" rows are shown on the main page only (image on
 * one side, text on the other). A row can carry a button to a related page
 * (`cardLinkLabel` + `cardLinkUrl`). /main-treatments/prp/<anything> still
 * answers 410 Gone (public/.htaccess), so PRP is not in SUB_PAGE_PARENTS.
 *
 * Text format used in every `body` / `description` / `cardBody` field:
 *   - a blank line starts a new paragraph
 *   - lines starting with "- " become a bullet list
 *   - lines starting with "1. ", "2. " … become a numbered list
 *   - a line starting with "## " becomes a sub-heading inside the section
 *   - a line starting with "> " becomes a highlighted quote
 */

export const PRP_SLUG = 'prp';
/* Note: this document id is "main-treatment-prp" in Sanity (older naming than
 * "mainTreatment-dermal-fillers" etc.). */
export const PRP_MAIN_ID = 'main-treatment-prp';

/* ── Main page: /main-treatments/prp ──────────────────────────────── */
export const PRP_MAIN = {
  label: 'PRP (Platelet-Rich Plasma)',
  image: 'https://cdn.sanity.io/images/puzajrus/production/2e34c0a163b1efd80fa21d013c277c53cc307bfe-1086x1448.png',

  seoTitle: 'PRP Hair & Skin Treatments Newcastle | Kensley Aesthetics',
  seoDescription:
    'Explore PRP treatments for hair thinning, skin texture and acne scars at Kensley Aesthetics in Jesmond, Newcastle. Learn about suitability, prices and risks.',

  heroTitle: 'PRP Treatments for Hair and Skin in Newcastle',
  tagline: 'Considering PRP for thinning hair, acne scars or changes in your skin?',
  description: `Platelet-rich plasma (PRP) is a treatment that uses a small sample of your own blood. The sample is prepared to separate the platelet-rich part, which can then be used in selected hair and skin procedures.

At Kensley Aesthetics in Jesmond, Newcastle upon Tyne, we start with a consultation to understand your concerns, explain the available evidence and assess whether PRP may be appropriate for you.`,
  heroCtaLabel: 'Book a PRP Consultation',

  introSections: [
    {
      heading: 'What Is PRP and How Does It Work?',
      body: `PRP stands for platelet-rich plasma. It contains concentrated platelets from your own blood. Platelets release substances involved in the body's normal healing processes.

During treatment, a blood sample is collected and processed. The prepared PRP may then be injected into a selected area or used alongside another procedure, such as microneedling.

PRP is being studied for several hair and skin concerns. Its effects depend on the condition being treated, and not everyone will benefit.`,
    },
  ],

  treatmentsHeading: 'What Can PRP Be Used For?',
  treatmentsIntro: '',

  pageSections: [
    {
      heading: 'Is PRP Suitable for Me?',
      body: `Not everyone with hair thinning, acne scars or fine lines will benefit from PRP.

Your clinician will consider your concern, medical history, current medicines, skin or scalp condition and expectations.

Certain blood disorders, infections and other medical conditions may make PRP unsuitable.

If your concern needs further medical investigation, an alternative assessment may be recommended before cosmetic treatment.`,
    },
    {
      heading: 'What Happens During a PRP Appointment?',
      body: `1. Consultation: We discuss your concerns, relevant medical history and possible treatment options.
2. Blood sample: A small amount of blood is collected.
3. PRP preparation: The sample is processed to separate the platelet-rich plasma.
4. Treatment: The prepared PRP is used in the selected area using the agreed technique.
5. Aftercare: Your clinician explains recovery, precautions and whether any follow-up appointments are needed.`,
    },
    {
      heading: 'What Results Can I Expect from PRP?',
      body: `PRP results are not immediate or guaranteed.

For pattern hair loss, some studies report improvements in hair density following a course of treatment. For facial skin concerns, the evidence is less certain.

The number of sessions required, the possible improvement and whether maintenance is appropriate will depend on your circumstances.

We will explain what PRP may and may not achieve before you decide.`,
    },
    {
      heading: 'What Are the Risks and Recovery Time?',
      body: `PRP involves a blood sample and, depending on the procedure, injections or microneedling.

Possible effects include tenderness, redness, swelling, bruising and temporary discomfort. Infection and other complications are also possible.

Recovery depends on the area treated and the procedure used. Your clinician will provide individual aftercare advice.`,
    },
    {
      heading: 'How Much Does PRP Cost in Newcastle?',
      body: `Kensley Aesthetics currently lists the following prices:

- PRP for Hair Loss: £350
- PRP for Face: £350
- PRP for Tear Trough: £399
- PRP with Microneedling: £500
- PRP 3-Session Package: £900

Prices and package suitability should be confirmed at consultation. Complimentary consultations are available.`,
    },
  ],

  faqHeading: 'Frequently Asked Questions',
  faqs: [
    {
      q: 'Does PRP really work for hair loss?',
      a: 'PRP may improve hair density in some people with pattern hair loss. However, studies vary in quality and treatment methods. It does not work for everyone or every type of hair loss.',
    },
    {
      q: 'How many PRP sessions will I need?',
      a: 'Some treatment plans involve a course of sessions over several months. Your clinician will explain the recommended plan based on your concern and suitability.',
    },
    {
      q: 'Can PRP help acne scars?',
      a: 'PRP may be combined with microneedling for selected depressed acne scars. Whether it is appropriate depends on the scar type and your skin.',
    },
    {
      q: 'Can PRP remove dark circles under my eyes?',
      a: 'Not necessarily. Dark circles have different causes, and PRP may not address the underlying problem. An assessment is needed.',
    },
    {
      q: 'Is PRP better than microneedling?',
      a: 'They are different procedures. Microneedling uses fine needles to create controlled channels in the skin, while PRP uses platelet-rich plasma. They may sometimes be combined, but one is not automatically better than the other.',
    },
  ],

  ctaHeading: 'Book a PRP Consultation in Newcastle',
  ctaBody:
    'Find out whether PRP is appropriate for your hair or skin concerns. Visit Kensley Aesthetics in Jesmond, Newcastle upon Tyne, for a consultation focused on your needs, treatment suitability and realistic expectations.',
  ctaAddress: `Kensley Aesthetics
Old Brewery Court, 156 Sandyford Road
Jesmond, Newcastle upon Tyne, NE2 1XG`,
  ctaPhone: '0333 057 0295',
  ctaLabel: 'Book a PRP Consultation',
};

/* ── The 5 rows under "What Can PRP Be Used For?" ─────────────────────
 * Each row reuses an existing PRP sub-treatment document in Sanity, so its
 * image is kept. Only the `card*` fields are written; the document's name,
 * slug and older fields are left as they are.
 * `_id`           Sanity document id.
 * `label`, `slug` as they already are in Sanity (label is the image alt text).
 * `cardTitle`     row heading.   `cardBody`  row text.
 * `cardLinkLabel` + `cardLinkUrl`  optional button to a related page.
 */
const IMG = 'https://cdn.sanity.io/images/puzajrus/production/';

export const PRP_SUBS = [
  /* 1 ─ PRP for Hair Thinning ───────────────────────────────────── */
  {
    _id: 'sub-treatment-prp-prp-hair-loss',
    slug: 'prp-hair-loss',
    label: 'PRP Hair Loss',
    image: `${IMG}3ec603e4d6a94148b7323728b4f379499aaecfc2-1536x1024.webp`,

    cardTitle: 'PRP for Hair Thinning',
    cardBody: `Noticing a widening parting, thinner hair around your crown or a gradual change in hair density?

PRP may help improve hair density in some men and women with pattern hair loss.

Research suggests a potential benefit, but results vary and PRP is not a guaranteed treatment for hair regrowth.

Hair thinning can also happen because of stress, illness, nutritional deficiencies, hormonal changes or medical conditions. PRP may not be suitable for these causes.

Understanding why your hair is thinning is the first step.`,
    cardLinkLabel: 'Hair Loss Treatments in Newcastle',
    cardLinkUrl: '/main-treatments/hair-loss-treatments',
  },

  /* 2 ─ PRP Facial Rejuvenation ─────────────────────────────────── */
  {
    _id: 'sub-treatment-prp-prp-face',
    slug: 'prp-face',
    label: 'PRP Face',
    image: `${IMG}1579cfd23b46ad92b20d229008f48c80fcc14df3-1536x1024.webp`,

    cardTitle: 'PRP Facial Rejuvenation',
    cardBody: `As skin changes with age, you may notice fine lines, uneven texture or a difference in how smooth your skin feels.

Facial PRP is used in selected treatments intended to support skin quality. Some studies suggest potential improvements in aspects of skin appearance, but the evidence is still developing.

Results vary from person to person. PRP cannot promise to remove wrinkles or reverse skin ageing.`,
  },

  /* 3 ─ PRP and Microneedling for Acne Scars ────────────────────── */
  {
    _id: 'sub-treatment-prp-prp-microneedling',
    slug: 'prp-microneedling',
    label: 'PRP + Microneedling',
    image: `${IMG}affc897bf3932dc37f21249e8a30ee3de0af7c3d-1536x1024.webp`,

    cardTitle: 'PRP and Microneedling for Acne Scars',
    cardBody: `Have your breakouts settled, but left small dents or uneven areas behind?

Some acne scars affect the deeper structure of the skin, leaving a depressed appearance.

Microneedling may help improve the appearance of certain depressed acne scars. PRP can sometimes be combined with microneedling as part of a treatment plan.

Research suggests the combination may improve outcomes for some patients, although evidence quality and results vary.

The type and depth of your scars will help determine whether this approach is suitable.`,
    cardLinkLabel: 'Microneedling in Newcastle',
    cardLinkUrl: '/main-treatments/microneedling',
  },

  /* 4 ─ PRP for Under-Eye Skin Quality ──────────────────────────── */
  {
    _id: 'sub-treatment-prp-prp-tear-trough',
    slug: 'prp-tear-trough',
    label: 'PRP Tear Trough',
    image: `${IMG}96c75082944c486ab607da8e9bc9c115f0cbe50d-1536x1024.webp`,

    cardTitle: 'PRP for Under-Eye Skin Quality',
    cardBody: `Fine lines and thin, crepey skin can make the under-eye area look different over time.

PRP may be considered for selected under-eye skin concerns, although research into its effectiveness remains limited.

Dark circles can have several causes, including pigmentation, shadows, hollowing and visible blood vessels. PRP will not address every cause.

Because the under-eye area is delicate, a careful assessment is important before considering treatment.`,
  },

  /* 5 ─ PRP for Other Skin Areas (neck, décolletage, hands) ─────── */
  {
    _id: 'sub-treatment-prp-prp-hands',
    slug: 'prp-hands',
    label: 'PRP Hands',
    image: `${IMG}ef4bb370072c67bfe638f4fc09b68a9b771e4753-1536x1024.webp`,

    cardTitle: 'PRP for Other Skin Areas',
    cardBody: `PRP may also be discussed for the neck, décolletage and backs of the hands.

The clinical evidence for these areas, and for concerns such as stretch marks, is more limited. Treatment suitability and realistic expectations should be discussed before proceeding.`,
  },
];

/* Existing PRP sub-treatments NOT shown as rows — left untouched in Sanity. */
export const PRP_HIDDEN_IDS = [
  'sub-treatment-prp-prp-neck',
  'sub-treatment-prp-prp-decolletage',
  'sub-treatment-prp-prp-face-neck',
  'sub-treatment-prp-prp-3-session-package',
];
