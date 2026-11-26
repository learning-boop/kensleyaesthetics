import { usableSlugs } from '@/src/lib/slugs';
import { client } from '@/src/lib/sanityClient';
import TreatmentDetailClient from './TreatmentDetailClient';

const SITE_URL = 'https://kensleyaesthetics.com';

export async function generateStaticParams() {
  const treatments = await client.fetch(`*[_type == "treatment"]{ "slug": slug.current }`);
  return usableSlugs(treatments.map((t) => t.slug), 'treatment').map((slug) => ({ slug }));
}

const FULL_QUERY = `*[_type == "treatment" && slug.current == $slug][0] {
  num,
  "slug": slug.current,
  label,
  tagline,
  description,
  concern,
  "image": image.asset->url,
  "image_second": image_second.asset->url,
  "reviews": reviews[].asset->url,
  benefits,
  ideal,
  prices[] { name, price },
  steps[] {
    stepTitle,
    stepDescription,
    treatments[] { name, mainTreatmentSlug }
  },
  caveatLine,
  ctaLabel,
  seoTitle,
  seoDescription,
  faqs[] { q, a },
  subTreatments[] {
    title,
    name,
    description,
    "image": image.asset->url
  }
}`;

async function getTreatment(slug) {
  return client.fetch(FULL_QUERY, { slug });
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const t = await getTreatment(slug);

  if (!t) {
    return { title: 'Signature Programmes | Kensley Aesthetics' };
  }

  const title = t.seoTitle || `${t.label} | Kensley Aesthetics`;
  const description = (t.seoDescription || t.concern || t.tagline || t.description || '').slice(0, 160);
  const url = `${SITE_URL}/treatments/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Kensley Aesthetics',
      locale: 'en_GB',
      type: 'website',
      images: [t.image || `${SITE_URL}/og/kensley-aesthetics-share.jpg`],
    },
  };
}

export default async function TreatmentDetailPage({ params }) {
  const { slug } = await params;
  const t = await getTreatment(slug);

  const jsonLd = t ? {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/treatments/${slug}#service`,
        name: t.label,
        description: t.concern || t.tagline || t.description,
        url: `${SITE_URL}/treatments/${slug}`,
        provider: { '@id': `${SITE_URL}/#clinic` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Signature Programmes', item: `${SITE_URL}/treatments` },
          { '@type': 'ListItem', position: 3, name: t.label, item: `${SITE_URL}/treatments/${slug}` },
        ],
      },
      ...(t.faqs?.length ? [{
        '@type': 'FAQPage',
        mainEntity: t.faqs.filter(f => f?.q && f?.a).map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }] : []),
    ],
  } : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <TreatmentDetailClient initialTreatment={t} />
    </>
  );
}
