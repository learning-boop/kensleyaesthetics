/**
 * Hair Loss Treatments — page content (Nov 2026 SEO / AEO / GEO content plan,
 * "PRP_Hair_Mircroneedling_treatment_contents.docx", page 2).
 *
 * A NEW main treatment: /main-treatments/hair-loss-treatments
 * (the content plan suggested the address /hair-loss-treatments; it was built as
 * a main treatment so it shares the layout, Studio documents and build of the others).
 *
 * Single source of truth for:
 *   • the local preview, before anything is pushed (the page falls back to this
 *     file whenever Sanity has not received the content yet)
 *   • scripts/push-hair-loss.mjs, which writes this content to Sanity
 *
 * Once pushed, Sanity wins: editors change the copy in Studio and the site
 * reads it from there. This file is then only a fallback.
 *
 * Long-form layout WITHOUT sub-treatment pages (like PRP): the rows under
 * "What Hair Loss Treatments Are Available?" are shown on the main page only.
 * A row can carry a button to a related page (`cardLinkLabel` + `cardLinkUrl`).
 *
 * Text format used in every `body` / `description` / `cardBody` field:
 *   - a blank line starts a new paragraph
 *   - lines starting with "- " become a bullet list
 *   - lines starting with "1. ", "2. " … become a numbered list
 *   - a line starting with "## " becomes a sub-heading inside the section
 *   - a line starting with "> " becomes a highlighted quote
 */

export const HAIR_LOSS_SLUG = 'hair-loss-treatments';
export const HAIR_LOSS_MAIN_ID = 'mainTreatment-hair-loss-treatments';

/* ── Main page: /main-treatments/hair-loss-treatments ─────────────── */
export const HAIR_LOSS_MAIN = {
  create: true, // new document: scripts/push-hair-loss.mjs creates it if it is missing
  label: 'Hair Loss Treatments',
  num: '18',
  // The only hair photo in the library so far (shared with the PRP page).
  image: 'https://cdn.sanity.io/images/puzajrus/production/3ec603e4d6a94148b7323728b4f379499aaecfc2-1536x1024.webp',

  seoTitle: 'Hair Loss Treatments Newcastle | Kensley Aesthetics',
  seoDescription:
    'Noticing thinning hair or excess shedding? Explore hair loss causes, PRP and scalp treatment options at Kensley Aesthetics in Newcastle.',

  heroTitle: 'Hair Loss Treatments in Newcastle',
  tagline: 'Noticing more hair in your brush, a wider parting or thinning around your hairline?',
  description: `Hair loss can happen for many reasons. Some changes develop slowly, while others appear quite suddenly.

The important thing is to understand what may be causing your hair loss before choosing a treatment.

At Kensley Aesthetics in Jesmond, Newcastle upon Tyne, we discuss selected treatment options for hair thinning, including PRP, and help you understand when further medical assessment may be needed.`,
  heroCtaLabel: 'Book a Hair Loss Consultation',

  introSections: [
    {
      heading: 'Why Am I Losing Hair?',
      body: `Losing some hair every day is normal. But if you notice more shedding than usual, a receding hairline or a gradual reduction in hair density, you may wonder whether something has changed.

Hair loss can be linked to:

- Family history and genetics
- Hormonal changes
- Stress or recent illness
- Low iron or nutritional deficiencies
- Certain medicines
- Scalp conditions or inflammation
- Hairstyles that repeatedly pull on the hair

Not every type of hair loss needs a cosmetic treatment. Some causes are temporary, while others need medical care.

The NHS recommends speaking to your GP to understand the cause before considering treatment at a commercial hair clinic.`,
    },
    {
      heading: 'What Are the Different Types of Hair Loss?',
      body: `## Male and Female Pattern Hair Loss

Pattern hair loss is one of the most common causes of gradual thinning.

In men, it may appear as a receding hairline or thinning around the crown.

In women, it often appears as a widening parting or reduced hair density across the top of the scalp.

It is influenced by genetics and hormones.

PRP may be considered for some people with pattern hair loss, depending on their assessment and expectations.

## Excessive Hair Shedding (Telogen Effluvium)

Noticed more hair falling out after illness, stress, childbirth or weight loss?

This may be a type of temporary hair shedding called telogen effluvium.

It can happen when more hairs than usual enter the resting phase of the hair growth cycle.

Hair often begins to recover after the underlying trigger has settled. Medical advice may be helpful if the shedding continues or its cause is unclear.

PRP is not automatically needed for this type of hair loss.

## Patchy Hair Loss (Alopecia Areata)

Alopecia areata can cause round or oval areas of hair loss, sometimes appearing quite suddenly.

It is an autoimmune condition affecting the hair follicles.

If you notice new patches of hair loss, a GP or dermatologist can assess the condition and explain appropriate treatment options.

PRP should not be presented as a standard treatment for alopecia areata.

## Hair Loss from Tight Hairstyles (Traction Alopecia)

Repeated pulling on the hair can contribute to thinning, especially around the hairline.

Tight braids, extensions and other hairstyles that place ongoing tension on the roots may contribute.

Changing the source of tension early may help prevent further damage. Long-standing traction can sometimes lead to permanent hair loss.

## Scarring Alopecia

Some inflammatory scalp conditions damage hair follicles and may lead to permanent hair loss.

Signs can include scalp redness, pain, itching, tenderness or areas where the skin appears smooth and the follicles are no longer visible.

These symptoms need prompt medical assessment, usually with a dermatologist. Delaying diagnosis and appropriate treatment may lead to further permanent hair loss.

Cosmetic scalp treatments should not delay this care.`,
    },
  ],

  treatmentsHeading: 'What Hair Loss Treatments Are Available?',
  treatmentsIntro:
    'The right option depends on the cause of your hair loss, your medical history and what you hope to achieve.',

  pageSections: [
    {
      heading: 'What If These Treatments Are Not Right for Me?',
      body: `Depending on the cause, your GP or dermatologist may discuss other approaches, including treatments such as minoxidil or prescription medicines where appropriate.

Not every form of hair loss can be managed with PRP or microneedling.

Choosing not to proceed with a cosmetic procedure may sometimes be the most appropriate decision.`,
    },
    {
      heading: 'What Happens at a Hair Loss Consultation?',
      body: `A consultation starts with understanding your concern.

Your clinician may discuss:

1. When you first noticed the hair loss.
2. Whether thinning has been gradual or sudden.
3. Your family and medical history.
4. Recent illness, medication or lifestyle changes.
5. Your scalp condition and any symptoms.
6. Whether PRP or another available cosmetic option may be appropriate.

If you need medical investigations or specialist diagnosis, you may be advised to see your GP or a dermatologist.`,
    },
    {
      heading: 'What Results Can I Expect?',
      body: `Hair loss treatment results depend on the underlying cause.

Some patients with pattern hair loss may experience an improvement in hair density after a course of PRP.

Others may notice little change or may not be suitable for treatment.

Hair growth is a gradual process, so results cannot be judged immediately after a procedure. A clinician will explain when follow-up assessment may be useful.

No hair loss treatment can guarantee regrowth.`,
    },
    {
      heading: 'Hair Loss Treatment Prices in Newcastle',
      body: `Kensley Aesthetics currently lists:

- PRP for Hair Loss: £350
- PRP 3-Session Package: £900

Please confirm the package's eligibility and any additional scalp-treatment costs with the clinic before booking.

Complimentary consultations are available.`,
    },
  ],

  faqHeading: 'Frequently Asked Questions',
  faqs: [
    {
      q: 'Can thinning hair grow back?',
      a: 'It depends on the cause. Some temporary types of shedding may improve once the trigger is resolved. Pattern hair loss can be progressive, while scarring conditions can cause permanent loss.',
    },
    {
      q: 'What is the best treatment for hair loss in women?',
      a: 'There is no single best treatment for every woman. Options depend on whether the cause is genetic, hormonal, nutritional, medical or related to another factor.',
    },
    {
      q: 'Does PRP help a receding hairline?',
      a: 'PRP may help improve density in some people with pattern hair loss, but it is not guaranteed to restore a receding hairline.',
    },
    {
      q: 'Is PRP better than a hair transplant?',
      a: 'These are different procedures. A hair transplant moves follicles to areas of hair loss, while PRP is being studied for supporting hair density. Their suitability and potential outcomes differ.',
    },
    {
      q: 'Is scalp microneedling good for hair growth?',
      a: 'Early research suggests possible benefits in some circumstances, but the evidence and ideal treatment methods are not firmly established. It should not replace medical assessment.',
    },
    {
      q: 'Should I see a GP before booking hair loss treatment?',
      a: 'Yes. A GP can help identify possible medical causes and advise whether further tests or specialist assessment are needed before you consider cosmetic treatment.',
    },
  ],

  ctaHeading: 'Book a Hair Loss Consultation in Newcastle',
  ctaBody:
    'Not sure why your hair is thinning or whether PRP might help? Discuss your concerns with Kensley Aesthetics and understand which available options may be appropriate for you. There is no need to choose a treatment before understanding your hair loss.',
  ctaAddress: `Kensley Aesthetics
Old Brewery Court, 156 Sandyford Road
Jesmond, Newcastle upon Tyne, NE2 1XG`,
  ctaPhone: '0333 057 0295',
  ctaLabel: 'Book a Hair Loss Consultation',
};

/* ── The 3 rows under "What Hair Loss Treatments Are Available?" ──────
 * New sub-treatment documents (`create: true`), used only as rows on the
 * main page. No photos yet: each row shows the numbered placeholder until
 * an image is added in Studio.
 * `cardLinkLabel` + `cardLinkUrl`  optional button to a related page.
 */
export const HAIR_LOSS_SUBS = [
  /* 1 ─ PRP for Hair Thinning ───────────────────────────────────── */
  {
    _id: 'sub-treatment-hair-loss-treatments-prp-for-hair-thinning',
    create: true,
    slug: 'prp-for-hair-thinning',
    num: 1,
    label: 'PRP for Hair Thinning',
    image: null,

    cardTitle: 'PRP for Hair Thinning',
    cardBody: `PRP stands for platelet-rich plasma. It is prepared using a small sample of your own blood.

The platelet-rich part is separated and may be injected into selected areas of the scalp.

Some clinical studies suggest that PRP may improve hair density in men and women with pattern hair loss.

However, PRP does not work for everyone. It cannot reliably restore hair in areas where follicles have been permanently lost.`,
    cardLinkLabel: 'PRP Treatments for Hair and Skin in Newcastle',
    cardLinkUrl: '/main-treatments/prp',
  },

  /* 2 ─ Scalp Microneedling ─────────────────────────────────────── */
  {
    _id: 'sub-treatment-hair-loss-treatments-scalp-microneedling',
    create: true,
    slug: 'scalp-microneedling',
    num: 2,
    label: 'Scalp Microneedling',
    image: null,

    cardTitle: 'Scalp Microneedling',
    cardBody: `Scalp microneedling uses fine needles to create controlled micro-injuries in the scalp.

It is being studied as a possible supportive approach for certain types of hair thinning, including when combined with other treatments.

However, the evidence is still developing and there is no universally established treatment protocol.

Scalp microneedling is not suitable for every scalp condition. An assessment is necessary before considering it.`,
  },

  /* 3 ─ Exosome-Based Hair Treatments (information only) ────────── */
  {
    _id: 'sub-treatment-hair-loss-treatments-exosome-based-hair-treatments',
    create: true,
    slug: 'exosome-based-hair-treatments',
    num: 3,
    label: 'Exosome-Based Hair Treatments',
    image: null,

    cardTitle: 'What About Exosome-Based Hair Treatments?',
    cardBody: `Exosomes are tiny particles released by cells. Researchers are studying their possible role in hair and scalp treatments.

However, the clinical evidence for exosome-based hair loss treatments remains limited, and product quality, safety and UK regulatory requirements need careful consideration.

They should not be considered a proven or routine hair-regrowth treatment.

Any discussion of these products must be based on the specific product's evidence, regulatory status and clinical suitability.`,
  },
];

/* Nothing to hide: every sub-treatment of this page is a row. */
export const HAIR_LOSS_HIDDEN_IDS = [];
