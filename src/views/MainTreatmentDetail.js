import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Image from 'next/image';
import { client, MAIN_TREATMENT_DETAIL_QUERY } from '../lib/sanityClient';
import { useAppointment } from '../context/AppointmentContext';
import { sanityImg } from '../utils/sanityImage';
import SeoHead from '../components/SeoHead';
import RichText from '../components/RichText';
import { BookLink, LongFormSections, TreatmentRows, ClosingCta } from '../components/TreatmentLongForm';
import { TREATMENT_KEYWORDS } from '../data/keywords';
import { STATIC_SUB_TREATMENTS } from '../data/subTreatments';
import { STATIC_MAIN_TREATMENTS } from '../data/mainTreatments';
import { treatmentFaqs } from '../data/pageFaqs';
import { isLongForm, isRich, withLocalMain } from '../data/richTreatments';
import { fromUrlSlug, mainTreatmentUrl } from '../lib/treatmentUrls';
import './pages.css';
import './TreatmentDetail.css';
import './MainTreatmentDetail.css';

function MainTreatmentDetail({ initialTreatment = null }) {
  // The address ends with the location; `slug` is the short slug stored in Sanity.
  const slug = fromUrlSlug(useParams().slug);
  const { openDrawer } = useAppointment();

  const [treatment, setTreatment] = useState(initialTreatment);
  const [loading, setLoading]     = useState(!initialTreatment);
  const [openFaq, setOpenFaq]     = useState(null);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [slideDir, setSlideDir]       = useState('right');

  useEffect(() => {
    // Always fetch fresh data from Sanity so marketer edits appear immediately.
    // initialTreatment (from static build) is shown until the fetch completes.
    if (!slug) return;
    client.fetch(MAIN_TREATMENT_DETAIL_QUERY, { slug })
      .catch(() => null)
      .then(data => {
        if (isLongForm(slug)) {
          data = withLocalMain(slug, data);
        } else if (data) {
          if (!data.subTreatments || data.subTreatments.length === 0) {
            data.subTreatments = STATIC_SUB_TREATMENTS[slug] || [];
          }
        } else {
          const staticMain = STATIC_MAIN_TREATMENTS[slug];
          if (staticMain) {
            data = {
              ...staticMain,
              image: staticMain.image || null,
              image_second: staticMain.image_second || null,
              reviews: staticMain.reviews || [],
              faqs: staticMain.faqs || [],
              ideal: staticMain.ideal || null,
              subTreatments: STATIC_SUB_TREATMENTS[slug] || [],
            };
          }
        }
        setTreatment(data ? { ...data, faqs: treatmentFaqs(slug, data.faqs) } : data);
        setLoading(false);
      });
  }, [slug]);

  if (loading) return null;
  if (!treatment) return (
    <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
      <SeoHead title="Coming Soon" description="This treatment page is being prepared." path={`/main-treatments/${slug}`} noindex />
      <p style={{ fontFamily: 'Cormorant, Georgia, serif', fontSize: 22, letterSpacing: 2, color: 'var(--color-primary)' }}>
        Content coming soon
      </p>
      <p style={{ fontSize: 13, color: 'var(--color-primary)', opacity: 0.6 }}>
        This treatment page is being prepared. Check back shortly.
      </p>
      <Link to="/treatments" style={{ fontSize: 13, color: 'var(--color-primary)' }}>
        View All Treatments
      </Link>
    </div>
  );

  // Long-form layout: content sections, treatment rows, closing CTA.
  // Rows open a sub-treatment page only where those exist (see TreatmentRows).
  const rich     = isRich(treatment);
  const showRows = rich && isLongForm(slug) && (treatment.subTreatments || []).length > 0;

  const reviews = treatment.reviews || [];
  const prevReview = () => { setSlideDir('left');  setReviewIndex(i => (i - 1 + reviews.length) % reviews.length); };
  const nextReview = () => { setSlideDir('right'); setReviewIndex(i => (i + 1) % reviews.length); };

  const fallbackDescription = treatment.tagline
    ? `${treatment.tagline} — ${TREATMENT_KEYWORDS[slug] || 'non-surgical aesthetic treatment'} at Kensley Aesthetics in Newcastle.`
    : `Expert ${treatment.label} at Kensley Aesthetics. ${TREATMENT_KEYWORDS[slug] || 'Non-surgical aesthetic treatments'} in Newcastle.`;

  // Derive lowest numeric price across sub-treatments for schema
  const priceFrom = treatment.subTreatments
    ?.map(s => parseFloat(String(s.priceIntro || s.priceStandard || '').replace(/[^0-9.]/g, '')))
    .filter(n => Number.isFinite(n) && n > 0)
    .sort((a, b) => a - b)[0];

  // When the page is pre-rendered (initialTreatment), FAQPage + Service schema is already output
  // server-side by app/main-treatments/[slug]/page.js — skip it here to avoid duplicates.
  return (
    <>
      <SeoHead
        title={treatment.seoTitle || `${treatment.label} Newcastle | Kensley Aesthetics`}
        exactTitle={Boolean(treatment.seoTitle)}
        description={(treatment.seoDescription || fallbackDescription).slice(0, 160)}
        image={treatment.image}
        path={`/main-treatments/${slug}`}
        faqs={initialTreatment ? undefined : treatment.faqs}
        breadcrumbs={initialTreatment ? undefined : [
          { name: 'Home',           path: '/' },
          { name: 'Treatments',     path: '/treatments' },
          { name: treatment.label,  path: `/main-treatments/${slug}` },
        ]}
        jsonLd={initialTreatment ? undefined : {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              '@id': `https://kensleyaesthetics.com${mainTreatmentUrl(slug)}#service`,
              name: treatment.heroTitle || `${treatment.label} Newcastle`,
              description: treatment.tagline || treatment.description,
              url: `https://kensleyaesthetics.com${mainTreatmentUrl(slug)}`,
              provider: { '@id': 'https://kensleyaesthetics.com/#clinic' },
              areaServed: [
                { '@type': 'City', name: 'Newcastle upon Tyne' },
                { '@type': 'AdministrativeArea', name: 'North East England' },
              ],
              performer: { '@id': 'https://kensleyaesthetics.com/#dr-tiru-matla' },
              ...(priceFrom && {
                offers: {
                  '@type': 'Offer',
                  priceCurrency: 'GBP',
                  price: priceFrom,
                  availability: 'https://schema.org/InStock',
                },
              }),
            },
          ],
        }}
      />

      {/* ── HERO: split layout ───────────────────────────── */}
      <section className={`mtd-hero${rich ? ' mtd-hero--long' : ''}`}>
        <div className="mtd-hero__content">
          <span className="mtd-hero__eyebrow">Kensley Aesthetics</span>
          <h1 className="mtd-hero__title">{treatment.heroTitle || treatment.label}</h1>
          {treatment.tagline && (
            <p className="mtd-hero__tagline">{treatment.tagline}</p>
          )}
          {rich ? (
            <RichText text={treatment.description} className="rt mtd-hero__rich" leadClassName="lf-lead" />
          ) : treatment.description && (
            <p className="mtd-hero__desc">{treatment.description}</p>
          )}
          <div className="mtd-hero__actions">
            {rich ? (
              <BookLink label={treatment.heroCtaLabel || treatment.ctaLabel} className="mtd-btn mtd-btn--dark" />
            ) : (
              <button className="mtd-btn mtd-btn--dark" onClick={openDrawer}>
                Book a Consultation
              </button>
            )}
          </div>
        </div>
        <div className="mtd-hero__image-wrap">
          {treatment.image && (
            <Image src={sanityImg(treatment.image, { width: 800 })} alt={treatment.heroTitle || treatment.label} className="mtd-hero__image" width={800} height={1000} sizes="(max-width: 768px) 100vw, 50vw" priority />
          )}
        </div>
      </section>

      {/* ── SECOND IMAGE + DESCRIPTION SPLIT (standard layout only) ── */}
      {!rich && treatment.image_second && (
        <section className="mtd-split">
          <div className="mtd-split__img-wrap">
            <Image src={sanityImg(treatment.image_second, { width: 700 })} alt={treatment.label} className="mtd-split__img" width={700} height={875} loading="lazy" sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
          <div className="mtd-split__content">
            <span className="mtd-split__eyebrow">About This Treatment</span>
            <h2 className="mtd-split__title">Your consultation comes first</h2>
            <p className="mtd-split__body">
              Every treatment at Kensley Aesthetics starts with a consultation, so we can
              check it suits you and explain what to expect, including results, recovery and possible risks.
            </p>
            <button className="mtd-btn mtd-btn--dark" onClick={openDrawer}>
              Book a Consultation
            </button>
          </div>
        </section>
      )}

      {/* ── LONG-FORM: intro sections → treatment rows → further sections ── */}
      {rich && <LongFormSections sections={treatment.introSections} />}

      {showRows && (
        <TreatmentRows
          parentSlug={slug}
          heading={treatment.treatmentsHeading}
          intro={treatment.treatmentsIntro}
          items={treatment.subTreatments}
        />
      )}

      {rich && <LongFormSections sections={treatment.pageSections} />}

      {/* ── FAQ ACCORDION ───────────────────────────────── */}
      {treatment.faqs && treatment.faqs.length > 0 && (
        <section className="mtd-faq">
          <div className="mtd-faq__inner">
            <div className="mtd-faq__header">
              <span className="mtd-faq__eyebrow">Common Questions</span>
              <h2 className={`mtd-faq__title${treatment.faqHeading ? ' mtd-faq__title--long' : ''}`}>
                {treatment.faqHeading || 'Frequently Asked'}
              </h2>
            </div>
            <div className="mtd-faq__list">
              {treatment.faqs.map((faq, i) => (
                <div className="mtd-faq__item" key={i}>
                  <button
                    className="mtd-faq__btn"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                  >
                    <span className="mtd-faq__q">{faq.q}</span>
                    <span className={`mtd-faq__toggle ${openFaq === i ? 'mtd-faq__toggle--open' : ''}`}>
                      {openFaq === i ? '−' : '+'}
                    </span>
                  </button>
                  <div className={`mtd-faq__answer ${openFaq === i ? 'mtd-faq__answer--open' : ''}`}>
                    <p className={`mtd-faq__answer-text${faq.linkUrl && faq.linkLabel ? ' mtd-faq__answer-text--linked' : ''}`}>{faq.a}</p>
                    {faq.linkUrl && faq.linkLabel && (
                      <p className="mtd-faq__related">
                        Related page:{' '}
                        <Link to={faq.linkUrl} tabIndex={openFaq === i ? undefined : -1}>{faq.linkLabel}</Link>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── BEFORE / AFTER ──────────────────────────────── */}
      {reviews.length > 0 && (
        <section className="mtd-ba">
          <div className="mtd-ba__header">
            <span className="mtd-ba__eyebrow">Results</span>
            <h2 className="mtd-ba__title">Before &amp; After</h2>
          </div>
          <div className="mtd-ba__viewer">
            <div
              key={reviewIndex}
              className={`mtd-ba__img td-ba__img-lg--slide-${slideDir}`}
              role="img"
              aria-label={`${treatment.label} before and after result ${reviewIndex + 1}`}
              style={{ backgroundImage: `url(${sanityImg(reviews[reviewIndex], { width: 1000 })})` }}
            />
            {reviews.length > 1 && (
              <div className="mtd-ba__nav">
                <button className="mtd-ba__nav-btn" onClick={prevReview} aria-label="Previous">←</button>
                <span className="mtd-ba__count">{reviewIndex + 1} / {reviews.length}</span>
                <button className="mtd-ba__nav-btn" onClick={nextReview} aria-label="Next">→</button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── CLOSING CALL TO ACTION (long-form) ──────────── */}
      {rich && (
        <ClosingCta
          heading={treatment.ctaHeading}
          body={treatment.ctaBody}
          address={treatment.ctaAddress}
          phone={treatment.ctaPhone}
          label={treatment.ctaLabel}
        />
      )}
    </>
  );
}

export default MainTreatmentDetail;
