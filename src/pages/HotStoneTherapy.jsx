import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SeoMeta } from '../components/SeoMeta';
import { Button } from '../components/Button';
import { spaConfig } from '../config/spaConfig';
import stoneImg from '../assets/hot-stone-spa.jpg';

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://tropicalspa.in/services/hot-stone-therapy/#service",
      "name": "Volcanic Basalt Hot Stone Massage & Thermal Therapy in Yelahanka",
      "serviceType": "Hot Stone Massage",
      "url": "https://tropicalspa.in/services/hot-stone-therapy/",
      "description": "Gentle warmth-based Hot Stone Massage in Yelahanka using continuously temperature-checked volcanic basalt stones, cold-pressed organic oils, acoustically isolated private suites, and attached hot showers.",
      "areaServed": [
        { "@type": "Place", "name": "Yelahanka, Bengaluru" },
        { "@type": "Place", "name": "Yelahanka New Town, Bengaluru" },
        { "@type": "Place", "name": "Doddaballapura Main Road, Bengaluru" },
        { "@type": "Place", "name": "Kogilu Cross, Bengaluru" },
        { "@type": "Place", "name": "Sahakarnagar, Bengaluru" },
        { "@type": "Place", "name": "Jakkur, Bengaluru" },
        { "@type": "Place", "name": "Vidyaranyapura, Bengaluru" },
        { "@type": "Place", "name": "Hebbal, Bengaluru" },
        { "@type": "Place", "name": "Manyata Tech Park, Bengaluru" }
      ],
      "provider": {
        "@type": "DaySpa",
        "name": "Tropical Spa",
        "url": "https://tropicalspa.in",
        "telephone": "+919550366963",
        "openingHours": "Mo-Su 10:00-21:00",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "1st Floor, Building No. 1, ACSS Complex, Doddaballapura Main Rd, next to Nice Mart",
          "addressLocality": "Yelahanka, Bengaluru",
          "addressRegion": "Karnataka",
          "postalCode": "560064",
          "addressCountry": "IN"
        }
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Hot Stone Massage Options",
        "itemListElement": [
          {
            "@type": "Offer",
            "name": "20-Min Thermal Hot Stone Add-On",
            "description": "20-minute heated volcanic basalt stone add-on paired with a qualifying 60- or 90-minute full-body massage. Welcome voucher applies to the qualifying full-body session, not the standalone add-on.",
            "price": "1600",
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock",
            "url": "https://tropicalspa.in/services/hot-stone-therapy/"
          }
        ]
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://tropicalspa.in/services/hot-stone-therapy/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the cost of the 20-minute hot stone add-on vs. the 60-minute flagship session, and does the ₹1,000 voucher apply?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our 20-minute Thermal Hot Stone Add-On is ₹1,600. The ₹1,000 first-time welcome voucher applies strictly to qualifying 60- or 90-minute full-body therapies and cannot be used on a standalone 20-minute add-on. Guests booking the 20-minute add-on can pair it with a qualifying 60- or 90-minute Swedish (₹1,600*), Balinese (₹2,000*), Aroma (₹1,800*), or Deep Tissue (₹2,100*) massage to unlock the ₹1,000 voucher."
          }
        },
        {
          "@type": "Question",
          "name": "Are volcanic hot stones too hot or painful on sensitive skin?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No—they should feel deeply comforting, never burning. We heat smooth basalt stones in a temperature-controlled water bath, place them wrapped over soft cloth when resting on your body, and hand-check the warmth before gliding them with cold-pressed organic oil. Tell your therapist immediately if you have sensitive skin or prefer milder heat, and they will cool the stones to your exact comfort zone."
          }
        },
        {
          "@type": "Question",
          "name": "Who should avoid hot stone massage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For safety, you should skip hot stone therapy if you are pregnant, have diabetes with reduced feeling in your hands or feet, have trouble sensing heat safely, or have active heart conditions. Please also flag sensitive skin, rashes, or sunburn during your quick pre-session check so our team can recommend a gentler, room-temperature oil massage instead."
          }
        },
        {
          "@type": "Question",
          "name": "Should I choose Hot Stone Massage or Deep Tissue Massage for stubborn knots?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pick Hot Stone Massage if you dislike harsh pressure, want minimal next-day soreness, or feel extra stiff from AC or chilly Bengaluru weather—radiant heat softens tight muscles gently. Pick Deep Tissue Massage if you prefer firm, manual thumb and elbow pressure targeting specific tight spots and do not mind mild 24–48 hour tenderness. You can also combine them by adding 20 minutes of hot stones to your session."
          }
        },
        {
          "@type": "Question",
          "name": "Do you have male and female therapists, strict draping privacy, and attached hot showers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We have background-verified, certified male and female therapists and strictly follow international draping standards so only the area being worked on is uncovered. Every treatment takes place in an acoustically isolated private suite with an attached hot shower, luxury toiletries, and fresh sterilized linens."
          }
        },
        {
          "@type": "Question",
          "name": "How do I book a Hot Stone Massage or add 20-min hot stones to a Swedish or Balinese massage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Simply tap the WhatsApp booking button (+91 95503 66963), share your preferred date and time between 10:00 AM and 9:00 PM, and mention whether you want the 20-minute add-on paired with a Swedish, Balinese, Aroma, or Deep Tissue session or a 60-minute Hot Stone Massage. Our Yelahanka desk confirms your suite immediately."
          }
        }
      ]
    }
  ]
};

export const HotStoneTherapy = () => {
  const { links } = spaConfig;
  const [openFaq, setOpenFaq] = useState(0);

  const quickDecision = [
    { label: "Duration", value: "20-Min Add-On / 60-Min Full Session" },
    { label: "Starting Price (INR)", value: "₹1,600 (20-Min Thermal Add-On)" },
    { label: "Heat & Pressure Style", value: "Continuously Checked Warm Basalt • Light-to-Moderate" },
    { label: "Suite Facility", value: "Soundproof Private Suite + Attached Hot Shower" }
  ];

  const journeySteps = [
    {
      step: "01",
      title: "Quick Safety & Heat-Comfort Check",
      desc: "Over a refreshing welcome towel, you point out where you feel stiff and complete a brief safety check. If you have sensitive skin, prefer milder warmth, or have any health conditions affecting how you feel heat, we adjust or suggest a safer alternative right away."
    },
    {
      step: "02",
      title: "Continuous Temperature Monitoring",
      desc: "Smooth volcanic basalt stones are warmed in a temperature-controlled water bath and checked by hand before touching your skin. Your therapist keeps monitoring the warmth throughout the session so it stays deeply soothing—never scorching."
    },
    {
      step: "03",
      title: "Wrapped Warm Stone Placement",
      desc: "Once you settle onto fresh sheets with full international modesty draping, softly wrapped warm stones rest along key lines of your back, palms, and feet. The gentle heat lets tight muscles soften before massage work even begins."
    },
    {
      step: "04",
      title: "Smooth Oiled Glides & Private Refresh",
      desc: "Using warm, cold-pressed organic oil, your therapist glides heated basalt stones in slow, steady strokes across your back, shoulders, neck, arms, and legs—then you unwind in your suite's attached hot shower with complimentary herbal tea."
    }
  ];

  const pricingRows = [
    {
      option: "Thermal Hot Stone Add-On",
      duration: "20 Min",
      bestFor: "Adding focused volcanic warmth to your back, neck, and shoulders alongside another full-body session",
      price: "₹1,600",
      voucherRule: "Standalone add-on does not include ₹1,000 off; pair it with a qualifying 60/90-min full-body massage (like Swedish at ₹1,600* or Balinese at ₹2,000*) to unlock the ₹1,000 voucher."
    },
    {
      option: "Flagship Hot Stone Massage",
      duration: "60 Min",
      bestFor: "Complete head-to-toe warmth for stubborn stiffness, joint aches, chilly evenings, and deep relaxation",
      price: "Ask on WhatsApp",
      voucherRule: "Confirm with our desk on WhatsApp for 60-min session tariff and package availability."
    }
  ];

  const idealFor = [
    {
      title: "Guests Who Find Deep Tissue Too Intense",
      desc: "If firm thumb or elbow pressure makes you tense up or leaves you sore the next day, radiant stone warmth gives you gentle knot release with minimal to no post-massage soreness."
    },
    {
      title: "Manyata Tech Park & Office Professionals",
      desc: "Hours under freezing office AC and long commutes lock up the neck, upper back, and shoulders. Sustained warmth loosens AC-triggered stiffness comfortably."
    },
    {
      title: "Winter & Chilly-Evening Relief",
      desc: "During Bengaluru's cooler months and rainy evenings, warm basalt stones ease joint aches and cold-tightened muscles better than room-temperature oil alone."
    },
    {
      title: "Restless Sleepers & Stressed Minds",
      desc: "Slow, comforting warmth calms a racing mind so you can wind down for deeper, more restful sleep."
    }
  ];

  const comparisonRows = [
    {
      point: "How Knots Release",
      hotStone: "Radiant volcanic warmth softens tight muscles first, followed by smooth oiled stone glides",
      deepTissue: "Slow, targeted pressure using hands, thumbs, knuckles, and forearms with minimal oil"
    },
    {
      point: "Pressure Level",
      hotStone: "Light to moderate—soothing and gentle",
      deepTissue: "Moderate to firm—focused on deeper layers"
    },
    {
      point: "After-Session Feel",
      hotStone: "Warm, calm, and loose with minimal or no soreness",
      deepTissue: "Worked-through and looser; mild 24–48 hour tenderness is possible"
    },
    {
      point: "Best For",
      hotStone: "AC or winter stiffness, joint aches, sensitive pressure tolerance, and deeper sleep",
      deepTissue: "Persistent posture knots, gym soreness, and focused recovery in 2–3 tight spots"
    }
  ];

  const safetyChecklist = [
    {
      title: "Pregnancy",
      desc: "We recommend avoiding heated stone therapy during pregnancy for your safety."
    },
    {
      title: "Diabetes With Reduced Feeling",
      desc: "If you have diabetes with reduced feeling in your hands or feet, heat may feel milder than it really is."
    },
    {
      title: "Trouble Sensing Heat Safely",
      desc: "Any nerve sensitivity or condition that affects your ability to feel temperature clearly requires skipping hot stones."
    },
    {
      title: "Active Heart Conditions",
      desc: "Guests managing active heart or serious blood-pressure concerns should check with their doctor first and inform our front desk."
    },
    {
      title: "Sensitive or Irritated Skin",
      desc: "Flag delicate skin, rashes, sunburn, or open cuts upfront so we keep temperatures gentle or avoid sensitive spots."
    }
  ];

  const addOns = [
    {
      title: "Deep Tissue Massage (60 Min)",
      desc: "Want firm, manual pressure on stubborn knots? Switch from heated stones to targeted thumb and forearm release (60 min ₹2,100 first visit; std ₹3,100).",
      path: "/services/deep-tissue-massage/"
    },
    {
      title: "Classic Swedish Massage (60 Min)",
      desc: "Prefer gentle oil relaxation? Choose Swedish Massage (60 min ₹1,600 first visit; std ₹2,600) and add 20 minutes of warm basalt stones to unlock our ₹1,000 welcome voucher.",
      path: "/services/swedish-massage/"
    },
    {
      title: "Balinese Massage (60 Min)",
      desc: "Looking for warm oil flow + light stretching? Try Balinese Massage (60 min ₹2,000 first visit; std ₹3,000) and layer on our 20-minute thermal stone upgrade.",
      path: "/services/balinese-massage/"
    }
  ];

  const faqs = [
    {
      q: "What is the cost of the 20-minute hot stone add-on vs. the 60-minute flagship session, and does the ₹1,000 voucher apply?",
      a: "Our 20-minute Thermal Hot Stone Add-On is ₹1,600. The ₹1,000 first-time welcome voucher applies strictly to qualifying 60- or 90-minute full-body therapies and cannot be claimed on a standalone 20-minute add-on. Guests booking the 20-minute add-on can pair it with a qualifying 60- or 90-minute Swedish (₹1,600*), Balinese (₹2,000*), Aroma (₹1,800*), or Deep Tissue (₹2,100*) massage to unlock the ₹1,000 voucher."
    },
    {
      q: "Are volcanic hot stones too hot or painful on sensitive skin?",
      a: "No—they should feel deeply comforting, never burning. We heat smooth basalt stones in a temperature-controlled water bath, place them wrapped over soft cloth when resting on your body, and hand-check the warmth before gliding them with cold-pressed organic oil. Tell your therapist immediately if you have sensitive skin or prefer milder heat, and they will cool the stones to your exact comfort zone."
    },
    {
      q: "Who should avoid hot stone massage?",
      a: "For safety, you should skip hot stone therapy if you are pregnant, have diabetes with reduced feeling in your hands or feet, have trouble sensing heat safely, or have active heart conditions. Please also flag sensitive skin, rashes, or sunburn during your quick pre-session check so our team can recommend a gentler, room-temperature oil massage instead."
    },
    {
      q: "Should I choose Hot Stone Massage or Deep Tissue Massage for stubborn knots?",
      a: "Pick Hot Stone Massage if you dislike harsh pressure, want minimal next-day soreness, or feel extra stiff from AC or chilly Bengaluru weather—radiant heat softens tight muscles gently. Pick Deep Tissue Massage if you prefer firm, manual thumb and elbow pressure targeting specific tight spots and do not mind mild 24–48 hour tenderness. You can also combine them by adding 20 minutes of hot stones to your session."
    },
    {
      q: "Do you have male and female therapists, strict draping privacy, and attached hot showers?",
      a: "Yes. We have background-verified, certified male and female therapists and strictly follow international draping standards so only the area being worked on is uncovered. Every treatment takes place in an acoustically isolated private suite with an attached hot shower, luxury toiletries, and fresh sterilized linens."
    },
    {
      q: "How do I book a Hot Stone Massage or add 20-min hot stones to a Swedish or Balinese massage?",
      a: "Simply tap the WhatsApp booking button (+91 95503 66963), share your preferred date and time between 10:00 AM and 9:00 PM, and mention whether you want the 20-minute add-on paired with a Swedish, Balinese, Aroma, or Deep Tissue session or a 60-minute Hot Stone Massage. Our Yelahanka desk confirms your suite immediately."
    }
  ];

  const whatsappBookingMsg = "Hello Tropical Spa Yelahanka! I would like to book a Hot Stone Massage (20-Min Thermal Add-On at ₹1,600 or 60-Min Full Session). Please share today's available slots.";

  return (
    <div>
      <SeoMeta
        title="Hot Stone Massage in Yelahanka from ₹1,600 | Tropical Spa"
        description="Melt tight knots & AC stiffness with warm basalt Hot Stone Massage in Yelahanka. From ₹1,600. Doddaballapura Rd, private hot shower. Book on WhatsApp!"
        canonical="https://tropicalspa.in/services/hot-stone-therapy/"
        schema={pageSchema}
      />

      <div className="page-container">

        {/* 1. Hero Banner */}
        <section className="service-hero-banner" aria-labelledby="hotstone-h1">
          <div className="service-banner-content">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(158, 184, 117, 0.12)', border: '1px solid rgba(158, 184, 117, 0.25)', borderRadius: '20px', padding: '0.35rem 1rem', marginBottom: '1.2rem', color: 'var(--clr-btn-bg)', fontSize: '0.82rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              ✦ Heated Volcanic Basalt Therapy | Yelahanka
            </div>

            <h1 id="hotstone-h1" style={{ lineHeight: '1.2', marginBottom: '1.2rem' }}>
              Volcanic Basalt Hot Stone Massage &amp; Thermal Therapy in Yelahanka
            </h1>

            <p className="service-desc" style={{ marginBottom: '1.2rem' }}>
              Want to melt tight, stubborn muscle knots and office AC stiffness without enduring painful, deep-elbow pressure? Our <strong>hot stone massage in Yelahanka</strong> uses smooth, heated volcanic basalt stones and warm cold-pressed organic oils to soften tense muscles gently and help your whole body switch off.
            </p>

            <p className="service-desc" style={{ marginBottom: '1.8rem' }}>
              Your session takes place in an acoustically isolated private suite on Doddaballapura Main Road, with continuous stone-temperature monitoring, an attached hot shower, and complimentary herbal tea.
            </p>

            <div className="cta-button-group" style={{ justifyContent: 'flex-start' }}>
              <Button
                href={links.whatsappUrl(whatsappBookingMsg)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ padding: '0.9rem 2.2rem', fontSize: '1.05rem', boxShadow: '0 8px 24px rgba(158, 184, 117, 0.25)' }}
              >
                Book Hot Stone Massage on WhatsApp (From ₹1,600)
              </Button>
            </div>
          </div>

          <div className="service-image-holder">
            <picture>
              <source type="image/jpeg" srcSet={stoneImg} />
              <img
                src={stoneImg}
                alt="Volcanic Basalt Hot Stone Massage in private suite at Tropical Spa Yelahanka"
                loading="lazy"
                decoding="async"
                width="480"
                height="400"
              />
            </picture>
          </div>
        </section>

        {/* Above-the-Fold Quick-Decision Bar */}
        <section aria-label="Quick decision summary" style={{ marginBottom: '4.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.2rem' }}>
            {quickDecision.map((item, i) => (
              <div
                key={i}
                style={{
                  background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.04) 0%, rgba(20, 28, 21, 0.75) 100%)',
                  border: '1px solid rgba(158, 184, 117, 0.22)',
                  borderRadius: '14px',
                  padding: '1.4rem 1.3rem'
                }}
              >
                <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--clr-btn-bg)', fontWeight: '700', marginBottom: '0.45rem' }}>
                  {item.label}
                </div>
                <div style={{ fontSize: '0.95rem', color: 'var(--clr-white)', lineHeight: '1.5', fontWeight: '500' }}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. What to Expect: Step-by-Step Thermal Ritual */}
        <section style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2>What to Expect: Step-by-Step Thermal Ritual</h2>
            <p>Here is how our <strong>volcanic basalt hot stone therapy in North Bengaluru</strong> unfolds inside your private suite:</p>
          </div>

          <div className="voucher-steps" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {journeySteps.map((j, i) => (
              <div key={i} className="voucher-step">
                <span className="step-num">{j.step}</span>
                <div className="step-title">{j.title}</div>
                <div className="step-desc" style={{ fontSize: '0.92rem', lineHeight: '1.6' }}>{j.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Transparent Pricing & Duration Table */}
        <section aria-labelledby="pricing-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="pricing-heading">Transparent Pricing &amp; Duration Table</h2>
            <p>No guesswork or &ldquo;call for price&rdquo; runaround. Choose a quick thermal add-on alongside your preferred full-body massage, or inquire about our 60-minute session:</p>
          </div>

          <div className="pricing-table-wrap" style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Treatment Option</th>
                  <th>Duration</th>
                  <th>Best For</th>
                  <th>Exact Price (INR)</th>
                  <th>Welcome Voucher Rule</th>
                </tr>
              </thead>
              <tbody>
                {pricingRows.map((row, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: '700', color: i === 0 ? 'var(--clr-btn-bg)' : 'var(--clr-white)' }}>{row.option}</td>
                    <td>{row.duration}</td>
                    <td style={{ color: 'rgba(255, 255, 255, 0.85)' }}>{row.bestFor}</td>
                    <td style={{ fontWeight: '700', color: 'var(--clr-white)' }}>{row.price}</td>
                    <td style={{ color: 'rgba(255, 255, 255, 0.78)', fontSize: '0.9rem' }}>{row.voucherRule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p style={{ textAlign: 'center', color: 'rgba(255, 255, 255, 0.78)', fontSize: '0.92rem', maxWidth: '780px', margin: '0 auto 1.5rem', lineHeight: '1.6' }}>
            All sessions include pre-session safety screening, heated volcanic basalt stones, cold-pressed organic oils, attached hot shower access, and complimentary herbal tea. First-visit ₹1,000 welcome voucher applies strictly to qualifying 60/90-minute full-body therapies.
          </p>

          <div className="cta-button-group" style={{ justifyContent: 'center' }}>
            <Button
              href={links.whatsappUrl(whatsappBookingMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Book Hot Stone Massage on WhatsApp &rarr;
            </Button>
            <Link to="/pricing/" className="btn cta-outline">
              View Full Menu &amp; Pricing
            </Link>
          </div>
        </section>

        {/* 4. Who Is This Best For? */}
        <section className="service-highlights-section" aria-labelledby="ideal-for-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="ideal-for-heading">Who Is This Best For?</h2>
            <p>This <strong>warm stone spa treatment near Hebbal and Sahakarnagar</strong> is built for real Bengaluru routines and weather:</p>
          </div>

          <div className="highlights-grid">
            {idealFor.map((item, i) => (
              <div key={i} className="highlight-card">
                <h3 className="highlight-title">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {item.title}
                </h3>
                <p className="highlight-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Hot Stone Massage vs. Deep Tissue Massage */}
        <section aria-labelledby="comparison-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="comparison-heading">Hot Stone Massage vs. Deep Tissue Massage: Which Should You Pick?</h2>
            <p>Still unsure? Book a qualifying 60-minute full-body session and add the 20-minute thermal hot stone upgrade so warmth prepares your tightest zones first.</p>
          </div>

          <div className="pricing-table-wrap" style={{ overflowX: 'auto', marginBottom: '1rem' }}>
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Comparison Point</th>
                  <th>Hot Stone Massage (Heated Basalt Stones)</th>
                  <th>Deep Tissue Massage (Manual Firm Pressure)</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: '600', color: 'var(--clr-white)' }}>{row.point}</td>
                    <td style={{ color: 'var(--clr-btn-bg)', fontWeight: '500' }}>{row.hotStone}</td>
                    <td style={{ color: 'rgba(255, 255, 255, 0.85)' }}>{row.deepTissue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Clear Pre-Session Safety Checklist */}
        <section className="service-highlights-section" aria-labelledby="safety-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="safety-heading">Clear Pre-Session Safety Checklist</h2>
            <p>Your comfort and safety come before every session. Please skip hot stone therapy (or tell our team before booking so we can suggest a safe alternative) if any of these apply:</p>
          </div>

          <div className="highlights-grid">
            {safetyChecklist.map((item, i) => (
              <div key={i} className="highlight-card">
                <h3 className="highlight-title">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {item.title}
                </h3>
                <p className="highlight-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Why Choose Tropical Spa Yelahanka */}
        <section style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2>Why Choose Tropical Spa Yelahanka</h2>
            <p>Located right on Doddaballapura Main Road next to Nice Mart—with ample highway parking.</p>
          </div>

          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.07)', borderRadius: '18px', padding: '2rem', marginBottom: '2.5rem', lineHeight: '1.7', color: 'rgba(255, 255, 255, 0.88)' }}>
            <p style={{ marginBottom: '1rem' }}>
              Our sanctuary is an easy drive from <strong>Yelahanka New Town, Kogilu Cross, Sahakarnagar, Jakkur, Vidyaranyapura, Hebbal, and Manyata Tech Park</strong>.
            </p>
            <p style={{ margin: 0 }}>
              Every guest enjoys <strong>acoustically isolated private suites, attached hot showers with luxury toiletries, international draping privacy, sanitized volcanic basalt stones, background-verified certified male and female therapists</strong>, and our <strong>100% money-back satisfaction guarantee</strong>.
            </p>
          </div>

          <div className="section-header-center" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--clr-white)' }}>Complementary Add-Ons &amp; Similar Therapies</h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {addOns.map((addon, i) => (
              <Link
                key={i}
                to={addon.path}
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  padding: '1.6rem',
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <h4 style={{ color: 'var(--clr-btn-bg)', fontSize: '1.1rem', marginBottom: '0.6rem' }}>{addon.title}</h4>
                  <p style={{ color: 'rgba(255, 255, 255, 0.82)', fontSize: '0.92rem', lineHeight: '1.6', marginBottom: '1rem' }}>{addon.desc}</p>
                </div>
                <span style={{ color: 'var(--clr-white)', fontSize: '0.88rem', fontWeight: '600' }}>Explore Therapy &rarr;</span>
              </Link>
            ))}
          </div>
        </section>

        {/* 7. Six Buyer-Objection FAQs */}
        <section className="faq-accordion-section" aria-labelledby="faq-heading" style={{ marginBottom: '2rem' }}>
          <h2 id="faq-heading" className="faq-title-center">Frequently Asked Questions</h2>

          <div className="faq-list-wrap">
            {faqs.map((faq, i) => (
              <div key={i} className={openFaq === i ? "faq-item-card open" : "faq-item-card"}>
                <button
                  type="button"
                  className="faq-question-btn"
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                >
                  <span>{faq.q}</span>
                  <svg className="faq-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>
                <div className="faq-answer">
                  <p style={{ lineHeight: '1.6', fontSize: '0.95rem' }}>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default HotStoneTherapy;
