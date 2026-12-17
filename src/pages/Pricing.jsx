import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SeoMeta } from '../components/SeoMeta';
import { Button } from '../components/Button';
import { Testimonials } from '../components/Testimonials';
import { spaConfig } from '../config/spaConfig';

export const Pricing = () => {
  const { business, links } = spaConfig;
  const [activeTab, setActiveTab] = useState('all');

  const pricingData = [
    // 1. Full Body Spa Services (60 min & 90 min)
    {
      name: "Swedish Massage",
      desc: "Calm, unhurried full-body oil therapy using gentle, flowing strokes and cold-pressed organic oils.",
      category: "full_body",
      path: "/services/swedish-massage/",
      options: [
        { duration: "60 Min", badge: "Relaxation", price: "₹2,600", firstVisit: "₹1,600" },
        { duration: "90 Min", badge: "Full Stress Relief", price: "₹3,800", firstVisit: "₹2,800" }
      ]
    },
    {
      name: "Aroma Therapy",
      desc: "Pure essential oils (French Lavender, Eucalyptus, Sweet Orange, Chamomile) blended into warm cold-pressed carrier oil.",
      category: "full_body",
      path: "/services/aromatherapy-massage/",
      options: [
        { duration: "60 Min", badge: "Sensory Calm", price: "₹2,800", firstVisit: "₹1,800" },
        { duration: "90 Min", badge: "Total Renewal", price: "₹4,100", firstVisit: "₹3,100" }
      ]
    },
    {
      name: "Thai Massage",
      desc: "100% oil-free dry stretching massage in provided loose cotton attire on a wide cushioned floor mat.",
      category: "full_body",
      path: "/services/traditional-thai-massage/",
      options: [
        { duration: "60 Min", badge: "Flexibility & Energy", price: "₹3,000", firstVisit: "₹2,000" },
        { duration: "90 Min", badge: "Full Body Mobility", price: "₹4,100", firstVisit: "₹3,100" }
      ]
    },
    {
      name: "Muscle Relaxing Massage",
      desc: "Medium-to-firm full-body recovery massage for gym soreness, DOMS, and everyday stiffness. (₹1,000 welcome voucher not applicable.)",
      category: "full_body",
      path: "/services/muscle-relaxing-massage/",
      options: [
        { duration: "60 Min", badge: "Full-Body Recovery", price: "₹2,300" },
        { duration: "90 Min", badge: "Extended Deep Care", price: "₹3,500" }
      ]
    },
    {
      name: "Balinese Massage",
      desc: "Traditional Indonesian healing combining warm aromatic oils, gentle acupressure, and light stretching.",
      category: "full_body",
      path: "/services/balinese-massage/",
      options: [
        { duration: "60 Min", badge: "Exotic Relaxation", price: "₹3,000", firstVisit: "₹2,000" },
        { duration: "90 Min", badge: "Deep Restoration", price: "₹4,300", firstVisit: "₹3,300" }
      ]
    },
    {
      name: "Deep Tissue Massage",
      desc: "Firm, custom-paced deep tissue therapy targeting stubborn back, neck, shoulder knots, and sports recovery.",
      category: "full_body",
      path: "/services/deep-tissue-massage/",
      options: [
        { duration: "60 Min", badge: "Myofascial Release", price: "₹3,100", firstVisit: "₹2,100" },
        { duration: "90 Min", badge: "Full-Body Deep Work", price: "₹4,400", firstVisit: "₹3,400" }
      ]
    },
    {
      name: "Four Hand Massage",
      desc: "Synchronized dual-therapist luxury massage with two certified therapists moving in mirrored rhythm.",
      category: "full_body",
      path: "/services/four-hand-massage/",
      options: [
        { duration: "60 Min", badge: "Dual Therapist Sync", price: "₹4,300", firstVisit: "₹3,300" },
        { duration: "90 Min", badge: "Ultimate VIP Luxury", price: "₹6,500", firstVisit: "₹5,500" }
      ]
    },

    // 2. Express / Targeted Body Treatments (30 min)
    {
      name: "Back Massage",
      desc: "Focused relief for upper, mid, and lower back muscles strained by desk work or driving.",
      category: "targeted",
      path: "/services/back-massage/",
      options: [
        { duration: "30 Min", badge: "Targeted Relief", price: "₹1,600" }
      ]
    },
    {
      name: "Feet Massage",
      desc: "Traditional 10-zone foot reflexology with warm herbal soak, relieving lower limb and heel fatigue.",
      category: "targeted",
      path: "/services/feet-massage/",
      options: [
        { duration: "30 Min", badge: "Express Reflexology", price: "₹1,000" },
        { duration: "60 Min", badge: "Comprehensive Care", price: "₹1,800" },
        { duration: "90 Min", badge: "Deluxe Lower-Limb", price: "₹2,500" }
      ]
    },
    {
      name: "Body Polish",
      desc: "Gentle botanical resurfacing and deep hydration that leaves your skin luminous and velvety soft.",
      category: "targeted",
      path: "/services/body-polish/",
      options: [
        { duration: "30 Min", badge: "Skin Glow & Hydration", price: "₹2,600" }
      ]
    },
    {
      name: "Body Scrub",
      desc: "Exfoliating de-tan scrub (Coffee, Sea Salt, Raw Sugar, or Balinese Boreh) with warm towel prep & hot shower.",
      category: "targeted",
      path: "/services/body-scrub/",
      options: [
        { duration: "30 Min", badge: "Deep Exfoliation", price: "₹1,600" }
      ]
    },

    // 3. Add-On Services
    {
      name: "HOT STONE THERAPY",
      desc: "Smooth heated volcanic basalt stones delivering radiant thermal warmth into tight muscle layers.",
      category: "addons",
      path: "/services/hot-stone-therapy/",
      options: [
        { duration: "20 Min", badge: "Thermal Add-On", price: "₹1,600" }
      ]
    },
    {
      name: "CUPPING THERAPY",
      desc: "Strictly non-invasive dry static & oiled gliding vacuum suction to lift tight fascia and ease stiffness.",
      category: "addons",
      path: "/services/cupping-therapy/",
      options: [
        { duration: "20 Min", badge: "Dry Cupping Add-On", price: "₹1,300" }
      ]
    },
    {
      name: "HEAD MASSAGE",
      desc: "Shiroabhyanga acupressure scalp massage relieving mental tension, digital eye strain, and headaches.",
      category: "addons",
      path: "/services/head-massage/",
      options: [
        { duration: "30 Min", badge: "Men · Champi & Steam", price: "₹900" }
      ]
    },
    {
      name: "HEAD MASSAGE ( WOMEN )",
      desc: "Tailored scalp, hair root, and temple massage with warm nourishing herbal oils and hydrothermal steam.",
      category: "addons",
      path: "/services/head-massage/",
      options: [
        { duration: "30 Min", badge: "Women · Herbal Oiling & Steam", price: "₹1,100" }
      ]
    },
    {
      name: "ESSENTIAL OIL UPGRADE (AROMATHERAPY OILS)",
      desc: "Upgrade any bodywork session with our top-tier pure organic essential oil blends.",
      category: "addons",
      path: "/services/aromatherapy-massage/",
      options: [
        { duration: "Upgrade", badge: "Pure Botanical Extract" }
      ]
    }
  ];

  const filteredPricing = pricingData.filter(item => {
    if (activeTab === 'all') return true;
    return item.category === activeTab;
  });

  return (
    <div>
      <SeoMeta
        title="Therapy Menu & Transparent Pricing | Tropical Spa Yelahanka Bengaluru"
        description="Explore transparent massage prices & ₹1,000 first-visit welcome voucher offers at Tropical Spa Yelahanka. Swedish from ₹1,600, Aromatherapy from ₹1,800, Thai & Balinese from ₹2,000."
        canonical="https://tropicalspa.in/pricing/"
      />

      <div className="page-container">

        {/* Page Header */}
        <header className="page-header">
          <div className="pricing-badge-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(158, 184, 117, 0.12)', border: '1px solid rgba(158, 184, 117, 0.25)', borderRadius: '20px', padding: '0.35rem 1rem', marginBottom: '1rem', color: 'var(--clr-btn-bg)', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            ✦ Transparent Therapy Menu &amp; Pricing
          </div>
          <h1 className="page-h1">Tropical Spa Menu &amp; Transparent Pricing</h1>
          <p className="page-subtitle" style={{ maxWidth: '750px', margin: '0 auto' }}>
            Every 60- or 90-minute session guarantees 100% hands-on therapy time in an acoustically isolated private suite with an attached hot shower and herbal tea. First-time guests receive a flat ₹1,000 welcome voucher on qualifying full-body therapies.
          </p>
        </header>

        {/* Interactive Filter Tabs */}
        <div className="pricing-tabs" role="tablist" aria-label="Filter therapies by category">
          <button
            role="tab"
            aria-selected={activeTab === 'all'}
            className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Services ({pricingData.length})
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'full_body'}
            className={`tab-btn ${activeTab === 'full_body' ? 'active' : ''}`}
            onClick={() => setActiveTab('full_body')}
          >
            Full Body Massages (60 / 90 Min)
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'targeted'}
            className={`tab-btn ${activeTab === 'targeted' ? 'active' : ''}`}
            onClick={() => setActiveTab('targeted')}
          >
            Targeted Therapies (30 Min)
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'addons'}
            className={`tab-btn ${activeTab === 'addons' ? 'active' : ''}`}
            onClick={() => setActiveTab('addons')}
          >
            Add-On Services
          </button>
        </div>

        {/* Therapy Menu Table Wrap */}
        <div className="pricing-table-wrap" aria-label="Official Spa Therapy Menu" style={{ overflowX: 'auto' }}>
          <table className="pricing-table">
            <thead>
              <tr>
                <th style={{ width: '44%' }}>Therapy Description</th>
                <th style={{ width: '22%' }}>Duration &amp; Focus</th>
                <th style={{ width: '34%' }}>Price (₹)</th>
              </tr>
            </thead>
            <tbody>
              {filteredPricing.map((item, index) => (
                <React.Fragment key={index}>
                  {item.options.map((opt, optIndex) => (
                    <tr key={`${index}-${optIndex}`}>
                      <td>
                        {optIndex === 0 ? (
                          <>
                            <div className="pricing-row-name">
                              <Link
                                to={item.path}
                                style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }}
                                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--clr-btn-bg)'}
                                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--clr-white)'}
                                title={`View detailed treatment info for ${item.name}`}
                              >
                                {item.name} &rarr;
                              </Link>
                            </div>
                            <div className="pricing-row-desc">{item.desc}</div>
                          </>
                        ) : (
                          <div style={{ color: 'rgba(255, 255, 255, 0.4)', fontSize: '0.85rem' }}>
                            └─ {item.name} ({opt.duration})
                          </div>
                        )}
                      </td>
                      <td className="pricing-row-duration">
                        <div style={{ fontWeight: 600, color: 'var(--clr-white)' }}>{opt.duration}</div>
                        {opt.badge && (
                          <div style={{ fontSize: '0.78rem', color: 'var(--clr-olive-light)', marginTop: '0.15rem' }}>
                            {opt.badge}
                          </div>
                        )}
                      </td>
                      <td className="pricing-row-price">
                        {opt.price ? (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.6rem', flexWrap: 'wrap' }}>
                              {opt.firstVisit ? (
                                <>
                                  <span style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--clr-white)' }}>{opt.firstVisit}</span>
                                  <span style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.5)', textDecoration: 'line-through' }}>{opt.price}</span>
                                  <span style={{ fontSize: '0.72rem', color: 'var(--clr-btn-bg)', fontWeight: '700', background: 'rgba(158, 184, 117, 0.14)', padding: '0.15rem 0.5rem', borderRadius: '6px' }}>
                                    1st Visit (₹1,000 Off)
                                  </span>
                                </>
                              ) : (
                                <>
                                  <span style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--clr-white)' }}>{opt.price}</span>
                                  <span style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.6)' }}>Standard Rate</span>
                                </>
                              )}
                            </div>
                            <Button
                              href={links.whatsappUrl(
                                opt.firstVisit
                                  ? `Hello Tropical Spa! I would like to book the ${opt.duration} ${item.name} (${opt.firstVisit} first-visit offer with ₹1,000 voucher).`
                                  : `Hello Tropical Spa! I would like to book the ${opt.duration} ${item.name} (${opt.price}).`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn"
                              style={{ minHeight: '34px', fontSize: '0.8rem', padding: '0 1rem', width: '100%', whiteSpace: 'nowrap' }}
                            >
                              Book on WhatsApp
                            </Button>
                          </div>
                        ) : (
                          <Button
                            href={links.whatsappUrl(`Hello Tropical Spa! I would like to inquire about the package options and tariffs for ${opt.duration} ${item.name}.`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn cta-outline"
                            style={{ minHeight: '34px', fontSize: '0.8rem', padding: '0 1rem', width: '100%', whiteSpace: 'nowrap' }}
                          >
                            💬 Inquire Package
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* Voucher Redemption Promotion */}
        <section className="voucher-promo-section" aria-labelledby="voucher-heading" style={{ marginTop: '3.5rem' }}>
          <div className="voucher-badge">Limited Time Welcome Gift</div>
          <h2 id="voucher-heading" className="voucher-title">How to Claim Your ₹1,000 Gift Voucher</h2>
          <p className="voucher-desc">
            Claim an exclusive welcome benefit of ₹1,000 on qualifying wellness and spa packages. Follow these three simple steps to secure your session.
          </p>
          <p style={{ color: 'rgba(255, 255, 255, 0.72)', fontSize: '0.88rem', fontStyle: 'italic', marginBottom: '2rem' }}>
            *₹1,000 welcome voucher applies to select therapies (Swedish, Aromatherapy, Thai, Balinese, Deep Tissue, and Four Hand Massage). Not applicable on Muscle Relaxing Massage.*
          </p>

          <div className="voucher-steps">
            <div className="voucher-step">
              <span className="step-num">01</span>
              <h3 className="step-title">Connect With Us</h3>
              <p className="step-desc">Click "Claim Voucher" to chat on WhatsApp or call our desk directly at {business.phone}.</p>
            </div>
            <div className="voucher-step">
              <span className="step-num">02</span>
              <h3 className="step-title">Select Therapy</h3>
              <p className="step-desc">Choose any qualifying full body massage, Balinese therapy, or Four Hand package.</p>
            </div>
            <div className="voucher-step">
              <span className="step-num">03</span>
              <h3 className="step-title">Visit Spa</h3>
              <p className="step-desc">Experience luxury healing at ACSS Complex Doddaballapura Rd, Yelahanka with ₹1,000 applied to your package.</p>
            </div>
          </div>

          <div className="cta-button-group">
            <Button
              href={links.whatsappUrl(business.voucherMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta-btn"
              style={{ minWidth: 'auto', padding: '1.2rem 3rem' }}
            >
              Claim ₹1,000 Gift Voucher
            </Button>
          </div>

          <div style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.85rem' }}>
            <Link to="/terms/" style={{ color: 'rgba(255, 255, 255, 0.65)', textDecoration: 'underline' }}>
              *Terms &amp; conditions apply
            </Link>
          </div>
        </section>

        {/* Real Customer Reviews Section */}
        <div style={{ marginTop: '4rem' }}>
          <Testimonials
            title="Guest Experiences on Our Ambiance & Packages"
            subtitle="Verified guests share their thoughts on our certified therapists, hygiene, and package value."
          />
        </div>

      </div>
    </div>
  );
};

export default Pricing;
