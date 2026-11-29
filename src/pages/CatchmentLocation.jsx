import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { SeoMeta, localBusinessSchema } from '../components/SeoMeta';
import { Button } from '../components/Button';
import { MapFacade } from '../components/MapFacade';
import { Testimonials } from '../components/Testimonials';
import { spaConfig } from '../config/spaConfig';
import { catchmentCorridors, catchmentNavLinks } from '../data/catchmentData';

const HYGIENE_FEATURES = [
  {
    icon: '🚿',
    title: 'Private Attached Showers',
    desc: 'Every therapy suite features an attached private hot shower with luxury toiletries for a seamless post-session refresh.',
  },
  {
    icon: '🌿',
    title: '100% Organic Pure Oils',
    desc: 'We exclusively use unadulterated cold-pressed botanicals and custom aromatherapy essential oil blends.',
  },
  {
    icon: '✨',
    title: 'Hospital-Grade Hygiene',
    desc: 'Sterilized linens, sanitized massage tables, and fresh hot/cold towels prepared brand new for every guest.',
  },
  {
    icon: '💆',
    title: 'Certified Master Therapists',
    desc: 'Background-verified, professionally trained therapists dedicated to respectful, personalized wellness.',
  },
];

export const CatchmentLocation = () => {
  const { corridorSlug } = useParams();
  const data = catchmentCorridors[corridorSlug];

  if (!data) {
    return <Navigate to="/" replace />;
  }

  const { business, links } = spaConfig;
  const canonicalUrl = `https://tropicalspa.in/locations/${data.slug}/`;

  const { '@context': _ctx, ...baseBusinessSchema } = localBusinessSchema;
  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...baseBusinessSchema,
        areaServed: data.areaServed.map((area) => ({
          '@type': 'Place',
          name: area,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: data.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div>
      <SeoMeta
        title={data.titleTag}
        description={data.metaDescription}
        canonical={canonicalUrl}
        schema={pageSchema}
      />

      <div className="page-container">
        {/* Page Header */}
        <header className="page-header">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'rgba(158, 184, 117, 0.12)',
              border: '1px solid rgba(158, 184, 117, 0.25)',
              borderRadius: '20px',
              padding: '0.35rem 1rem',
              marginBottom: '1rem',
              color: 'var(--clr-btn-bg)',
              fontSize: '0.85rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}
          >
            ✦ {data.tagline}
          </div>
          <h1 className="page-h1">{data.h1}</h1>
          <p className="page-subtitle">
            {business.addressSingleLine}
          </p>
        </header>

        {/* Main Grid */}
        <div className="geo-main-grid">
          {/* Left Column */}
          <div className="geo-content-block">
            {/* Section 1: Upfront Sole Address Disclosure */}
            <section aria-labelledby="corridor-intro-heading">
              <h2 id="corridor-intro-heading" className="geo-section-title">
                {data.h2Sections[0]}
              </h2>
              <p className="geo-intro-text" style={{ marginTop: '1rem' }}>
                {data.introText}
              </p>
            </section>

            {/* Section 2: Featured Therapies */}
            <section aria-labelledby="corridor-therapies-heading" style={{ marginTop: '2.5rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  marginBottom: '1.2rem',
                }}
              >
                <h2 id="corridor-therapies-heading" className="geo-section-title" style={{ margin: 0 }}>
                  {data.h2Sections[1]}
                </h2>
                <Link
                  to="/pricing/"
                  style={{
                    color: 'var(--clr-btn-bg)',
                    fontSize: '0.92rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  View All 15 Therapies &rarr;
                </Link>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '1.2rem',
                  marginBottom: '2rem',
                }}
              >
                {data.featuredServices.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '16px',
                      padding: '1.4rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          gap: '0.5rem',
                          marginBottom: '0.4rem',
                        }}
                      >
                        <h3 style={{ fontSize: '1.15rem', color: 'var(--clr-white)', margin: 0 }}>
                          {item.title}
                        </h3>
                        <span
                          style={{
                            fontSize: '0.75rem',
                            background: 'rgba(158, 184, 117, 0.15)',
                            color: 'var(--clr-btn-bg)',
                            padding: '0.2rem 0.5rem',
                            borderRadius: '10px',
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {item.durations}
                        </span>
                      </div>
                      <div
                        style={{
                          color: 'var(--clr-olive-light)',
                          fontSize: '0.82rem',
                          fontWeight: 600,
                          marginBottom: '0.5rem',
                        }}
                      >
                        {item.focus}
                      </div>

                      {item.price && (
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: '0.5rem',
                            marginBottom: '0.7rem',
                          }}
                        >
                          <span
                            style={{
                              color: 'var(--clr-white)',
                              fontWeight: 700,
                              fontSize: '1.05rem',
                            }}
                          >
                            ₹{item.price.toLocaleString('en-IN')}
                          </span>
                          {item.voucherEligible ? (
                            <>
                              {item.standardPrice && (
                                <span
                                  style={{
                                    color: 'rgba(255, 255, 255, 0.45)',
                                    textDecoration: 'line-through',
                                    fontSize: '0.85rem',
                                  }}
                                >
                                  ₹{item.standardPrice.toLocaleString('en-IN')}
                                </span>
                              )}
                              <span
                                style={{
                                  fontSize: '0.72rem',
                                  background: 'rgba(158, 184, 117, 0.2)',
                                  color: 'var(--clr-btn-bg)',
                                  padding: '0.15rem 0.5rem',
                                  borderRadius: '8px',
                                  fontWeight: 700,
                                }}
                              >
                                ₹1,000 First-Visit Voucher
                              </span>
                            </>
                          ) : (
                            <span
                              style={{
                                fontSize: '0.75rem',
                                color: 'rgba(255, 255, 255, 0.6)',
                              }}
                            >
                              Standard 60-Min Rate
                            </span>
                          )}
                        </div>
                      )}

                      <p
                        style={{
                          color: 'rgba(255, 255, 255, 0.75)',
                          fontSize: '0.88rem',
                          lineHeight: '1.5',
                          marginBottom: '1.2rem',
                        }}
                      >
                        {item.desc}
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <Link
                        to={item.path}
                        className="btn cta-outline"
                        style={{
                          flex: 1,
                          minHeight: '36px',
                          fontSize: '0.82rem',
                          padding: '0 0.8rem',
                          textAlign: 'center',
                        }}
                      >
                        Details
                      </Link>
                      <Button
                        href={links.whatsappUrl(data.whatsappCta)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn"
                        style={{
                          flex: 1.2,
                          minHeight: '36px',
                          fontSize: '0.82rem',
                          padding: '0 0.8rem',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        💬 Inquire
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3: Drive Times & Route Landmarks */}
            <section aria-labelledby="corridor-route-heading" style={{ marginTop: '2.5rem' }}>
              <h2 id="corridor-route-heading" className="geo-section-title">
                {data.h2Sections[2]}
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                Tropical Spa sits directly on Doddaballapura Main Road, 1st Floor, ACSS Complex (next to Nice Mart, near CRPF Campus) with ample guest parking.
              </p>

              <div className="landmarks-grid">
                {data.driveInfo.map((route, i) => (
                  <div key={i} className="landmark-item">
                    <div className="landmark-name">{route.landmark} &rarr; ACSS Complex</div>
                    <div className="landmark-desc">
                      <strong>Distance:</strong> {route.distance}<br />
                      <strong>Off-Peak:</strong> {route.offPeak} &bull; <strong>Peak:</strong> {route.peak}
                    </div>
                  </div>
                ))}
                <div className="landmark-item">
                  <div className="landmark-name">Nice Mart &amp; ACSS Complex</div>
                  <div className="landmark-desc">
                    1st Floor access directly off Doddaballapura Main Road with ample highway parking and clear signage.
                  </div>
                </div>
              </div>
            </section>

            {/* Section 4: Private Suite & Hygiene Standards */}
            <section
              aria-labelledby="corridor-hygiene-heading"
              style={{
                marginTop: '2.5rem',
                background: 'linear-gradient(145deg, rgba(20, 28, 21, 0.7) 0%, rgba(26, 36, 27, 0.7) 100%)',
                border: '1px solid rgba(158, 184, 117, 0.2)',
                borderRadius: '18px',
                padding: '1.8rem',
              }}
            >
              <h2
                id="corridor-hygiene-heading"
                style={{ fontSize: '1.35rem', color: 'var(--clr-white)', marginBottom: '0.5rem' }}
              >
                {data.h2Sections[3]}
              </h2>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.92rem', marginBottom: '1.4rem' }}>
                Every visit is backed by our 100% money-back satisfaction guarantee, complimentary beverages, and clinical cleanliness.
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '1.2rem',
                }}
              >
                {HYGIENE_FEATURES.map((h, i) => (
                  <div key={i} style={{ display: 'flex', gap: '0.8rem' }}>
                    <span style={{ fontSize: '1.5rem', lineHeight: 1 }}>{h.icon}</span>
                    <div>
                      <h4 style={{ fontSize: '0.95rem', color: 'var(--clr-white)', marginBottom: '0.25rem' }}>
                        {h.title}
                      </h4>
                      <p style={{ fontSize: '0.82rem', color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.45', margin: 0 }}>
                        {h.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 5: Corridor FAQs */}
            <section aria-labelledby="corridor-faq-heading" style={{ marginTop: '2.5rem' }}>
              <h2 id="corridor-faq-heading" className="geo-section-title">
                {data.h2Sections[4]}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.2rem' }}>
                {data.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '14px',
                      padding: '1.25rem 1.4rem',
                    }}
                  >
                    <h3 style={{ fontSize: '1.02rem', color: 'var(--clr-white)', margin: '0 0 0.5rem 0' }}>
                      {faq.question}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.78)', lineHeight: 1.55, margin: 0 }}>
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* High-converting Booking CTAs */}
            <section className="geo-booking-card" aria-labelledby="corridor-voucher-heading" style={{ marginTop: '2.5rem' }}>
              <h3 id="corridor-voucher-heading">Claim Your ₹1,000 First-Visit Gift Voucher</h3>
              <p>
                Save ₹1,000 on qualifying 60- and 90-minute therapies (Swedish ₹1,600, Aroma ₹1,800, Thai/Balinese ₹2,000, Deep Tissue ₹2,100, Four Hand ₹3,300). Connect with our Yelahanka desk to reserve your private suite.
              </p>

              <div className="cta-button-group">
                <Button
                  href={links.telUrl}
                  className="hero-cta-btn"
                  style={{ minWidth: 'auto', padding: '1rem 2rem', fontSize: '1.15rem' }}
                >
                  Call {business.phone}
                </Button>
                <Button
                  href={links.whatsappUrl(data.whatsappCta)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-cta-btn cta-outline"
                  style={{ minWidth: 'auto', padding: '1rem 2rem', fontSize: '1.15rem' }}
                >
                  WhatsApp Us
                </Button>
              </div>
            </section>

            {/* Areas We Serve Cross-Links */}
            <section aria-labelledby="corridor-areas-heading" style={{ marginTop: '2.5rem' }}>
              <h2 id="corridor-areas-heading" className="geo-section-title">
                Areas We Serve
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '1rem' }}>
                <Link
                  to="/locations/yelahanka/"
                  className="btn cta-outline"
                  style={{ minHeight: '36px', fontSize: '0.82rem', padding: '0.4rem 0.9rem' }}
                >
                  Yelahanka Centre
                </Link>
                {catchmentNavLinks.map((navLink) => (
                  <Link
                    key={navLink.to}
                    to={navLink.to}
                    className="btn cta-outline"
                    style={{
                      minHeight: '36px',
                      fontSize: '0.82rem',
                      padding: '0.4rem 0.9rem',
                      opacity: navLink.to.includes(data.slug) ? 0.65 : 1,
                    }}
                  >
                    {navLink.label}
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Maps & Hours */}
          <aside className="geo-map-container" aria-label="Location Details">
            <h3 className="geo-section-title" style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>
              Store Information
            </h3>

            <ul className="footer-info-list" style={{ marginBottom: '2rem' }}>
              <li className="footer-info-item">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" width="20" height="20">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
                </svg>
                <span>
                  <strong>Address:</strong>
                  <br />
                  {business.addressSingleLine}
                </span>
              </li>
              <li className="footer-info-item">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" width="20" height="20">
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                </svg>
                <span>
                  <strong>Hours:</strong>
                  <br />
                  {business.hours}
                </span>
              </li>
              <li className="footer-info-item">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" width="20" height="20">
                  <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C9.61 21 3 14.39 3 6.5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.01l-2.2 2.21z" />
                </svg>
                <span>
                  <strong>Call Directly:</strong>
                  <br />
                  <a href={links.telUrl} style={{ color: 'var(--clr-btn-bg)', textDecoration: 'underline', fontWeight: 600 }}>
                    {business.phone}
                  </a>
                </span>
              </li>
            </ul>

            <div className="geo-map-frame">
              <MapFacade
                title="Google Maps Location for Tropical Spa Yelahanka Centre"
                height="100%"
              />
            </div>
          </aside>
        </div>

        {/* Real Customer Reviews Section */}
        <div style={{ marginTop: '4.5rem' }}>
          <Testimonials
            title={data.testimonialTitle}
            subtitle={data.testimonialSubtitle}
          />
        </div>
      </div>
    </div>
  );
};

export default CatchmentLocation;
