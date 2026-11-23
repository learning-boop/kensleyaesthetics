import { client, MAIN_TREATMENT_DETAIL_QUERY } from '@/src/lib/sanityClient';
import { STATIC_MAIN_TREATMENTS } from '@/src/data/mainTreatments';
import { STATIC_SUB_TREATMENTS } from '@/src/data/subTreatments';
import { TREATMENT_KEYWORDS } from '@/src/data/keywords';
import { treatmentFaqs } from '@/src/data/pageFaqs';
import { withLocalMain, isLongForm, LONG_FORM_SLUGS } from '@/src/data/richTreatments';
import { isMovedMainTreatment } from '@/src/data/movedTreatments';
import { toUrlSlug, fromUrlSlug, mainTreatmentUrl } from '@/src/lib/treatmentUrls';
import MainTreatmentDetailClient from './MainTreatmentDetailClient';

const SITE_URL = 'https://kensleyaesthetics.com';

export async function generateStaticParams() {
  const sanity = await client.fetch(`*[_type == "mainTreatment"]{ "slug": slug.current }`);
  const sanitySlugs = sanity.map((t) => t.slug);
  const staticSlugs = Object.keys(STATIC_MAIN_TREATMENTS);
  // Long-form pages are built from local content even before their Sanity document exists.
  // Profhilo / Polynucleotides moved under Skin Boosters (Nov 2026): not built, old URL 301s.
  const allSlugs = [...new Set([...sanitySlugs, ...staticSlugs, ...LONG_FORM_SLUGS])].filter((s) => !isMovedMainTreatment(s));
  // The address ends with the location: /main-treatments/<slug>-newcastle-upon-tyne
  return allSlugs.map((slug) => ({ slug: toUrlSlug(slug) }));
}

// Query lives in src/lib/sanityClient.js (shared with the client view).
const FULL_QUERY = MAIN_TREATMENT_DETAIL_QUERY;

// Adds the AEO/GEO FAQ updates (src/data/pageFaqs.js) on top of the Sanity / static FAQs,
// so the visible accordion and the FAQPage schema below always match.
async function getTreatment(slug) {
  const t = await getTreatmentBase(slug);
  if (!t) return null;
  return { ...t, faqs: treatmentFaqs(slug, t.faqs) };
}

async function getTreatmentBase(slug) {
  let data = null;
  try {
    data = await client.fetch(FULL_QUERY, { slug });
  } catch (err) {
    if (!isLongForm(slug)) throw err;
  }
  // Long-form treatments (src/data/richTreatments.js): use local content until it has
  // been pushed to Sanity.
  if (isLongForm(slug)) return withLocalMain(slug, data);
  if (data) {
    if (!data.subTreatments || data.subTreatments.length === 0) {
      data.subTreatments = STATIC_SUB_TREATMENTS[slug] || [];
    }
    return data;
  }
  const staticMain = STATIC_MAIN_TREATMENTS[slug];
  if (staticMain) {
    return {
      ...staticMain,
      image: staticMain.image || null,
      image_second: staticMain.image_second || null,
      reviews: staticMain.reviews || [],
      faqs: staticMain.faqs || [],
      ideal: staticMain.ideal || null,
      subTreatments: STATIC_SUB_TREATMENTS[slug] || [],
    };
  }
  return null;
}

function buildDescription(treatment, slug) {
  const kw = TREATMENT_KEYWORDS[slug] || 'non-surgical aesthetic treatment';
  return (treatment.tagline
    ? `${treatment.tagline} — ${kw} at Kensley Aesthetics in Newcastle.`
    : `Expert ${treatment.label} at Kensley Aesthetics. ${TREATMENT_KEYWORDS[slug] || 'Non-surgical aesthetic treatments'} in Newcastle.`
  ).slice(0, 160);
}

export async function generateMetadata({ params }) {
  const slug = fromUrlSlug((await params).slug); // slug as stored in Sanity
  const t = await getTreatment(slug);

  if (!t) {
    return { title: 'Coming Soon | Kensley Aesthetics', robots: { index: false } };
  }

  const title = t.seoTitle || `${t.label} Newcastle | Kensley Aesthetics`;
  const desc = t.seoDescription || buildDescription(t, slug);
  const url = `${SITE_URL}${mainTreatmentUrl(slug)}`;

  return {
    title,
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: desc,
      url,
      siteName: 'Kensley Aesthetics',
      locale: 'en_GB',
      type: 'website',
      images: [t.image || `${SITE_URL}/og/kensley-aesthetics-share.jpg`],
    },
  };
}

export default async function MainTreatmentDetailPage({ params }) {
  const slug = fromUrlSlug((await params).slug); // slug as stored in Sanity
  const t = await getTreatment(slug);

  const jsonLd = t ? buildJsonLd(t, slug) : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <MainTreatmentDetailClient initialTreatment={t} />
    </>
  );
}

function buildJsonLd(treatment, slug) {
  const url = `${SITE_URL}${mainTreatmentUrl(slug)}`;
  const priceFrom = treatment.subTreatments
    ?.map(s => parseFloat(String(s.priceIntro || s.priceStandard || '').replace(/[^0-9.]/g, '')))
    .filter(n => Number.isFinite(n) && n > 0)
    .sort((a, b) => a - b)[0];

  const graph = [
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: treatment.heroTitle || `${treatment.label} Newcastle`,
      description: treatment.tagline || treatment.description,
      url,
      provider: { '@id': `${SITE_URL}/#clinic` },
      areaServed: [
        { '@type': 'City', name: 'Newcastle upon Tyne' },
        { '@type': 'AdministrativeArea', name: 'North East England' },
      ],
      performer: { '@id': `${SITE_URL}/#dr-tiru-matla` },
      ...(priceFrom && {
        offers: {
          '@type': 'Offer',
          priceCurrency: 'GBP',
          price: priceFrom,
          availability: 'https://schema.org/InStock',
        },
      }),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Treatments', item: `${SITE_URL}/treatments` },
        { '@type': 'ListItem', position: 3, name: treatment.label, item: url },
      ],
    },
  ];

  if (treatment.faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: treatment.faqs.filter(f => f?.q && f?.a).map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
