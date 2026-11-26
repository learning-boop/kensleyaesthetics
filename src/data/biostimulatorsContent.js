/**
 * Biostimulators — page content (Nov 2026 content plan,
 * "Kensley_Aesthetics_Biostimulators_Main_Subtreatments_FAQs.docx", 25 Nov 2026).
 *
 * Single source of truth for:
 *   • the local preview, before anything is pushed (pages fall back to this
 *     file whenever Sanity has not received the new fields yet)
 *   • scripts/push-biostimulators.mjs, which writes this content to Sanity
 *
 * Once pushed, Sanity wins: editors change the copy in Studio and the site
 * reads it from there. This file is then only a fallback.
 *
 * URLs: the doc proposes /treatments/<name>-newcastle. On this site
 * /treatments/* are the Signature Packages, so — as with Skin Boosters — the
 * doc's slugs live under the hub: /main-treatments/biostimulators/<name>-newcastle.
 *
 * Genefill DX is HELD (doc: "NOT CLEARED FOR LIVE PUBLICATION" until the
 * 29 July 2026 MHRA field safety notice has been reviewed). Its content is
 * stored here and in Sanity, but the page is not built, not listed on the hub
 * and not in the sitemap while `held: true`. To release it: set held: false,
 * add it to the hub's Sub-Treatments list in Studio, and add its slug to the
 * live list in public/.htaccess.
 *
 * Wording follows the DSB(P) audit (Nov 2026): no "guarantee", no "the best".
 * Three internal phrases in the doc ("instructions reviewed for this draft")
 * were shortened so they read correctly on a live page.
 *
 * Text format used in every `body` / `description` / `cardBody` field:
 *   - a blank line starts a new paragraph
 *   - lines starting with "- " become a bullet list
 *   - a line starting with "> " becomes a highlighted quote
 */

export const BIOSTIMULATORS_SLUG = 'biostimulators';
export const BIOSTIMULATORS_MAIN_ID = 'mainTreatment-biostimulators';

/* ── Main page: /main-treatments/biostimulators ───────────────────── */
export const BIOSTIMULATORS_MAIN = {
  label: 'Biostimulators',
  image: 'https://cdn.sanity.io/images/puzajrus/production/fab59cd3556f8ebc49a438f02ee6c5883200b145-500x500.png',
  seoTitle: 'Biostimulators Newcastle | Sculptra & Radiesse | Kensley',
  seoDescription: 'Explore biostimulator treatments in Newcastle, including Sculptra and Radiesse. Understand collagen stimulation, treatment planning, risks and suitability.',
  heroTitle: 'Biostimulator Treatments in Newcastle',
  tagline: 'A considered approach to facial volume, skin firmness and collagen stimulation.',
  description: `As we age, changes in collagen, skin elasticity and facial volume can gradually affect the way our face looks and feels. Biostimulator treatments offer an approach to non-surgical facial rejuvenation by encouraging the skin's natural tissue response. Depending on the product, treatment may provide gradual improvements in facial support, an initial filling effect, or a combination of both.

At Kensley Aesthetics in Jesmond, Newcastle upon Tyne, our approach begins with understanding your concerns and helping you explore treatments appropriate for your skin, facial anatomy and expectations.`,
  heroCtaLabel: 'Book Your Consultation',
  introSections: [
    {
      heading: 'What Are Biostimulators?',
      body: `Biostimulators are injectable products that encourage the body's own collagen-producing processes. Collagen is an important structural protein that helps support the skin. Over time, changes in collagen production and facial fat distribution can contribute to a loss of firmness and volume.

Some biostimulators work gradually as the tissue responds to the injected material. Others combine collagen-stimulating particles with a gel that can provide an immediate filling effect. Unlike treatments designed primarily for surface hydration, biostimulators are generally considered when changes in tissue support, volume or selected skin-quality concerns are part of the patient's goals.`,
      linkLabel: 'Explore Skin Boosters',
      linkUrl: '/main-treatments/skin-boosters',
    },
    {
      heading: 'How Do Biostimulators Work?',
      body: `After injection, certain materials interact with the surrounding tissue and encourage a response that includes new collagen formation. The precise effect depends on the product.

Sculptra contains poly-L-lactic acid (PLLA), a biodegradable material that encourages gradual tissue changes. Radiesse contains calcium hydroxylapatite (CaHA) microspheres suspended in a gel. The gel provides an initial filling effect, while the CaHA component contributes to a longer-term tissue response.

Hybrid fillers, including HArmonyCa and Genefill DX, combine hyaluronic acid with another particulate material. Their formulations and clinical evidence differ. Because these products work differently, choosing a treatment requires more than selecting a familiar brand name.`,
    },
    {
      heading: 'What Can Biostimulator Treatments Help With?',
      body: `Depending on the product and the area assessed, biostimulators may be considered for age-related facial volume changes, the appearance of certain folds, changes in facial contours and selected concerns about skin support or firmness.

Some patients are interested in subtle changes that develop progressively. Others want to explore whether an initial improvement in facial volume or contour may be appropriate. Biostimulators cannot stop ageing or promise tighter skin. They are not a substitute for surgery where significant skin laxity is present.`,
    },
    {
      heading: 'Who May Be Suitable?',
      body: `Biostimulators may be appropriate for adults experiencing certain changes in facial volume, skin structure or contours. Your suitability depends on several factors, including facial anatomy, skin health, previous aesthetic treatments, medical conditions, allergies and expectations.

Some treatments may not be suitable during pregnancy or breastfeeding, or where active infection, inflammation or certain medical conditions are present. A consultation also allows us to explore alternatives. In some cases, a skin booster, conventional dermal filler, another approach or no treatment may be preferable.`,
      linkLabel: 'Explore Dermal Fillers',
      linkUrl: '/main-treatments/dermal-fillers',
    },
  ],
  treatmentsHeading: 'Explore Biostimulator Treatment Options',
  treatmentsIntro: 'Each treatment below has its own page covering how it works, suitability, recovery, risks and FAQs. Your clinician will help you understand which option, if any, is appropriate for you.',
  pageSections: [
    {
      heading: 'Genefill DX — HA and Dextranomer',
      body: `Genefill DX is a hybrid dermal filler containing cross-linked hyaluronic acid and dextranomer microparticles. Its manufacturer describes the product for selected facial volume and contour concerns. It differs from PLLA- and CaHA-based products in its composition and available supporting evidence.

> Important: availability and suitability must be confirmed with the clinic. Product-specific safety and regulatory checks are required before offering or booking this treatment.`,
    },
    {
      heading: 'Sculptra vs Radiesse: Understanding the Difference',
      body: `Although both treatments can encourage collagen-related tissue changes, their initial effects and typical treatment plans differ.

Sculptra: changes that develop gradually. Sculptra is often discussed when a gradual approach to improving selected volume or structural concerns is appropriate. The initial appearance after injection may be influenced by the liquid used to prepare the suspension and by temporary swelling. This should not be mistaken for the final result.

Radiesse: an initial filling effect. Radiesse can provide an immediate filling effect through its gel carrier, followed by a longer-term tissue response involving its CaHA microspheres. This may be relevant when the concern involves facial volume or contour support, provided the product is appropriate for the treatment area.

Neither treatment is automatically better. The decision should consider your anatomy, goals, medical history and willingness to undergo further sessions.`,
    },
    {
      heading: 'Your Consultation and Treatment Journey',
      body: `- Understanding your concerns — we begin by discussing the changes you have noticed, what you hope to achieve and your previous medical or aesthetic treatment history.
- Assessing your options — your clinician assesses the relevant facial areas and explains which approaches may be suitable, including the differences between biostimulators and other injectable treatments.
- Treatment planning — if a biostimulator is appropriate, you will be informed about the proposed product, number of appointments, expected costs, likely changes, limitations and possible risks.
- Treatment and aftercare — treatment involves injections performed using a product-specific technique. The procedure, preparation and aftercare depend on the product selected. You may experience temporary swelling, bruising, tenderness or redness. Follow-up arrangements will be explained as part of your individual plan.`,
    },
    {
      heading: 'Results and Recovery',
      body: `Some products produce gradual improvements, while others provide an initial filling effect followed by further tissue changes. The duration of the result varies according to the formulation, area treated, amount used and individual response.

Some treatments require a course of appointments. Others may be reviewed after an initial session before further treatment is considered. Biostimulator results are temporary and cannot be promised. Your clinician should explain what is realistic for your individual circumstances.`,
    },
    {
      heading: 'Possible Risks and Important Considerations',
      body: `All injectable biostimulator treatments carry risks. Common temporary reactions include swelling, redness, bruising, tenderness and discomfort.

Less common complications can include infection, inflammation, lumps, nodules, delayed reactions and unwanted contour changes. Rare but serious vascular complications can cause tissue damage and, exceptionally, visual impairment or other serious harm.

> Severe or increasing pain, unusual skin discolouration, changes in vision or symptoms suggesting a stroke require urgent medical assessment.

Not all biostimulators can be dissolved or reversed in the same way as HA-only fillers. Understanding the chosen product is an important part of informed consent.`,
    },
    {
      heading: 'Why Consider Kensley Aesthetics?',
      body: `At Kensley Aesthetics, our approach is centred on understanding the individual rather than recommending a particular treatment to everyone. We believe a good consultation should explain what an injectable treatment may achieve, its limitations, possible complications and the alternatives available.

Located in Jesmond, Newcastle upon Tyne, Kensley welcomes patients who want to discuss non-surgical aesthetic treatments in a calm, professional setting. Whether you are researching Sculptra, comparing Radiesse with another filler or simply learning about collagen-stimulating treatments, we encourage informed decisions without unnecessary pressure.`,
    },
  ],
  faqHeading: 'Biostimulators FAQs',
  faqs: [
    {
      q: 'What are biostimulators used for?',
      a: 'They are used for selected aesthetic concerns involving volume, skin support or tissue quality. Some work gradually through collagen stimulation, while others also have an immediate filling effect.',
    },
    {
      q: 'Where can I discuss biostimulator treatments in Newcastle?',
      a: 'Kensley Aesthetics is based in Jesmond, Newcastle upon Tyne. You can book a consultation to discuss your concerns and suitable treatment options.',
    },
    {
      q: 'Is Sculptra the same as Radiesse?',
      a: 'No. Sculptra contains poly-L-lactic acid and works progressively. Radiesse contains calcium hydroxylapatite microspheres in a gel carrier that can provide an immediate filling effect.',
    },
    {
      q: 'How many Sculptra sessions are usually needed?',
      a: 'Sculptra is usually planned as a course. Manufacturer instructions describe treatment cycles with sessions spaced at least four weeks apart, with the total number determined by assessment and product guidance.',
    },
    {
      q: 'How long do biostimulator results last?',
      a: 'It depends on the product, treatment area and individual response. Published studies report results lasting two years or longer in some Sculptra settings; other products have different evidence and durations.',
    },
    {
      q: 'Can Radiesse be used for lip fillers?',
      a: 'The Radiesse instructions for use specify that the product is not intended for the lips. Other appropriately selected products may be discussed for lip enhancement.',
    },
    {
      q: 'Are biostimulators suitable for everyone?',
      a: 'No. Medical history, allergies, skin condition, previous procedures, product contraindications and expectations all influence suitability.',
    },
    {
      q: 'What is the difference between biostimulators and skin boosters?',
      a: 'Skin boosters generally focus on hydration and selected skin-quality concerns. Biostimulators are often considered for volume and support, although formulations and purposes can overlap.',
    },
    {
      q: 'Do biostimulator injections hurt?',
      a: 'Discomfort varies. Your clinician can explain the proposed injection technique and the pain-management options suitable for the specific product.',
    },
    {
      q: 'Is there downtime after treatment?',
      a: 'Some redness, swelling, bruising or tenderness is possible. Recovery and aftercare depend on the product and individual reaction.',
    },
    {
      q: 'Can biostimulators be dissolved?',
      a: 'PLLA and CaHA products cannot be reversed simply with hyaluronidase in the same way as many HA-only fillers. Hybrid products require product-specific complication management.',
    },
    {
      q: 'Can biostimulators cause lumps?',
      a: 'Yes. Nodules, papules or other irregularities can develop, sometimes after a delay. Your clinician should explain the relevant risk for the chosen product.',
    },
    {
      q: 'What is HArmonyCa made from?',
      a: 'HArmonyCa combines hyaluronic acid and calcium hydroxylapatite. It is a hybrid injectable intended for selected facial soft-tissue augmentation.',
    },
    {
      q: 'Is Genefill DX available in Newcastle?',
      a: 'Product availability should be confirmed directly with the clinic. Kensley should verify the current product documentation and the status of relevant safety notices before offering treatment.',
    },
  ],
  ctaHeading: 'Ready to Explore Your Treatment Options?',
  ctaBody: 'Every patient\'s facial anatomy, skin and aesthetic goals are different. At Kensley Aesthetics, your consultation provides an opportunity to discuss your concerns and find out whether a biostimulator or another treatment may be appropriate.',
  ctaAddress: `Kensley Aesthetics
Old Brewery Court, 156 Sandyford Road
Jesmond, Newcastle upon Tyne, NE2 1XG`,
  ctaPhone: '0333 057 0295',
  ctaLabel: 'Book Your Consultation',
};

/* ── The treatment pages: /main-treatments/biostimulators/<slug> ──
 * `_id`      Sanity document id. Radiesse already exists (its image is kept);
 *            Sculptra, HArmonyCa and Genefill DX are created.
 * `oldSlug`  slug before Nov 2026; the old URL 301-redirects to the new one.
 * `held`     content stored but page NOT published (Genefill DX).
 * `image`    Sanity image. Sculptra and HArmonyCa use the project image library
 *            (src/data/images/kensley-treatment-images/05-biostimulators/).
 * `card*`    the row shown for this treatment on the main page.
 * `related`  slugs of related Biostimulator pages.
 */
export const BIOSTIMULATORS_SUBS = [
  {
    _id: 'sub-treatment-biostimulators-sculptra',
    slug: 'sculptra-newcastle',
    num: 1,
    label: 'Sculptra',
    image: 'https://cdn.sanity.io/images/puzajrus/production/8d4f5b16fe8031cdd4995388f01972c3d0843fc3-1536x1024.webp',
    cardTitle: 'Sculptra — Gradual Collagen Stimulation',
    cardBody: `Sculptra is a PLLA-based injectable designed to encourage gradual collagen formation within treated tissues. It may be considered for selected changes in facial volume, including areas such as the cheeks and temples, following a clinical assessment.

Unlike conventional hyaluronic acid fillers, Sculptra is not primarily chosen for an immediate gel-filling effect. Improvements develop over weeks and months as the tissue responds. Treatment is usually planned across several appointments, with the number of sessions based on the area being treated and the individual response.`,
    cardLinkLabel: 'Explore Sculptra Treatment',
    seoTitle: 'Sculptra Newcastle | Collagen Stimulation | Kensley',
    seoDescription: 'Considering Sculptra in Newcastle? Understand gradual collagen stimulation, facial volume, treatment sessions, results, recovery and risks.',
    heroTitle: 'Sculptra Treatment in Newcastle',
    tagline: 'Gradual collagen stimulation. A personalised approach to facial volume and skin structure.',
    description: `Have you noticed changes in the fullness of your cheeks, temples or overall facial contours? These changes can happen gradually as facial fat distribution and collagen levels change with age.

Sculptra is an injectable treatment that may be considered for selected facial volume and structural concerns. Rather than relying mainly on an immediate gel-filling effect, it encourages the body's own collagen response over time. At Kensley Aesthetics in Jesmond, we can discuss whether this approach is appropriate for your individual needs.`,
    heroCtaLabel: 'Book a Consultation',
    pageSections: [
      {
        heading: 'What Is Sculptra?',
        body: `Sculptra is an injectable implant containing poly-L-lactic acid, commonly known as PLLA. PLLA is a biodegradable material that has also been used in other medical applications.

In aesthetic treatment, Sculptra is used to support gradual changes in soft tissue and collagen formation. The treatment is different from a conventional hyaluronic acid filler, which primarily adds volume through the material injected.`,
      },
      {
        heading: 'How Does Sculptra Work?',
        body: `Sculptra is supplied as a powder and prepared as a suspension before injection. After treatment, the PLLA particles encourage a local tissue response associated with new collagen formation. This process happens gradually over the following weeks and months.

You may notice some fullness immediately after treatment, but this can be caused by the injected liquid and temporary swelling. It does not necessarily represent the eventual result. As the tissue response develops, selected areas may gradually appear fuller or better supported.`,
      },
      {
        heading: 'Areas That May Be Considered',
        body: `Depending on your anatomy and the product's intended use, Sculptra may be discussed for concerns involving the cheeks, temples and certain facial folds. It may be relevant when a gradual approach to facial volume change is preferred.

However, Sculptra is not suitable for every anatomical area. The manufacturer's instructions specifically advise against injecting it into the red portion of the lips or the area around the eyes. The appropriate treatment areas must be determined during a professional assessment.`,
      },
      {
        heading: 'How Many Sculptra Sessions May Be Needed?',
        body: `Sculptra is generally planned as a course of treatment rather than a single appointment. Current manufacturer instructions describe a course of multiple sessions, often spaced at least four weeks apart, with the effect assessed after each appointment.

Your clinician will recommend the appropriate number of appointments based on your needs and the relevant product instructions. Gradual changes mean that patience is important. Additional treatment should not be rushed before the response to previous sessions has been evaluated.`,
      },
      {
        heading: 'When Can Results Be Seen?',
        body: `Sculptra works progressively, and visible changes may develop over several weeks and months. Published clinical studies have reported improvements lasting two years or longer in some patients and treatment settings.

This does not mean every patient will see the same result or duration. Your outcome depends on factors including the treatment area, amount used, tissue characteristics and individual response.`,
      },
      {
        heading: 'Recovery and Aftercare',
        body: `Temporary swelling, redness, bruising, tenderness or itching may occur after treatment. Your clinician will explain the appropriate aftercare, which may include massage of the treated areas following the product-specific instructions.

You should also receive guidance about sun exposure, other skin treatments and when to contact the clinic if you are concerned.`,
      },
      {
        heading: 'Risks and Suitability',
        body: `Sculptra can cause lumps or nodules, including delayed reactions that develop weeks or months after injection. Inflammation, infection, asymmetry and other complications are possible. Rare but serious vascular events can occur with injectable implants.

Treatment may not be suitable if you have certain allergies, active infection or inflammation near the treatment site, or other relevant medical conditions. Safety during pregnancy and breastfeeding has not been established.

Your clinician should assess your history, previous treatments and any medicines that may influence your suitability.`,
      },
      {
        heading: 'Sculptra Compared with Radiesse',
        body: `Sculptra is generally chosen for a gradual tissue response. Radiesse, by contrast, contains CaHA microspheres in a gel carrier and can provide an initial filling effect alongside later tissue changes.

Neither is universally preferable. A good discussion starts with your anatomy and the concern you want to address.`,
        linkLabel: 'Explore Radiesse Treatment',
        linkUrl: '/main-treatments/biostimulators/radiesse-newcastle',
      },
      {
        heading: 'Your Consultation at Kensley Aesthetics',
        body: `Your consultation provides time to discuss your concerns, previous treatments, suitability, the proposed treatment course, costs, aftercare and risks. We also consider whether a conventional dermal filler, skin booster or another approach may be more appropriate.

You should feel comfortable asking questions and deciding whether to proceed.`,
      },
    ],
    faqHeading: 'Sculptra FAQs',
    faqs: [
      {
        q: 'Is Sculptra the same as a dermal filler?',
        a: 'Sculptra is an injectable soft-tissue implant, but its effects develop differently from those of a conventional HA filler. Its collagen-related changes generally appear gradually.',
      },
      {
        q: 'Is one Sculptra session enough?',
        a: 'Not always. Sculptra is commonly planned as a course, with the number of sessions based on the individual assessment and manufacturer guidance.',
      },
      {
        q: 'How long does Sculptra last?',
        a: 'Studies have shown improvements lasting at least two years in some settings. Individual results and duration vary.',
      },
      {
        q: 'Can Sculptra cause lumps?',
        a: 'Yes. Nodules and papules are recognised potential complications, including delayed reactions.',
      },
      {
        q: 'Is Sculptra suitable for my cheeks or temples?',
        a: 'These are among the areas described in the manufacturer indications, but personal suitability depends on anatomy, medical history and clinician assessment.',
      },
    ],
    ctaHeading: 'Ready to Discuss Sculptra?',
    ctaBody: 'If you are exploring Sculptra in Newcastle, a personalised consultation can help you understand whether gradual collagen stimulation is appropriate for your concerns.',
    ctaLabel: 'Book Your Consultation',
    backLinkLabel: 'Back to All Biostimulators',
    related: ['radiesse-newcastle', 'harmonyca-newcastle'],
  },
  {
    _id: 'sub-treatment-biostimulators-radiesse',
    oldSlug: 'radiesse',
    slug: 'radiesse-newcastle',
    num: 2,
    label: 'Radiesse',
    image: 'https://cdn.sanity.io/images/puzajrus/production/4c29bc948170cc34332678e12c344f1cec78d775-1536x1024.webp',
    cardTitle: 'Radiesse — Facial Volume and Collagen Stimulation',
    cardBody: `Radiesse contains calcium hydroxylapatite microspheres within a gel carrier. The gel can provide an initial filling effect, while the CaHA component contributes to changes in surrounding tissue over time.

Depending on the formulation and intended use, Radiesse may be considered for selected facial folds, contours and other areas of soft-tissue support. It differs from an HA-only dermal filler and cannot simply be dissolved using hyaluronidase.`,
    cardLinkLabel: 'Explore Radiesse Treatment',
    seoTitle: 'Radiesse Newcastle | CaHA Collagen Stimulator | Kensley',
    seoDescription: 'Learn about Radiesse treatment in Newcastle, including facial volume, collagen stimulation, expected results, recovery, suitability and risks.',
    heroTitle: 'Radiesse Treatment in Newcastle',
    tagline: 'Facial support with a collagen-stimulating approach.',
    description: `Changes in facial contours and soft-tissue support can develop naturally with age. For some people, the concern is a loss of definition or fullness. Others notice particular folds becoming more visible.

Radiesse is an injectable implant that may be considered for selected facial volume and contour concerns. It differs from many conventional fillers because its formulation can provide an initial filling effect alongside a longer-term tissue response. At Kensley Aesthetics in Jesmond, a consultation can help establish whether Radiesse is suitable for you.`,
    heroCtaLabel: 'Book a Consultation',
    pageSections: [
      {
        heading: 'What Is Radiesse?',
        body: `Radiesse contains calcium hydroxylapatite microspheres suspended within a gel carrier. Calcium hydroxylapatite, often abbreviated to CaHA, is a mineral-based material used in medical applications.

Radiesse is a biostimulating filler rather than a conventional hyaluronic acid-only filler. The specific Radiesse formulation selected matters because different versions have different ingredients and intended uses.`,
      },
      {
        heading: 'How Does Radiesse Work?',
        body: `The gel carrier can provide an initial filling effect after injection. Over time, the CaHA microspheres interact with the surrounding tissue and can support the formation of new collagen and elastin.

The gel and microspheres are gradually broken down by the body, although the response and duration vary. This combination distinguishes Radiesse from Sculptra, which is primarily associated with gradual changes rather than an immediate filling effect from a gel.`,
      },
      {
        heading: 'What Can Radiesse Be Used For?',
        body: `Depending on the exact formulation and its instructions for use, Radiesse may be considered for certain facial folds, soft-tissue volume concerns and facial contour changes. Some formulations have additional intended uses involving the hands or décolletage.

However, the treatment is not appropriate for all anatomical areas. The manufacturer's instructions specify that it is not intended for the lips, nose or glabellar region. A clinical assessment is essential to determine whether the product is appropriate for the area and concern being discussed.`,
      },
      {
        heading: 'Results and How Long They May Last',
        body: `Radiesse can provide an immediate filling effect, although swelling may influence the initial appearance. Longer-term tissue changes develop progressively.

Clinical results vary according to the formulation, treatment area, injection technique and individual response. Some manufacturer information reports effects lasting a year or longer in certain studied indications, but no specific duration should be promised to every patient.`,
      },
      {
        heading: 'How Many Radiesse Sessions Are Needed?',
        body: `The number of appointments varies. Some patients may be assessed for an initial treatment followed by a review, while others may require a more individualised plan.

Further injections should only be considered after allowing enough time to assess the previous treatment. Your clinician will explain the intended product, likely number of appointments and possible follow-up costs.`,
      },
      {
        heading: 'Recovery and Aftercare',
        body: `Temporary redness, swelling, tenderness, bruising or firmness can occur. Your clinician will explain what to expect, which activities to avoid, and how to care for the treated area.

You should also know which symptoms require immediate medical assessment.`,
      },
      {
        heading: 'Risks and Important Considerations',
        body: `Radiesse carries risks including inflammation, infection, lumps, nodules, asymmetry and contour irregularities. Rare vascular complications can result in tissue damage, visual impairment or other serious harm.

Unlike conventional HA-only fillers, Radiesse cannot be dissolved simply using hyaluronidase. Certain medical conditions, allergies, skin problems and previous treatments may affect suitability.

The product instructions also include specific contraindications relating to the treatment area, pregnancy, breastfeeding and other patient factors. These risks and precautions should be discussed before any injection.`,
      },
      {
        heading: 'Radiesse vs Sculptra',
        body: `Both products can be described as collagen-stimulating injectables, but they are different materials. Sculptra is PLLA-based and works gradually. Radiesse contains CaHA within a gel carrier, which provides an initial filling effect.

Neither approach is automatically more suitable or effective for every patient. The decision depends on your anatomy, treatment goals and clinical assessment.`,
        linkLabel: 'Explore Sculptra Treatment',
        linkUrl: '/main-treatments/biostimulators/sculptra-newcastle',
      },
      {
        heading: 'Why Consider a Consultation at Kensley?',
        body: `A good consultation explains not only the treatment's potential benefits but also its limitations. At Kensley Aesthetics, we take time to discuss the changes you have noticed, your expectations and the treatment options that may be appropriate.

You will have the opportunity to ask questions and understand the risks before deciding whether to proceed.`,
      },
    ],
    faqHeading: 'Radiesse FAQs',
    faqs: [
      {
        q: 'Does Radiesse work immediately?',
        a: 'Its gel carrier can produce an initial filling effect, while longer-term collagen-related tissue changes develop gradually.',
      },
      {
        q: 'Is Radiesse suitable for lip enhancement?',
        a: 'The product instructions specify that Radiesse is not intended for the lips.',
      },
      {
        q: 'Can Radiesse be dissolved?',
        a: 'Radiesse is not an HA-only filler and cannot simply be dissolved using hyaluronidase.',
      },
      {
        q: 'Is Radiesse a collagen stimulator?',
        a: 'Yes. Its calcium hydroxylapatite component can support a tissue response involving collagen and elastin.',
      },
      {
        q: 'Is Radiesse better than Sculptra?',
        a: 'Neither is universally better. They work differently and may be suited to different treatment goals.',
      },
    ],
    ctaHeading: 'Ready to Explore Radiesse?',
    ctaBody: 'If you are considering Radiesse treatment in Newcastle, a consultation can help you understand whether it is appropriate for your facial concerns.',
    ctaLabel: 'Book Your Consultation',
    backLinkLabel: 'Back to All Biostimulators',
    related: ['sculptra-newcastle', 'harmonyca-newcastle'],
  },
  {
    _id: 'sub-treatment-biostimulators-harmonyca',
    slug: 'harmonyca-newcastle',
    num: 3,
    label: 'HArmonyCa',
    image: 'https://cdn.sanity.io/images/puzajrus/production/0c0082c7a1e2d6ab5bc9a8a3b08893c61832ab8d-1536x1024.webp',
    cardTitle: 'HArmonyCa — A Hybrid Injectable',
    cardBody: `HArmonyCa combines hyaluronic acid and calcium hydroxylapatite in one injectable product. The HA component provides an initial filling effect, while CaHA supports collagen stimulation. It is intended for selected facial soft-tissue augmentation in adults.

Treatment suitability and the areas that may be treated depend on the product instructions and a professional assessment.`,
    cardLinkLabel: 'Explore HArmonyCa Treatment',
    seoTitle: 'HArmonyCa Newcastle | HA & CaHA Hybrid Filler | Kensley',
    seoDescription: 'Understand HArmonyCa hybrid filler in Newcastle, how HA and CaHA work together, potential facial applications, recovery and risks.',
    heroTitle: 'HArmonyCa Treatment in Newcastle',
    tagline: 'A hybrid approach to facial volume and tissue support.',
    description: 'Changes in facial volume and skin structure can happen gradually with age. When considering injectable treatments, it is useful to understand that some products are designed to provide volume, while others also encourage changes in the surrounding tissue. HArmonyCa combines these approaches in one formulation.',
    heroCtaLabel: 'Book a Consultation',
    pageSections: [
      {
        heading: 'What Is HArmonyCa?',
        body: `HArmonyCa is a hybrid dermal filler containing hyaluronic acid (HA) and calcium hydroxylapatite (CaHA). Hyaluronic acid provides an initial filling effect, while the CaHA component is intended to support collagen stimulation.

The UK product formulation also contains lidocaine, a local anaesthetic included to reduce discomfort during treatment. HArmonyCa is intended for selected facial soft-tissue augmentation in adults aged 18 and over.`,
      },
      {
        heading: 'How Does HArmonyCa Work?',
        body: `The hyaluronic acid component helps provide volume within the treated tissue. The CaHA component encourages a subsequent tissue response that can support collagen formation over time.

This means HArmonyCa differs from a conventional HA-only dermal filler. It is also different from Sculptra, which contains PLLA and generally produces gradual changes without the same immediate gel-filling approach.`,
      },
      {
        heading: 'Who May Be Suitable?',
        body: `HArmonyCa may be considered for selected facial soft-tissue concerns where volume and tissue support are relevant. However, the product is not suitable for every area of the face or every individual.

Your clinician should assess your facial anatomy, previous injectable treatments, allergies, medical history and expectations before recommending treatment. Pregnancy, breastfeeding and certain health conditions may affect suitability.`,
      },
      {
        heading: 'What Results Can Be Expected?',
        body: `An initial filling effect may be visible following treatment, although swelling can influence the appearance. Longer-term tissue changes develop gradually.

Individual outcomes and duration vary. No particular level of lifting, tightening or volume improvement can be promised.`,
      },
      {
        heading: 'Recovery, Risks and Aftercare',
        body: `Temporary redness, bruising, swelling and tenderness may occur after treatment. Other complications can include inflammation, nodules, infection and rare but serious vascular events.

Because the formulation contains both HA and CaHA, its complication management should not be assumed to be the same as that of an HA-only filler. Your clinician should provide product-specific aftercare and explain the signs that require urgent assessment.`,
      },
      {
        heading: 'HArmonyCa Compared with Other Biostimulators',
        body: 'HArmonyCa differs from Sculptra in both composition and initial filling effect. It shares the CaHA component with Radiesse but also contains hyaluronic acid. The choice between these products depends on the treatment goal, intended anatomical area and professional assessment.',
        linkLabel: 'Explore Radiesse Treatment',
        linkUrl: '/main-treatments/biostimulators/radiesse-newcastle',
      },
      {
        heading: 'Your Consultation at Kensley',
        body: 'If you are exploring hybrid fillers in Newcastle, a personalised consultation can help you understand the available treatment options, expected results, risks and alternatives. The correct product and treatment plan should be selected according to your needs rather than a particular brand preference.',
      },
    ],
    faqHeading: 'HArmonyCa FAQs',
    faqs: [
      {
        q: 'Is HArmonyCa the same as Profhilo?',
        a: 'No. HArmonyCa contains HA and CaHA and is intended for selected soft-tissue augmentation. Profhilo is a different HA formulation generally discussed for skin-quality concerns.',
      },
      {
        q: 'Does HArmonyCa work immediately?',
        a: 'Its HA component can provide an initial filling effect, while CaHA-related tissue changes develop over time.',
      },
      {
        q: 'Is HArmonyCa suitable for everyone?',
        a: 'No. Product-specific precautions, treatment-area restrictions, medical history and individual suitability must be assessed.',
      },
      {
        q: 'Is HArmonyCa the same as Radiesse?',
        a: 'No. Both contain CaHA, but HArmonyCa also contains hyaluronic acid.',
      },
    ],
    ctaHeading: 'Ready to Discuss Your Options?',
    ctaBody: 'At Kensley Aesthetics in Jesmond, we can discuss your facial concerns and the injectable treatments that may be appropriate.',
    ctaLabel: 'Book Your Consultation',
    backLinkLabel: 'Back to All Biostimulators',
    related: ['radiesse-newcastle', 'sculptra-newcastle'],
  },
  {
    _id: 'sub-treatment-biostimulators-genefill-dx',
    slug: 'genefill-dx-newcastle',
    num: 4,
    label: 'Genefill DX',
    held: true, // MHRA field safety notice (29 July 2026) to be reviewed first — see top of file
    image: null,
    cardTitle: 'Genefill DX — HA and Dextranomer',
    cardBody: `Genefill DX is a hybrid dermal filler containing cross-linked hyaluronic acid and dextranomer microparticles. Its manufacturer describes the product for selected facial volume and contour concerns. It differs from PLLA- and CaHA-based products in its composition and available supporting evidence.

Availability and suitability must be confirmed with the clinic. Product-specific safety and regulatory checks are required before offering or booking this treatment.`,
    cardLinkLabel: 'Read About Genefill DX',
    seoTitle: 'Genefill DX | HA & Dextranomer Hybrid Filler | Kensley',
    seoDescription: 'Learn about Genefill DX, a hybrid filler containing hyaluronic acid and dextranomer, including intended uses, possible risks and treatment considerations.',
    heroTitle: 'Genefill DX: Understanding HA and Dextranomer Fillers',
    tagline: 'An introduction to a hybrid injectable formulation.',
    description: `Injectable fillers differ in the materials they contain and how they interact with surrounding tissue. Genefill DX is a hybrid dermal filler combining hyaluronic acid with dextranomer microparticles.

It is intended for selected facial soft-tissue augmentation applications, but the exact formulation, device documentation and current availability must be verified before treatment is considered.`,
    heroCtaLabel: 'Discuss Your Treatment Options',
    pageSections: [
      {
        heading: 'What Is Genefill DX?',
        body: `Genefill DX contains cross-linked hyaluronic acid and dextranomer microparticles. Hyaluronic acid contributes to an initial filling effect, while dextranomer is included for its proposed biostimulatory properties.

The manufacturer describes the product for selected facial contour and volume concerns. Its composition makes it different from PLLA-based Sculptra and CaHA-based Radiesse.`,
      },
      {
        heading: 'How Does Genefill DX Work?',
        body: `The HA component provides volume within the treated tissue. The dextranomer microparticles are designed to contribute to a longer-term tissue response.

However, claims about the extent of collagen stimulation, visible improvement and treatment duration should be assessed against the clinical evidence available for the specific formulation. The evidence supporting Genefill DX should not be assumed to be equivalent to the evidence for more extensively studied injectable products.`,
      },
      {
        heading: 'Potential Treatment Applications',
        body: `Manufacturer information describes selected facial volume and contour applications, including the cheeks and certain facial folds. Treatment areas must follow the current product instructions and applicable UK medical-device requirements.

The product should not be recommended for a particular area solely because another hyaluronic acid or biostimulator formulation is used there.`,
      },
      {
        heading: 'What About Results and Recovery?',
        body: `The manufacturer describes an initial volumising effect and potential longer-term tissue changes. Duration may vary according to the treated area, product formulation, amount administered and individual response.

Temporary redness, swelling, bruising, tenderness and firmness may occur. More serious risks include infection, inflammatory reactions, nodules and vascular complications.`,
      },
      {
        heading: 'Safety and Suitability',
        body: `Genefill DX is not appropriate for every patient. The manufacturer's safety information identifies restrictions relating to certain allergies, medical conditions, active skin problems and other factors.

Before any treatment can be considered, the clinic must verify the current product instructions, applicable regulatory documentation and safety notices. Patients should be given accurate information about risks, alternatives and any relevant product-safety updates.`,
      },
      {
        heading: 'Genefill DX Compared with Other Treatments',
        body: `Sculptra contains PLLA, Radiesse contains CaHA, and HArmonyCa combines HA and CaHA. Genefill DX combines HA and dextranomer microparticles.

These products have different compositions, indications, evidence bases and complication-management requirements. They should not be treated as interchangeable simply because they fall within the wider biostimulator category.`,
      },
    ],
    faqHeading: 'Genefill DX FAQs',
    faqs: [
      {
        q: 'What is Genefill DX made from?',
        a: 'It combines cross-linked hyaluronic acid and dextranomer microparticles. The precise formulation must be checked against the current supplied product documentation.',
      },
      {
        q: 'Is Genefill DX the same as Sculptra or Radiesse?',
        a: 'No. Sculptra is PLLA-based and Radiesse is CaHA-based. Genefill DX uses a different hybrid formulation and has its own indications and evidence base.',
      },
      {
        q: 'How long do Genefill DX results last?',
        a: 'The manufacturer describes an initial filling effect and possible longer-term changes, but outcomes and duration depend on the product, injection area and individual response. No duration should be promised without clinically substantiated data.',
      },
      {
        q: 'Can I book Genefill DX at Kensley?',
        a: 'Availability must be verified by the clinic. The current device documentation and the July 2026 MHRA field safety notice should be reviewed before any treatment is offered.',
      },
    ],
    ctaHeading: 'Understanding Your Treatment Options',
    ctaBody: 'If your concern relates to facial volume, contours or skin support, a professional consultation can help determine which established treatment approaches may be appropriate. No injectable procedure should proceed without confirming medical suitability, product documentation and relevant safety information.',
    ctaLabel: 'Discuss Your Treatment Options',
    backLinkLabel: 'Back to All Biostimulators',
    related: ['sculptra-newcastle', 'radiesse-newcastle'],
  },
];

/* Existing sub-treatment NOT in the new content plan — left untouched (its URL answers 410). */
export const BIOSTIMULATORS_HIDDEN_IDS = [
  'sub-treatment-biostimulators-hyperdilute-radiesse',
];
