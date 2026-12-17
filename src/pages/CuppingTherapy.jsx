import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SeoMeta } from '../components/SeoMeta';
import { Button } from '../components/Button';
import { spaConfig } from '../config/spaConfig';
import cuppingImg from '../assets/cupping-therapy-spa.jpg';

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://tropicalspa.in/services/cupping-therapy/#service",
      "name": "Dry & Gliding Cupping Therapy in Yelahanka",
      "serviceType": "Non-Invasive Dry Cupping Therapy and Myofascial Decompression",
      "description": "Strictly non-invasive dry static and oiled gliding vacuum cupping therapy in Yelahanka, Bengaluru, performed with warm sweet almond or coconut oil inside acoustically isolated private suites with attached hot showers.",
      "url": "https://tropicalspa.in/services/cupping-therapy/",
      "areaServed": [
        { "@type": "Place", "name": "Yelahanka, Bengaluru" },
        { "@type": "Place", "name": "Yelahanka New Town" },
        { "@type": "Place", "name": "Doddaballapura Main Road" },
        { "@type": "Place", "name": "Kogilu Cross" },
        { "@type": "Place", "name": "Sahakarnagar" },
        { "@type": "Place", "name": "Jakkur" },
        { "@type": "Place", "name": "Vidyaranyapura" },
        { "@type": "Place", "name": "Hebbal" },
        { "@type": "Place", "name": "Manyata Tech Park" }
      ],
      "provider": {
        "@type": "DaySpa",
        "name": "Tropical Spa Yelahanka",
        "url": "https://tropicalspa.in/",
        "telephone": "+919550366963",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "1st Floor, Building No. 1, ACSS Complex, Doddaballapura Main Rd, next to Nice Mart",
          "addressLocality": "Yelahanka, Bengaluru",
          "addressRegion": "KA",
          "postalCode": "560064",
          "addressCountry": "IN"
        },
        "openingHours": "Mo-Su 10:00-21:00"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Dry Cupping Therapy Options",
        "itemListElement": [
          {
            "@type": "Offer",
            "name": "20-Minute Dry Cupping Therapy Add-On",
            "description": "Strictly non-invasive static and gliding dry vacuum cupping add-on. Standalone add-on not eligible for the ₹1,000 first-time welcome voucher; pair with a qualifying 60- or 90-minute full-body massage.",
            "price": "1300",
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock",
            "url": "https://tropicalspa.in/services/cupping-therapy/"
          }
        ]
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://tropicalspa.in/services/cupping-therapy/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is this non-invasive dry cupping or wet Hijama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tropical Spa offers strictly non-invasive dry static and oiled gliding vacuum cupping only. There are zero incisions, no blades, and no bloodletting (wet Hijama). Our therapists use gentle negative-pressure suction with warm sweet almond or coconut oil to lift tight muscles comfortably inside a private spa suite."
          }
        },
        {
          "@type": "Question",
          "name": "Does dry cupping hurt, and how long do the circular marks last?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Dry cupping should not cause sharp pain. Most guests feel a firm, warm pulling sensation that eases quickly into relief, and your therapist adjusts suction intensity immediately to match your comfort. Temporary round marks look like light bruises but are not muscle injuries; most fade within 3 to 7 days, while darker marks can occasionally take up to two weeks."
          }
        },
        {
          "@type": "Question",
          "name": "What is the exact price for the 20-minute add-on vs. the 75-minute combo, and does the ₹1,000 welcome voucher apply?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our 20-Minute Dry Cupping Add-On is ₹1,300. The flat ₹1,000 first-time welcome voucher applies to qualifying 60- and 90-minute full-body therapies (such as Swedish ₹1,600 / Deep Tissue ₹2,100 after ₹1,000 off) and does not apply to a standalone 20-minute add-on. Pair your cupping add-on with any qualifying 60- or 90-minute session to unlock ₹1,000 off on your first visit."
          }
        },
        {
          "@type": "Question",
          "name": "Can I shower immediately after cupping, and who should avoid cupping therapy?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Because suction leaves skin temporarily sensitive, aftercare guidance recommends waiting 2 to 4 hours before taking a very hot or ice-cold shower directly over cupped marks, and avoiding saunas or extreme AC drafts. If you wish to freshen up inside your attached suite shower right after your massage, use gentle lukewarm water and pat rather than scrub the area. Avoid cupping (or obtain medical clearance first) if you are pregnant, take blood thinners, have a bleeding disorder, anemia, blood clots or stroke history, a pacemaker, active skin infections, open wounds, eczema or psoriasis flares, varicose veins, fragile skin, or a fever."
          }
        },
        {
          "@type": "Question",
          "name": "Are male and female therapists available, and are the suites completely private?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Tropical Spa employs background-verified, certified male and female therapists. Every session takes place inside an acoustically isolated, climate-controlled private suite with an attached hot shower, luxury toiletries, sterilized linens, and strict modesty draping protocols throughout."
          }
        },
        {
          "@type": "Question",
          "name": "How do I book or pair cupping with Deep Tissue or Swedish Massage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Message us on WhatsApp at +91 95503 66963 or call between 10:00 AM and 9:00 PM. Let our desk know whether you want the 20-minute cupping add-on paired with a 60- or 90-minute Swedish or Deep Tissue Massage (unlocking your ₹1,000 welcome voucher on qualifying first visits) or the 75-minute Ultimate Full-Body Structural Reset, along with your preferred time slot."
          }
        }
      ]
    }
  ]
};

export const CuppingTherapy = () => {
  const { links } = spaConfig;
  const [openFaq, setOpenFaq] = useState(0);

  const quickDecision = [
    { label: "Duration", value: "20 Min Add-On / 75 Min Structural Reset" },
    { label: "Starting Price (INR)", value: "₹1,300 (20-Min Add-On)" },
    { label: "Cupping Style", value: "Strictly Non-Invasive Dry & Gliding Vacuum Cups (Zero Incisions)" },
    { label: "Suite Facility", value: "Soundproof Private Suite + Attached Hot Shower" }
  ];

  const journeySteps = [
    {
      step: "01",
      title: "Quick Safety and Health Screening",
      desc: "You are welcomed with a refreshing drink and a brief, private chat about where you feel tight. Before any cup touches your skin, our therapist screens for health considerations—such as blood-thinning medicines, bleeding disorders, pregnancy, active skin irritation, or fragile skin—to make sure cupping is safe for you."
    },
    {
      step: "02",
      title: "Choosing Static Suction or Oiled Gliding Cups",
      desc: "Inside your acoustically isolated private suite with fresh linens and full modesty draping, your therapist warms cold-pressed sweet almond or pure coconut oil over your back, shoulders, or tight leg muscles. Depending on your comfort, they use static cupping (resting steadily for 5–10 minutes) or gliding cupping (moving smoothly in long strokes)."
    },
    {
      step: "03",
      title: "Controlled Vacuum Lifting and Gentle Release",
      desc: "Rather than pressing downward into sore muscles, negative-pressure suction lifts the skin and tight upper layers gently upward. You will feel a firm, warm pulling sensation that settles quickly—never sharp pain. Your therapist checks in throughout and adjusts the suction level the instant you want it lighter."
    },
    {
      step: "04",
      title: "Warm Towel Cleanse, Aftercare, and Private Refresh",
      desc: "Once the cups are gently removed, the area is wiped with warm towels before you enjoy complimentary herbal tea. Your therapist shares simple aftercare tips—stay hydrated, keep the treated skin warm and covered, and wait 2–4 hours before taking a very hot or cold shower directly over freshly cupped spots."
    }
  ];

  const pricingRows = [
    {
      option: "Dry Cupping Therapy Add-On",
      duration: "20 Minutes",
      included: "Health screening, warm sweet almond or coconut oil, static & gliding dry vacuum cupping on 1–2 tight zones, warm towel finish, herbal tea",
      price: "₹1,300"
    },
    {
      option: "Ultimate Full-Body Structural Reset",
      duration: "75 Minutes (45 Min Deep Tissue or Swedish + 30 Min Cupping)",
      included: "Full-body massage paired with extended gliding and static dry cupping, suite privacy, attached shower access, herbal tea",
      price: "Ask on WhatsApp"
    }
  ];

  const idealFor = [
    {
      title: "Gym-Goers and Runners around Yelahanka New Town & Jakkur",
      desc: "Eases heavy gym soreness and tight calves, hamstrings, or shoulders after strength training and morning runs."
    },
    {
      title: "Desk and IT Professionals from Manyata Tech Park & Hebbal",
      desc: "Releases stiff necks, hunched upper backs, and tight shoulder blades caused by long laptop hours and Outer Ring Road traffic."
    },
    {
      title: "Guests Recovering from Heavy Workouts",
      desc: "Supports post-workout recovery with gentle outward suction when tight muscles feel locked up."
    },
    {
      title: "Anyone Pairing Suction Release with Massage",
      desc: "Ideal if you want to lift tight upper-back bands before or after relaxing flowing strokes without adding heavier elbow pressure."
    }
  ];

  const comparisonRows = [
    {
      feature: "Core Technique",
      cupping: "Outward vacuum suction using stationary or oiled gliding cups",
      deepTissue: "Slow, firm inward pressure using thumbs, knuckles, and forearms"
    },
    {
      feature: "Sensation",
      cupping: "Warm, tight pulling lift; generally gentle and soothing",
      deepTissue: "Firm to intense pressure working deep into knots"
    },
    {
      feature: "Visible Marks",
      cupping: "Temporary circular marks fading in 3–7 days (occasionally up to 2 weeks)",
      deepTissue: "Usually no visible skin marks"
    },
    {
      feature: "Best Paired With",
      cupping: "45- or 60-minute Swedish or Deep Tissue session",
      deepTissue: "20-minute Dry Cupping add-on for stubborn areas"
    }
  ];

  const addOns = [
    {
      title: "Deep Tissue Massage (60 Min)",
      desc: "Prefer firm, hands-on thumb, knuckle, and forearm work to break down long-standing knots? Explore our Deep Tissue Massage in Yelahanka (from ₹2,100 first visit for 60 minutes).",
      path: "/services/deep-tissue-massage/"
    },
    {
      title: "Classic Swedish Massage (60 Min)",
      desc: "Looking for gentle, flowing oil strokes to quiet your mind and ease everyday tension? Pair cupping with our Swedish Massage in Yelahanka (from ₹1,600 first visit for 60 minutes).",
      path: "/services/swedish-massage/"
    },
    {
      title: "30-Minute Back Massage",
      desc: "Short on time between meetings or workouts? Target your upper, mid, and lower back quickly with our 30-Minute Back Massage (₹1,600).",
      path: "/services/back-massage/"
    }
  ];

  const faqs = [
    {
      q: "Is this non-invasive dry cupping or wet Hijama?",
      a: "Tropical Spa offers strictly non-invasive dry static and oiled gliding vacuum cupping only. There are zero incisions, no blades, and no bloodletting (wet Hijama). Our therapists use gentle negative-pressure suction with warm sweet almond or coconut oil to lift tight muscles comfortably inside a private spa suite."
    },
    {
      q: "Does dry cupping hurt, and how long do the circular marks last?",
      a: "Dry cupping should not cause sharp pain. Most guests feel a firm, warm pulling sensation that eases quickly into relief, and your therapist adjusts suction intensity immediately to match your comfort. Temporary round marks look like light bruises but are not muscle injuries; most fade within 3 to 7 days, while darker marks can occasionally take up to two weeks."
    },
    {
      q: "What is the exact price for the 20-minute add-on vs. the 75-minute combo, and does the ₹1,000 welcome voucher apply?",
      a: "Our 20-Minute Dry Cupping Add-On is ₹1,300. The flat ₹1,000 first-time welcome voucher applies to qualifying 60- and 90-minute full-body therapies (such as Swedish ₹1,600 / Deep Tissue ₹2,100 after ₹1,000 off) and does not apply to a standalone 20-minute add-on. Pair your cupping add-on with any qualifying 60- or 90-minute session to unlock ₹1,000 off on your first visit."
    },
    {
      q: "Can I shower immediately after cupping, and who should avoid cupping therapy?",
      a: "Because suction leaves skin temporarily sensitive, aftercare guidance recommends waiting 2 to 4 hours before taking a very hot or ice-cold shower directly over cupped marks, and avoiding saunas or extreme AC drafts. If you wish to freshen up inside your attached suite shower right after your massage, use gentle lukewarm water and pat—do not scrub—the area. Avoid cupping (or get medical clearance first) if you are pregnant, take blood thinners, have a bleeding disorder, anemia, blood clots or stroke history, a pacemaker, active skin infections, open wounds, eczema or psoriasis flares, varicose veins, fragile skin, or a fever."
    },
    {
      q: "Are male and female therapists available, and are the suites completely private?",
      a: "Yes. Tropical Spa employs background-verified, certified male and female therapists. Every session takes place inside an acoustically isolated, climate-controlled private suite with an attached hot shower, luxury toiletries, sterilized linens, and strict modesty draping protocols throughout."
    },
    {
      q: "How do I book or pair cupping with Deep Tissue or Swedish Massage?",
      a: "Simply message us on WhatsApp at +91 95503 66963 or call between 10:00 AM and 9:00 PM. Let our desk know whether you want the 20-minute cupping add-on paired with a 60- or 90-minute Swedish or Deep Tissue Massage (unlocking your ₹1,000 welcome voucher on qualifying first visits) or the 75-minute Ultimate Full-Body Structural Reset, along with your preferred time slot."
    }
  ];

  const whatsappBookingMsg = "Hi Tropical Spa, I would like to book Non-Invasive Dry & Gliding Cupping Therapy (₹1,300 for 20-Min Add-On) in Yelahanka. Please share available slots and ₹1,000 welcome voucher eligibility if pairing with a 60/90-min massage.";

  return (
    <div>
      <SeoMeta
        title="Dry Cupping Therapy in Yelahanka (₹1,300) | Tropical Spa"
        description="Non-invasive dry cupping therapy in Yelahanka from ₹1,300. Ease stiff shoulders & back on Doddaballapura Rd with private hot showers. Book on WhatsApp!"
        canonical="https://tropicalspa.in/services/cupping-therapy/"
        schema={pageSchema}
      />

      <div className="page-container">

        {/* 1. Hero Banner */}
        <section className="service-hero-banner" aria-labelledby="cupping-h1">
          <div className="service-banner-content">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(158, 184, 117, 0.12)', border: '1px solid rgba(158, 184, 117, 0.25)', borderRadius: '20px', padding: '0.35rem 1rem', marginBottom: '1.2rem', color: 'var(--clr-btn-bg)', fontSize: '0.82rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              ✦ Strictly Non-Invasive Dry &amp; Gliding Vacuum Cups | Yelahanka
            </div>

            <h1 id="cupping-h1" style={{ lineHeight: '1.2', marginBottom: '1.2rem' }}>
              Dry &amp; Gliding Cupping Therapy for Muscle Recovery in Yelahanka
            </h1>

            <p className="service-desc" style={{ marginBottom: '1.2rem' }}>
              Stubborn upper-back knots, heavy gym soreness, and tight shoulders that feel stuck can make simple movements tiring—especially when heavy elbow pressure feels too intense. If you have been curious about <strong>dry cupping therapy in Yelahanka</strong> but hesitant because of confusion around wet Hijama or painful bruising, our calm, strictly non-invasive vacuum suction sessions offer a gentle way to lift tight muscles and restore easy movement inside a quiet luxury suite.
            </p>

            <div className="cta-button-group" style={{ justifyContent: 'flex-start' }}>
              <Button
                href={links.whatsappUrl(whatsappBookingMsg)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ padding: '0.9rem 2.2rem', fontSize: '1.05rem', boxShadow: '0 8px 24px rgba(158, 184, 117, 0.25)' }}
              >
                Book Dry Cupping Therapy on WhatsApp (₹1,300)
              </Button>
            </div>
          </div>

          <div className="service-image-holder">
            <picture>
              <source type="image/jpeg" srcSet={cuppingImg} />
              <img
                src={cuppingImg}
                alt="Non-Invasive Dry and Gliding Cupping Therapy in private suite at Tropical Spa Yelahanka"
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

        {/* 2. What to Expect During Your Dry and Gliding Cupping Ritual */}
        <section style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2>What to Expect During Your Dry and Gliding Cupping Ritual</h2>
            <p>Every session follows four unhurried steps designed for complete comfort, privacy, and hygiene on Doddaballapura Main Road:</p>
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

        {/* 3. Transparent Cupping Therapy Pricing and Duration */}
        <section aria-labelledby="pricing-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="pricing-heading">Transparent Cupping Therapy Pricing and Duration</h2>
            <p>No guesswork at checkout. Choose a focused 20-minute vacuum cupping add-on alongside your favourite full-body massage, or inquire about our 75-minute combination built for head-to-toe muscle recovery:</p>
          </div>

          <div className="pricing-table-wrap" style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Service Option</th>
                  <th>Duration</th>
                  <th>What Is Included</th>
                  <th>Exact Price (INR)</th>
                </tr>
              </thead>
              <tbody>
                {pricingRows.map((row, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: '700', color: i === 0 ? 'var(--clr-btn-bg)' : 'var(--clr-white)' }}>{row.option}</td>
                    <td>{row.duration}</td>
                    <td style={{ color: 'rgba(255, 255, 255, 0.85)' }}>{row.included}</td>
                    <td style={{ fontWeight: '700', color: 'var(--clr-white)' }}>{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p style={{ textAlign: 'center', color: 'rgba(255, 255, 255, 0.78)', fontSize: '0.92rem', maxWidth: '780px', margin: '0 auto 1.5rem', lineHeight: '1.6' }}>
            <strong>Important ₹1,000 First-Time Welcome Voucher Rule:</strong> Our flat ₹1,000 first-visit welcome voucher applies strictly to qualifying 60-minute and 90-minute full-body therapies (such as Swedish Massage at ₹1,600 first visit vs. ₹2,600 standard, Aroma Therapy at ₹1,800 vs. ₹2,800, Thai or Balinese Massage at ₹2,000 vs. ₹3,000, or Deep Tissue Massage at ₹2,100 vs. ₹3,100; Muscle Relaxing Massage is excluded). It cannot be applied to a standalone 20-minute cupping add-on. To unlock ₹1,000 off, simply pair your 20-minute cupping add-on with any qualifying 60- or 90-minute full-body massage on your first visit.
          </p>

          <div className="cta-button-group" style={{ justifyContent: 'center' }}>
            <Button
              href={links.whatsappUrl(whatsappBookingMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Book Dry Cupping on WhatsApp &rarr;
            </Button>
            <Link to="/pricing/" className="btn cta-outline">
              View Full Menu &amp; Pricing
            </Link>
          </div>
        </section>

        {/* 4. Who Is Dry and Gliding Cupping Therapy Best For? */}
        <section className="service-highlights-section" aria-labelledby="ideal-for-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="ideal-for-heading">Who Is Dry and Gliding Cupping Therapy Best For?</h2>
            <p>Whether you live nearby or commute across North Bengaluru, guests book our <strong>cupping massage and myofascial decompression in Bengaluru</strong> for practical, everyday recovery:</p>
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

        {/* 5. Dry Cupping Therapy vs. Deep Tissue Massage */}
        <section aria-labelledby="comparison-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="comparison-heading">Dry Cupping Therapy vs. Deep Tissue Massage</h2>
            <p>Not sure which recovery style suits your body today? Compare suction-based lifting against manual pressure release:</p>
          </div>

          <div className="pricing-table-wrap" style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Dry Cupping Therapy (Suction)</th>
                  <th>Deep Tissue Massage (Manual Pressure)</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: '600', color: 'var(--clr-white)' }}>{row.feature}</td>
                    <td style={{ color: 'var(--clr-btn-bg)', fontWeight: '500' }}>{row.cupping}</td>
                    <td style={{ color: 'rgba(255, 255, 255, 0.85)' }}>{row.deepTissue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ background: 'rgba(158, 184, 117, 0.08)', border: '1px solid rgba(158, 184, 117, 0.25)', borderRadius: '14px', padding: '1.4rem 1.6rem', color: 'rgba(255, 255, 255, 0.9)', lineHeight: '1.65' }}>
            <strong>Dry Cupping vs. Wet Hijama (Plain-Language Clarification):</strong> Traditional Hijama includes two separate practices: <strong>wet cupping</strong> (which makes small skin cuts to draw blood) and <strong>dry cupping</strong> (suction only, with zero cuts). Tropical Spa performs <strong>strictly non-invasive dry static and dynamic gliding cupping only</strong>. We never make incisions, never use surgical blades, and perform zero bloodletting—making this a clean, relaxing wellness ritual inside a luxury spa setting.
          </div>
        </section>

        {/* 6. Why Choose Tropical Spa Yelahanka */}
        <section style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2>Why Choose Tropical Spa Yelahanka</h2>
            <p>Skip crowded clinics and hurried home visits—experience clean, private myofascial decompression.</p>
          </div>

          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.07)', borderRadius: '18px', padding: '2rem', marginBottom: '2.5rem', lineHeight: '1.7', color: 'rgba(255, 255, 255, 0.88)' }}>
            <p style={{ margin: 0 }}>
              Every guest receives a <strong>pre-session safety screening, background-verified certified male and female therapists, sweet almond or coconut oil gliding lubrication, acoustically isolated private suites, attached hot showers with luxury toiletries, ample highway parking right off Doddaballapura Main Road next to Nice Mart</strong>, and our <strong>100% money-back satisfaction guarantee</strong>. Guests reach us easily in minutes from Yelahanka New Town, Kogilu Cross, Sahakarnagar, Jakkur, Vidyaranyapura, Hebbal, and Manyata Tech Park.
            </p>
          </div>

          <div className="section-header-center" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--clr-white)' }}>Complementary Add-Ons and Similar Therapies</h3>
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

export default CuppingTherapy;
