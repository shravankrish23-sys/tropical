import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SeoMeta } from '../components/SeoMeta';
import { Button } from '../components/Button';
import { spaConfig } from '../config/spaConfig';
import backImg from '../assets/back-massage-spa.jpg';

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://tropicalspa.in/services/back-massage/#service",
      "name": "30-Min Express Back, Neck & Shoulder Massage in Yelahanka",
      "serviceType": "Express Back, Neck & Shoulder Massage",
      "description": "30-minute express back, neck, and shoulder massage in Yelahanka inside an acoustically isolated private suite with spine-safe firm pressure, warm cold-pressed organic oil, and an attached hot shower.",
      "url": "https://tropicalspa.in/services/back-massage/",
      "areaServed": [
        { "@type": "Place", "name": "Yelahanka" },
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
        "url": "https://tropicalspa.in",
        "telephone": "+91-95503-66963",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "1st Floor, Building No. 1, ACSS Complex, Doddaballapura Main Rd, next to Nice Mart",
          "addressLocality": "Yelahanka, Bengaluru",
          "addressRegion": "Karnataka",
          "postalCode": "560064",
          "addressCountry": "IN"
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            "opens": "10:00",
            "closes": "21:00"
          }
        ]
      },
      "offers": {
        "@type": "Offer",
        "name": "30-Min Express Back, Neck & Shoulder Massage",
        "price": "1600",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock",
        "url": "https://tropicalspa.in/services/back-massage/",
        "eligibleQuantity": {
          "@type": "QuantitativeValue",
          "value": 30,
          "unitCode": "MIN"
        }
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://tropicalspa.in/services/back-massage/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the exact price for the 30-minute Back, Neck & Shoulder Massage, and does the ₹1,000 welcome voucher apply?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our 30-Min Express Back, Neck & Shoulder Massage is priced at ₹1,600 for 30 full hands-on minutes, including private suite access, warm cold-pressed organic oil, a warm towel wipe, and an attached hot shower. The ₹1,000 first-time welcome voucher applies strictly to qualifying 60- or 90-minute full-body massages—so first-time guests who want to unlock ₹1,000 OFF can upgrade to a 60-minute Swedish (₹1,600 vs. ₹2,600 standard) or 60-minute Deep Tissue Massage (₹2,100 vs. ₹3,100 standard), or pair this 30-minute Back Massage with a qualifying full-body session."
          }
        },
        {
          "@type": "Question",
          "name": "Should I book a 30-minute Back Massage or a 60-minute Deep Tissue Massage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Book the 30-Min Express Back Massage if your stiffness sits strictly in your back, neck, and shoulders and you want fast relief during a workday break or drive home. Choose our 60-Min Full-Body Deep Tissue Massage if you have stubborn multi-week tightness beyond your back and shoulders, or if you want a full-body session that qualifies for the ₹1,000 first-visit welcome voucher."
          }
        },
        {
          "@type": "Question",
          "name": "Can I choose firm pressure for stubborn shoulder knots, and is my spine protected?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Before starting, your therapist confirms your preferred pressure—from light and soothing to firm release on tight shoulder-blade knots and stiff neck muscles. We follow a strict spine-safety protocol, keeping firm pressure solely on the tight muscle tissue beside your spine and never pressing heavily directly onto your backbone, kidneys, or lower ribs."
          }
        },
        {
          "@type": "Question",
          "name": "Is an attached hot shower included after a 30-minute back massage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Every acoustically isolated private suite at Tropical Spa Yelahanka includes an attached private hot shower stocked with fresh towels and luxury toiletries at no extra charge. You can opt for a quick warm towel wipe or take a full hot shower right inside your suite before heading back to work or home."
          }
        },
        {
          "@type": "Question",
          "name": "Can I book a 30-minute back massage without full-body oil, and are male and female therapists available?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes—asking if you can book a 30-minute back massage without full-body oil is one of our most common questions, and the answer is yes. Light warm organic oil is applied strictly to your back, neck, and shoulders while your lower body stays completely covered and oil-free under fresh draping. We employ background-verified, certified male and female therapists, and you can request your preferred therapist gender when booking."
          }
        },
        {
          "@type": "Question",
          "name": "How do I book, and can I pair this with a Foot Reflexology or Head Massage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Message us on WhatsApp or call +91 95503 66963 (open daily 10:00 AM – 9:00 PM) to reserve your private suite; walk-ins are also welcome subject to room availability. Many guests combine the 30-Min Express Back Massage with our 30-Min Foot Reflexology or 30-Min Head Massage for a tailored 60-minute visit."
          }
        }
      ]
    }
  ]
};

export const BackMassage = () => {
  const { links } = spaConfig;
  const [openFaq, setOpenFaq] = useState(0);

  const quickDecision = [
    { label: "Duration", value: "30 Minutes (100% Hands-On)" },
    { label: "Starting Price (INR)", value: "₹1,600 (60-min upgrades from ₹1,600 with ₹1,000 Welcome Voucher)" },
    { label: "Area Covered", value: "Back, Neck & Shoulders Only (No Full-Body Oil)" },
    { label: "Suite Facility", value: "Acoustically Isolated Private Suite + Attached Hot Shower" }
  ];

  const journeySteps = [
    {
      step: "01",
      title: "Quick Two-Minute Pressure Check",
      desc: "You settle into a calm, acoustically isolated private suite for a brief check-in with your therapist. Share where tension sits highest—whether you want desk posture upper back stiffness and neck knots relief or easing for lower back ache from long driving and laptop work—and choose light, medium, or firm pressure."
    },
    {
      step: "02",
      title: "Warm Cold-Pressed Organic Oil Glide",
      desc: "Resting comfortably face-down on a cushioned table under fresh, crisp draping, your therapist applies light warm cold-pressed organic oil strictly across your back, neck, and shoulders. Broad, unhurried strokes warm stiff muscles from the base of your neck down to your waist so deeper work feels smooth right from the start."
    },
    {
      step: "03",
      title: "Shoulder-Blade Knot Release With Spine-Safe Control",
      desc: "Your therapist uses steady thumb, knuckle, and palm pressure to ease tight shoulder-blade knots, stiff neck muscles, and sore bands across your upper, mid, and lower back. For complete safety, our certified therapists never press heavily directly onto your backbone, kidneys, or lower ribs—working safely into the tight muscle tissue beside them instead."
    },
    {
      step: "04",
      title: "Warm Towel Wipe & Optional Private Hot Shower",
      desc: "At the end of your 30 hands-on minutes, a warm towel clears excess oil from your back and shoulders. You are welcome to step straight into your suite's attached private hot shower—stocked with fresh towels and luxury toiletries—so you leave clean, refreshed, and comfortable in your regular clothes."
    }
  ];

  const pricingRows = [
    {
      option: "Express Back, Neck & Shoulder Massage",
      duration: "30 Min",
      area: "Upper, mid & lower back, neck, and shoulders only",
      standard: "₹1,600",
      firstVisit: "Not applicable on standalone 30-min express"
    },
    {
      option: "Upgrade: Full-Body Swedish Massage",
      duration: "60 Min",
      area: "Relaxing full-body warm-oil massage",
      standard: "₹2,600",
      firstVisit: "₹1,600 (₹1,000 Off)"
    },
    {
      option: "Upgrade: Full-Body Deep Tissue Massage",
      duration: "60 Min",
      area: "Firm, custom-paced full-body knot release",
      standard: "₹3,100",
      firstVisit: "₹2,100 (₹1,000 Off)"
    },
    {
      option: "Upgrade: Extended Swedish or Deep Tissue",
      duration: "90 Min",
      area: "Unhurried full-body therapy",
      standard: "₹3,800–₹4,400",
      firstVisit: "₹2,800–₹3,400 (₹1,000 Off)"
    }
  ];

  const idealFor = [
    {
      title: "Manyata Tech Park & IT Professionals",
      desc: "Built for tech teams, remote workers, and founders carrying hunched shoulders, stiff necks, and upper-back knots after hours at a laptop."
    },
    {
      title: "Daily Bellary Road & Doddaballapura Rd Commuters",
      desc: "Ideal when you need fast back pain relief massage near Bellary Road Hebbal after long stretches behind the wheel."
    },
    {
      title: "Guests Short on Time During a Lunch Break or After Work",
      desc: "Delivers real back-and-shoulder relief in 30 hands-on minutes, with an attached hot shower so you never leave feeling oily."
    },
    {
      title: "Guests Wanting Back-Only Oil Without a Full-Body Session",
      desc: "Keeps your lower body completely covered and oil-free—ideal when you want focused upper-body care without a full-body commitment."
    }
  ];

  const comparisonRows = [
    {
      feature: "Total Time Needed",
      express: "30 min hands-on (~45 min total with shower)",
      deepTissue: "60 min hands-on (~75 min total with shower & tea)"
    },
    {
      feature: "Body Areas Covered",
      express: "Back, neck, and shoulders only",
      deepTissue: "Full body (top-to-toe deep bodywork)"
    },
    {
      feature: "Best Fit",
      express: "Quick desk stiffness, driving ache, or shoulder knots",
      deepTissue: "Multi-week stubborn tension across the whole body"
    },
    {
      feature: "Oil Coverage",
      express: "Back, neck, and shoulders only",
      deepTissue: "Full-body minimal warm organic oil"
    },
    {
      feature: "₹1,000 Welcome Voucher",
      express: "Not applicable standalone",
      deepTissue: "Eligible (₹2,100 first visit vs. ₹3,100 standard)"
    }
  ];

  const addOns = [
    {
      title: "60-Minute Deep Tissue Massage",
      desc: "Want full-body firm relief instead? Upgrade for thorough, custom-paced full-body knot release—eligible for ₹1,000 OFF on your first visit (₹2,100 vs. ₹3,100 standard).",
      path: "/services/deep-tissue-massage/"
    },
    {
      title: "30-Minute Head Massage",
      desc: "Dealing with headaches or scalp tightness? Pair your back session to soothe tension headaches, migraine discomfort, digital eye strain, and base-of-skull tightness.",
      path: "/services/head-massage/"
    },
    {
      title: "30-Minute Foot Reflexology & Feet Massage",
      desc: "Tired from standing or commuting all day? Add Foot Reflexology (₹1,000) to revive heavy soles and tired ankles alongside your express back session.",
      path: "/services/feet-massage/"
    }
  ];

  const faqs = [
    {
      q: "What is the exact price for the 30-minute Back, Neck & Shoulder Massage, and does the ₹1,000 welcome voucher apply?",
      a: "Our 30-Min Express Back, Neck & Shoulder Massage is priced at ₹1,600 for 30 full hands-on minutes, including private suite access, warm cold-pressed organic oil, a warm towel wipe, and an attached hot shower. The ₹1,000 first-time welcome voucher applies strictly to qualifying 60- or 90-minute full-body massages—so first-time guests who want to unlock ₹1,000 OFF can upgrade to a 60-minute Swedish (₹1,600 vs. ₹2,600 standard) or 60-minute Deep Tissue Massage (₹2,100 vs. ₹3,100 standard), or pair this 30-minute Back Massage with a qualifying full-body session."
    },
    {
      q: "Should I book a 30-minute Back Massage or a 60-minute Deep Tissue Massage?",
      a: "Book the 30-Min Express Back Massage if your stiffness sits strictly in your back, neck, and shoulders and you want fast relief during a workday break or drive home. Choose our 60-Min Full-Body Deep Tissue Massage if you have stubborn multi-week tightness beyond your back and shoulders, or if you want a full-body session that qualifies for the ₹1,000 first-visit welcome voucher."
    },
    {
      q: "Can I choose firm pressure for stubborn shoulder knots, and is my spine protected?",
      a: "Yes. Before starting, your therapist confirms your preferred pressure—from light and soothing to firm release on tight shoulder-blade knots and stiff neck muscles. We follow a strict spine-safety protocol, keeping firm pressure solely on the tight muscle tissue beside your spine and never pressing heavily directly onto your backbone, kidneys, or lower ribs."
    },
    {
      q: "Is an attached hot shower included after a 30-minute back massage?",
      a: "Yes. Every acoustically isolated private suite at Tropical Spa Yelahanka includes an attached private hot shower stocked with fresh towels and luxury toiletries at no extra charge. You can opt for a quick warm towel wipe or take a full hot shower right inside your suite before heading back to work or home."
    },
    {
      q: "Can I book a 30-minute back massage without full-body oil, and are male and female therapists available?",
      a: "Yes—asking if you can book a 30-minute back massage without full-body oil is one of our most common questions, and the answer is yes. Light warm organic oil is applied strictly to your back, neck, and shoulders while your lower body stays completely covered and oil-free under fresh draping. We employ background-verified, certified male and female therapists, and you can request your preferred therapist gender when booking."
    },
    {
      q: "How do I book, and can I pair this with a Foot Reflexology or Head Massage?",
      a: "Message us on WhatsApp or call +91 95503 66963 (open daily 10:00 AM – 9:00 PM) to reserve your private suite; walk-ins are also welcome subject to room availability. Many guests combine the 30-Min Express Back Massage with our 30-Min Foot Reflexology or 30-Min Head Massage for a tailored 60-minute visit."
    }
  ];

  const whatsappBookingMsg = "Hi Tropical Spa Yelahanka, I'd like to book the 30-Min Express Back, Neck & Shoulder Massage (₹1,600). Preferred time: ";

  return (
    <div>
      <SeoMeta
        title="30-Min Express Back Massage Yelahanka ₹1,600 | Tropical Spa"
        description="30-Min Express Back, Neck & Shoulder Massage in Yelahanka (₹1,600). Fast desk & driving relief on Doddaballapura Rd with private hot shower. Book now!"
        canonical="https://tropicalspa.in/services/back-massage/"
        schema={pageSchema}
      />

      <div className="page-container">

        {/* 1. Hero Banner */}
        <section className="service-hero-banner" aria-labelledby="backmassage-h1">
          <div className="service-banner-content">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(158, 184, 117, 0.12)', border: '1px solid rgba(158, 184, 117, 0.25)', borderRadius: '20px', padding: '0.35rem 1rem', marginBottom: '1.2rem', color: 'var(--clr-btn-bg)', fontSize: '0.82rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              ✦ 30-Min Express Desk &amp; Driving Relief | Yelahanka
            </div>

            <h1 id="backmassage-h1" style={{ lineHeight: '1.2', marginBottom: '1.2rem' }}>
              30-Min Express Back, Neck &amp; Shoulder Massage in Yelahanka
            </h1>

            <p className="service-desc" style={{ marginBottom: '1.2rem' }}>
              Long laptop hours and stop-and-go Bellary Road traffic leave your shoulders tight, your upper back knotted, and your lower back aching—even on days when you cannot spare 60 to 90 minutes for a full spa visit. Our <strong>back neck and shoulder massage in Yelahanka</strong> gives you 30 focused minutes strictly across your back, neck, and shoulders, with zero full-body time commitment.
            </p>

            <p className="service-desc" style={{ marginBottom: '1.8rem' }}>
              Step off Doddaballapura Main Road into a quiet, sound-isolated private suite, release stubborn tension fast, rinse off in your attached hot shower, and head right back to work or home feeling noticeably lighter.
            </p>

            <div className="cta-button-group" style={{ justifyContent: 'flex-start' }}>
              <Button
                href={links.whatsappUrl(whatsappBookingMsg)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ padding: '0.9rem 2.2rem', fontSize: '1.05rem', boxShadow: '0 8px 24px rgba(158, 184, 117, 0.25)' }}
              >
                Book 30-Min Express Back Massage on WhatsApp (₹1,600)
              </Button>
            </div>
          </div>

          <div className="service-image-holder">
            <picture>
              <source type="image/jpeg" srcSet={backImg} />
              <img
                src={backImg}
                alt="30-Min Express Back, Neck & Shoulder Massage in private suite at Tropical Spa Yelahanka"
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

        {/* 2. What to Expect During Your 30-Minute Express Ritual */}
        <section style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2>What to Expect During Your 30-Minute Express Ritual</h2>
            <p>Every minute inside your suite is spent working directly on your upper, mid, and lower back—no rushed setup and no wasted time.</p>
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

        {/* 3. Transparent Pricing and Session Durations */}
        <section aria-labelledby="pricing-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="pricing-heading">Transparent Pricing and Session Durations</h2>
            <p>Whether you are checking a <strong>30 min back massage price in Yelahanka Bangalore</strong> for a quick weekday break or weighing a longer upgrade today, every rate is clear upfront.</p>
          </div>

          <div className="pricing-table-wrap" style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Service Option</th>
                  <th>Duration</th>
                  <th>Coverage Area</th>
                  <th>Standard Rate (INR)</th>
                  <th>First-Visit Price (With ₹1,000 Voucher)</th>
                </tr>
              </thead>
              <tbody>
                {pricingRows.map((row, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: '700', color: i === 0 ? 'var(--clr-btn-bg)' : 'var(--clr-white)' }}>{row.option}</td>
                    <td>{row.duration}</td>
                    <td style={{ color: 'rgba(255, 255, 255, 0.85)' }}>{row.area}</td>
                    <td style={{ fontWeight: '700', color: 'var(--clr-white)' }}>{row.standard}</td>
                    <td style={{ color: i === 0 ? 'rgba(255, 255, 255, 0.65)' : 'var(--clr-btn-bg)', fontWeight: i === 0 ? '400' : '700' }}>{row.firstVisit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p style={{ textAlign: 'center', color: 'rgba(255, 255, 255, 0.78)', fontSize: '0.92rem', maxWidth: '780px', margin: '0 auto 1.5rem', lineHeight: '1.6' }}>
            <strong>Welcome Voucher Rule:</strong> Our flat ₹1,000 first-time welcome voucher applies strictly to qualifying 60- and 90-minute full-body therapies. It does not apply to a standalone 30-minute express back session—however, first-time visitors can upgrade to a 60-minute Deep Tissue or Swedish massage (or pair this 30-minute Back Massage with a qualifying full-body session) to unlock ₹1,000 OFF.
          </p>

          <div className="cta-button-group" style={{ justifyContent: 'center' }}>
            <Button
              href={links.whatsappUrl(whatsappBookingMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Book 30-Min Back Massage on WhatsApp &rarr;
            </Button>
            <Link to="/pricing/" className="btn cta-outline">
              View Full Menu &amp; Pricing
            </Link>
          </div>
        </section>

        {/* 4. Who Is This Express Back Massage Best For? */}
        <section className="service-highlights-section" aria-labelledby="ideal-for-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="ideal-for-heading">Who Is This Express Back Massage Best For?</h2>
            <p>If you have been searching for a <strong>30 min express back massage near me</strong> that genuinely fits a busy Bengaluru weekday, this session is designed for you:</p>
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

        {/* 5. 30-Min Express Back Massage vs. 60-Min Full-Body Deep Tissue */}
        <section aria-labelledby="comparison-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="comparison-heading">30-Min Express Back Massage vs. 60-Min Full-Body Deep Tissue</h2>
            <p>Still comparing a <strong>back massage vs deep tissue full body massage</strong>? Use this quick table to choose the right session length:</p>
          </div>

          <div className="pricing-table-wrap" style={{ overflowX: 'auto', marginBottom: '1rem' }}>
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>30-Min Express Back Massage</th>
                  <th>60-Min Full-Body Deep Tissue Massage</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: '600', color: 'var(--clr-white)' }}>{row.feature}</td>
                    <td style={{ color: 'var(--clr-btn-bg)', fontWeight: '500' }}>{row.express}</td>
                    <td style={{ color: 'rgba(255, 255, 255, 0.85)' }}>{row.deepTissue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 6. Why Choose Tropical Spa Yelahanka */}
        <section style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2>Why Choose Tropical Spa Yelahanka</h2>
            <p>Skip living-room setup friction and home noise—step into an acoustically isolated private suite built for quiet rest.</p>
          </div>

          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.07)', borderRadius: '18px', padding: '2rem', marginBottom: '2.5rem', lineHeight: '1.7', color: 'rgba(255, 255, 255, 0.88)' }}>
            <p style={{ marginBottom: '1rem' }}>
              Every room includes an <strong>attached hot shower with luxury toiletries and fresh towels</strong>, pure cold-pressed organic oils, spine-safe pressure control, <strong>background-verified certified male and female therapists</strong>, and our <strong>100% money-back satisfaction guarantee</strong>.
            </p>
            <p style={{ margin: 0 }}>
              Situated directly on Doddaballapura Main Road (1st Floor, Building No. 1, ACSS Complex, next to Nice Mart) with ample highway parking, we are under 5 minutes from Yelahanka New Town. Guests across North Bengaluru rely on us for a <strong>targeted back massage Kogilu Cross Vidyaranyapura</strong> or a <strong>quick shoulder and upper back massage Sahakarnagar Jakkur</strong>, as well as an easy post-work stop from Hebbal and Manyata Tech Park—open daily from 10:00 AM to 9:00 PM.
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

export default BackMassage;
