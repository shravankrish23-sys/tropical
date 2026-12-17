import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SeoMeta } from '../components/SeoMeta';
import { Button } from '../components/Button';
import { spaConfig } from '../config/spaConfig';
import headSpaImg from '../assets/head-massage-spa.jpg';

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://tropicalspa.in/services/head-massage/#service",
      "name": "Shiroabhyanga Head Massage, Champi & Head Spa in Yelahanka",
      "serviceType": "Head Massage, Champi & Head Spa",
      "description": "30-minute Shiroabhyanga head massage, Indian Champi, and warm hydrothermal steam head spa in Yelahanka. Includes warm cold-pressed coconut, argan, and herbal oils (or oil-free dry option) inside a soundproof private suite with an attached hot shower.",
      "url": "https://tropicalspa.in/services/head-massage/",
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
        "name": "Tropical Spa Yelahanka",
        "url": "https://tropicalspa.in/",
        "telephone": "+919550366963",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "1st Floor, Building No. 1, ACSS Complex, Doddaballapura Main Rd, next to Nice Mart",
          "addressLocality": "Yelahanka, Bengaluru",
          "addressRegion": "Karnataka",
          "postalCode": "560064",
          "addressCountry": "IN"
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "10:00",
          "closes": "21:00"
        },
        "priceRange": "₹900 - ₹1,100"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Head Massage & Head Spa Options",
        "itemListElement": [
          {
            "@type": "Offer",
            "name": "Men's Head Massage (Shiroabhyanga / Champi) — 30 Minutes",
            "description": "Warm organic oil (or dry option), Champi scalp & temple work, warm steam wrap, and private attached hot shower.",
            "price": "900",
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock",
            "url": "https://tropicalspa.in/services/head-massage/"
          },
          {
            "@type": "Offer",
            "name": "Women's Head Massage (Herbal Oiling & Steam) — 30 Minutes",
            "description": "Extra warm herbal/argan oil for longer hair, gentle root-to-tip nourishment, warm steam wrap, and private attached hot shower.",
            "price": "1100",
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock",
            "url": "https://tropicalspa.in/services/head-massage/"
          }
        ]
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://tropicalspa.in/services/head-massage/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the exact price of a 30-minute head massage, and does the ₹1,000 welcome voucher apply?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our 30-minute Head Massage (Shiroabhyanga / Champi) is ₹900 for men and ₹1,100 for women, with warm organic oil, steam wrap, and private hot shower access included. Our ₹1,000 first-time welcome voucher applies only to qualifying 60- or 90-minute full-body therapies—not to standalone 30-minute sessions—so you can pair this Head Massage with any 60- or 90-minute full-body massage on your first visit to unlock the ₹1,000 discount."
          }
        },
        {
          "@type": "Question",
          "name": "Is warm hair steam included, and can I wash off the oil after my head massage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Every session includes a soothing warm hydrothermal steam wrap to help the oils absorb into your scalp and soften dry hair. Afterward, you have private access to an attached hot shower inside your own suite stocked with luxury shampoo, conditioner, and fresh towels—so you can wash off the oil right away or keep it in overnight, with zero extra charge."
          }
        },
        {
          "@type": "Question",
          "name": "Which oils are used for the head massage, and can I request an oil-free session?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We use 100% cold-pressed organic coconut oil, nourishing argan oil, and traditional herbal hair oils, gently warmed before application. Your therapist matches the oil to your scalp and hair preference—whether you want deep nourishment for dryness or a lighter blend. If you have work or plans right afterward, we also offer a completely oil-free dry scalp massage."
          }
        },
        {
          "@type": "Question",
          "name": "Does this head massage help with migraines, tension headaches, and screen eye strain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, many guests from Manyata Tech Park, Hebbal, and Yelahanka book this ritual specifically for digital eye strain, heavy screen fatigue, and stress-related tension headaches. Slow, steady pressure across the temples, forehead, crown, and base of the skull helps release tightness in a calm, quiet room. Always let your therapist know your preferred pressure, and if you are experiencing an acute medical migraine or fever, please consult your doctor before booking."
          }
        },
        {
          "@type": "Question",
          "name": "Are both male and female therapists available, and how private are the rooms?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we have background-verified, certified male and female therapists on staff daily so you can request your preferred therapist when booking. Every Head Massage takes place inside an acoustically isolated, lockable private suite with its own attached hot shower—never on an open salon floor."
          }
        },
        {
          "@type": "Question",
          "name": "How do I book a head massage or pair it with a full-body massage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Simply tap our WhatsApp button or call our Yelahanka front desk at +91 95503 66963 between 10:00 AM and 9:00 PM daily. Let us know whether you want a standalone 30-minute Head Massage or want to add it to a 60- or 90-minute full-body therapy (such as Swedish, Aroma, Thai, Balinese, or Deep Tissue) to claim your ₹1,000 first-time welcome voucher."
          }
        }
      ]
    }
  ]
};

export const HeadMassage = () => {
  const { links } = spaConfig;
  const [openFaq, setOpenFaq] = useState(0);

  const quickDecision = [
    { label: "Duration", value: "30 Minutes (Standalone or Add-On to 60/90-Min Full-Body Therapy)" },
    { label: "Starting Price (INR)", value: "₹900 (Men) | ₹1,100 (Women)" },
    { label: "Oil & Steam Style", value: "Warm Cold-Pressed Coconut, Argan & Herbal Oils + Warm Hydrothermal Steam Wrap (or Oil-Free Option)" },
    { label: "Suite Facility", value: "Soundproof Private Suite with Attached Hot Shower & Luxury Toiletries" }
  ];

  const journeySteps = [
    {
      step: "01",
      title: "Warm Organic Oil Choice (or Oil-Free Option)",
      desc: "Your certified therapist starts with a quick comfort check and warms your choice of 100% cold-pressed organic coconut, argan, or nourishing herbal oil. Heading straight back to a meeting or dinner? Simply ask for a dry scalp massage with zero oil."
    },
    {
      step: "02",
      title: "Traditional Indian Champi Scalp Strokes",
      desc: "Warm oil is poured slowly along your hair parting and massaged in gentle, rhythmic circles across your entire scalp. These slow fingertip strokes ease scalp tightness and nourish dry hair roots without rough tugging or tangling."
    },
    {
      step: "03",
      title: "Temple, Forehead, and Skull-Base Relief",
      desc: "Next, your therapist applies steady, soothing pressure along your temples, brow line, behind the ears, and right at the base of your skull. This targeted tension headache and migraine relief head massage quiets screen-tired eyes and lifts mental heaviness—while staying focused on your head rather than heavy shoulder or back work."
    },
    {
      step: "04",
      title: "Warm Hydrothermal Steam Wrap",
      desc: "For guests looking for a head massage with hair steam in Yelahanka New Town, we wrap your hair in gentle, soothing warmth. The warm hydrothermal steam wrap helps the herbal oils sink deeper into dry strands and flaky scalps, leaving your hair noticeably softer and calmer."
    },
    {
      step: "05",
      title: "Private Attached Hot Shower and Herbal Tea",
      desc: "After your massage, take your time inside your suite's attached hot shower stocked with luxury shampoo, conditioner, and fresh towels. Wash the oil out completely or leave a light nourishing layer in overnight—the choice is yours—before sipping complimentary warm herbal tea in our quiet lounge."
    }
  ];

  const pricingRows = [
    {
      option: "Men's Head Massage (Shiroabhyanga / Champi)",
      duration: "30 Minutes",
      price: "₹900",
      included: "Warm organic oil (or dry option), Champi scalp & temple work, warm steam wrap, private attached hot shower"
    },
    {
      option: "Women's Head Massage (Herbal Oiling & Steam)",
      duration: "30 Minutes",
      price: "₹1,100",
      included: "Extra warm herbal/argan oil for longer hair, gentle root-to-tip nourishment, warm steam wrap, private attached hot shower"
    },
    {
      option: "Full-Body Therapy + Head Massage Combo (e.g., 60-Min Swedish + 30-Min Head)",
      duration: "90 Minutes Total",
      price: "From ₹2,500 (Men) | ₹2,700 (Women) (1st Visit)",
      included: "Pairs any qualifying 60/90-min full-body therapy (with ₹1,000 Welcome Voucher applied) + full 30-min Head Massage"
    }
  ];

  const idealFor = [
    {
      title: "IT Professionals & Remote Workers",
      desc: "A fast, effective digital eye strain scalp massage near Manyata Tech Park and Hebbal to clear screen fatigue after back-to-back calls."
    },
    {
      title: "Migraine & Tension Headache Sufferers",
      desc: "Dim-lit quiet and steady pressure around the temples and base of the skull to calm stress-triggered headaches naturally."
    },
    {
      title: "Women Seeking Deep Hair Nourishment",
      desc: "A dedicated hair growth and dry scalp oil massage for women using warm organic argan, coconut, and herbal oils plus steam—without staining your pillow or cleaning oil off your bathroom tiles at home."
    },
    {
      title: "Busy Weekend Unwinders",
      desc: "Anyone craving an authentic Shiroabhyanga head massage in North Bangalore before dinner, after travel, or as a calming Sunday reset."
    }
  ];

  const comparisonRows = [
    {
      feature: "Primary Focus",
      head: "Scalp, crown, temples, forehead, and base of the skull",
      back: "Upper back, shoulder blades, stiff neck sides, and lower back"
    },
    {
      feature: "Best For",
      head: "Migraines, tension headaches, screen eye strain, dry scalp, mental overload, and poor sleep",
      back: "Stiff shoulders from desk posture, tight shoulder-blade knots, and lower-back driving ache"
    },
    {
      feature: "Oil & Steam Style",
      head: "Warm organic coconut/argan/herbal hair oils + warm steam wrap (or dry option)",
      back: "Warm body massage oil with firm, focused muscle kneading"
    },
    {
      feature: "Post-Session Wash",
      head: "Attached private hot shower with luxury shampoo & toiletries",
      back: "Attached private hot shower with luxury body wash & fresh towels"
    },
    {
      feature: "Choose This If…",
      head: "Your head feels heavy, your eyes are tired, or your scalp needs warm oil and steam",
      back: "Your shoulders or back feel stiff and sore — explore our 30-Min Back Massage"
    }
  ];

  const addOns = [
    {
      title: "30-Minute Back Massage (₹1,600)",
      desc: "Stiff shoulders or lower-back ache? If your tension sits between your shoulder blades or along your spine rather than your scalp, book our focused 30-Minute Back Massage.",
      path: "/services/back-massage/"
    },
    {
      title: "30-Minute Foot Reflexology & Feet Massage (₹1,000)",
      desc: "Want a 60-minute head-to-toe express reset? Pair your Head Massage with Foot Reflexology to soothe tired arches and calves while calming your mind in one effortless visit.",
      path: "/services/feet-massage/"
    },
    {
      title: "Classic Swedish Massage (60 Min)",
      desc: "Ready to unlock your ₹1,000 welcome voucher? Upgrade to a 60- or 90-minute Classic Swedish Massage (starting at ₹1,600 on your first visit) and add this 30-minute Head Massage.",
      path: "/services/swedish-massage/"
    }
  ];

  const faqs = [
    {
      q: "What is the exact price of a 30-minute head massage, and does the ₹1,000 welcome voucher apply?",
      a: "Our 30-minute Head Massage (Shiroabhyanga / Champi) is ₹900 for men and ₹1,100 for women, with warm organic oil, steam wrap, and private hot shower access included. Our ₹1,000 first-time welcome voucher applies only to qualifying 60- or 90-minute full-body therapies—not to standalone 30-minute sessions—so you can pair this Head Massage with any 60- or 90-minute full-body massage on your first visit to unlock the ₹1,000 discount."
    },
    {
      q: "Is warm hair steam included, and can I wash off the oil after my head massage?",
      a: "Yes. Every session includes a soothing warm hydrothermal steam wrap to help the oils absorb into your scalp and soften dry hair. Afterward, you have private access to an attached hot shower inside your own suite stocked with luxury shampoo, conditioner, and fresh towels—so you can wash off the oil right away or keep it in overnight, with zero extra charge."
    },
    {
      q: "Which oils are used for the head massage, and can I request an oil-free session?",
      a: "We use 100% cold-pressed organic coconut oil, nourishing argan oil, and traditional herbal hair oils, gently warmed before application. Your therapist matches the oil to your scalp and hair preference—whether you want deep nourishment for dryness or a lighter blend. If you have work or plans right afterward, we also offer a completely oil-free dry scalp massage."
    },
    {
      q: "Does this head massage help with migraines, tension headaches, and screen eye strain?",
      a: "Yes, many guests from Manyata Tech Park, Hebbal, and Yelahanka book this ritual specifically for digital eye strain, heavy screen fatigue, and stress-related tension headaches. Slow, steady pressure across the temples, forehead, crown, and base of the skull helps release tightness in a calm, quiet room. Always let your therapist know your preferred pressure, and if you are experiencing an acute medical migraine or fever, please consult your doctor before booking."
    },
    {
      q: "Are both male and female therapists available, and how private are the rooms?",
      a: "Yes, we have background-verified, certified male and female therapists on staff daily so you can request your preferred therapist when booking. Every Head Massage takes place inside an acoustically isolated, lockable private suite with its own attached hot shower—never on an open salon floor."
    },
    {
      q: "How do I book a head massage or pair it with a full-body massage?",
      a: "Simply tap our WhatsApp button or call our Yelahanka front desk at +91 95503 66963 between 10:00 AM and 9:00 PM daily. Let us know whether you want a standalone 30-minute Head Massage or want to add it to a 60- or 90-minute full-body therapy (such as Swedish, Aroma, Thai, Balinese, or Deep Tissue) to claim your ₹1,000 first-time welcome voucher."
    }
  ];

  const whatsappBookingMsg = "Hi Tropical Spa Yelahanka! I'd like to book the 30-Min Head Massage (Shiroabhyanga / Champi). Please share available slots today.";

  return (
    <div>
      <SeoMeta
        title="Head Massage in Yelahanka (₹900) – Champi | Tropical Spa"
        description="Relieve migraines & screen fatigue with a Head Massage in Yelahanka from ₹900 on Doddaballapura Rd. Warm oil, steam & private hot shower. Book now!"
        canonical="https://tropicalspa.in/services/head-massage/"
        schema={pageSchema}
      />

      <div className="page-container">

        {/* 1. Hero Banner */}
        <section className="service-hero-banner" aria-labelledby="headmassage-h1">
          <div className="service-banner-content">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(158, 184, 117, 0.12)', border: '1px solid rgba(158, 184, 117, 0.25)', borderRadius: '20px', padding: '0.35rem 1rem', marginBottom: '1.2rem', color: 'var(--clr-btn-bg)', fontSize: '0.82rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              ✦ Indian Champi &amp; Warm Steam Head Spa | Yelahanka
            </div>

            <h1 id="headmassage-h1" style={{ lineHeight: '1.2', marginBottom: '1.2rem' }}>
              Shiroabhyanga Head Massage, Champi &amp; Head Spa in Yelahanka
            </h1>

            <p className="service-desc" style={{ marginBottom: '1.2rem' }}>
              Staring at laptop screens all day or battling North Bengaluru traffic can leave your head throbbing, your eyes heavy, and your scalp feeling tight and dry. Our 30-minute <strong>head massage in Yelahanka</strong> melts away tension headaches, digital eye strain, and built-up stress using warm organic oils, soothing Indian Champi strokes, and a deeply relaxing warm steam wrap.
            </p>

            <p className="service-desc" style={{ marginBottom: '1.8rem' }}>
              Step off Doddaballapura Main Road into a quiet, soundproof private suite where you can truly switch off. Unlike crowded salons or hurried at-home visits, every session at Tropical Spa ends with your own attached hot shower and luxury toiletries—so you walk out refreshed, never sticky.
            </p>

            <div className="cta-button-group" style={{ justifyContent: 'flex-start' }}>
              <Button
                href={links.whatsappUrl(whatsappBookingMsg)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ padding: '0.9rem 2.2rem', fontSize: '1.05rem', boxShadow: '0 8px 24px rgba(158, 184, 117, 0.25)' }}
              >
                Book Your 30-Min Head Massage on WhatsApp (From ₹900)
              </Button>
            </div>
          </div>

          <div className="service-image-holder">
            <picture>
              <source type="image/jpeg" srcSet={headSpaImg} />
              <img
                src={headSpaImg}
                alt="Shiroabhyanga Head Massage, Champi and warm hydrothermal steam head spa at Tropical Spa Yelahanka"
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

        {/* 2. What to Expect During Your 30-Minute Champi and Head Spa Ritual */}
        <section style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2>What to Expect During Your 30-Minute Champi and Head Spa Ritual</h2>
            <p>Whether you want a traditional <strong>champi massage in Yelahanka</strong> or the calm, scalp-first pampering of a <strong>Japanese head spa in Yelahanka Bengaluru</strong>, our therapists pace every step around your comfort:</p>
          </div>

          <div className="voucher-steps" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
            {journeySteps.map((j, i) => (
              <div key={i} className="voucher-step">
                <span className="step-num">{j.step}</span>
                <div className="step-title">{j.title}</div>
                <div className="step-desc" style={{ fontSize: '0.92rem', lineHeight: '1.6' }}>{j.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Transparent Head Massage Pricing and Duration */}
        <section aria-labelledby="pricing-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="pricing-heading">Transparent Head Massage Pricing and Duration</h2>
            <p>Checking the <strong>30 min head massage price in Yelahanka Bangalore</strong> should never require guesswork. Here are our exact upfront rates with zero hidden wash or steam fees:</p>
          </div>

          <div className="pricing-table-wrap" style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Service Option</th>
                  <th>Duration</th>
                  <th>Exact Price (INR)</th>
                  <th>What Is Included</th>
                </tr>
              </thead>
              <tbody>
                {pricingRows.map((row, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: '700', color: i < 2 ? 'var(--clr-btn-bg)' : 'var(--clr-white)' }}>{row.option}</td>
                    <td>{row.duration}</td>
                    <td style={{ fontWeight: '700', color: 'var(--clr-white)' }}>{row.price}</td>
                    <td style={{ color: 'rgba(255, 255, 255, 0.85)' }}>{row.included}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p style={{ textAlign: 'center', color: 'rgba(255, 255, 255, 0.78)', fontSize: '0.92rem', maxWidth: '780px', margin: '0 auto 1.5rem', lineHeight: '1.6' }}>
            <strong>First-Time ₹1,000 Welcome Voucher Note:</strong> Our ₹1,000 first-time welcome voucher applies strictly to qualifying 60- or 90-minute full-body therapies (such as Swedish, Aroma Therapy, Thai, Balinese, or Deep Tissue—bringing a 60-minute Swedish session from ₹2,600 down to ₹1,600). It does not apply to a standalone ₹900 or ₹1,100 Head Massage, but you can pair this 30-minute Head Massage with any qualifying full-body session on your first visit to unlock the full ₹1,000 savings.
          </p>

          <div className="cta-button-group" style={{ justifyContent: 'center' }}>
            <Button
              href={links.whatsappUrl(whatsappBookingMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Book Head Massage on WhatsApp &rarr;
            </Button>
            <Link to="/pricing/" className="btn cta-outline">
              View Full Menu &amp; Pricing
            </Link>
          </div>
        </section>

        {/* 4. Who Is This Head Massage Best For? */}
        <section className="service-highlights-section" aria-labelledby="ideal-for-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="ideal-for-heading">Who Is This Head Massage Best For?</h2>
            <p>Designed for screen fatigue, migraines, dry scalp care, and calm weekend resets:</p>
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

        {/* 5. Head Massage vs. 30-Min Back, Neck and Shoulder Massage */}
        <section aria-labelledby="comparison-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="comparison-heading">Head Massage vs. 30-Min Back, Neck and Shoulder Massage</h2>
            <p>Not sure which 30-minute express therapy fits how you feel today? Use this quick guide to decide:</p>
          </div>

          <div className="pricing-table-wrap" style={{ overflowX: 'auto', marginBottom: '1rem' }}>
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>30-Min Head Massage (Champi &amp; Head Spa)</th>
                  <th>30-Min Back, Neck &amp; Shoulder Massage</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: '600', color: 'var(--clr-white)' }}>{row.feature}</td>
                    <td style={{ color: 'var(--clr-btn-bg)', fontWeight: '500' }}>{row.head}</td>
                    <td style={{ color: 'rgba(255, 255, 255, 0.85)' }}>{row.back}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 6. Why Choose Tropical Spa Yelahanka Over Home Visits or Salons? */}
        <section style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2>Why Choose Tropical Spa Yelahanka Over Home Visits or Salons?</h2>
            <p>Quiet, soundproof private suites with attached hot showers—never open salon chairs or bathroom cleanup.</p>
          </div>

          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.07)', borderRadius: '18px', padding: '2rem', marginBottom: '2.5rem', lineHeight: '1.7', color: 'rgba(255, 255, 255, 0.88)' }}>
            <p style={{ marginBottom: '1rem' }}>
              At-home massage apps stop at 20 minutes, skip warm hair steam, and leave you scrubbing oil off your own bathroom floor while doorbells and street noise interrupt your rest. Walk-in salons rush you through open chairs with blow-dryers humming beside your ear.
            </p>
            <p style={{ margin: 0 }}>
              At Tropical Spa, every guest enjoys an <strong>acoustically isolated private suite, an attached hot shower stocked with luxury toiletries, freshly sterilized linens, and background-verified certified male and female therapists</strong>. Every visit is backed by our <strong>100% money-back satisfaction guarantee</strong> and ample highway parking right outside ACSS Complex (1st Floor, Building No. 1, Doddaballapura Main Rd, next to Nice Mart). Easy drive from Yelahanka New Town, Doddaballapura Main Road, Kogilu Cross, Sahakarnagar, Jakkur, Vidyaranyapura, Hebbal, and Manyata Tech Park—open daily 10:00 AM to 9:00 PM.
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

export default HeadMassage;
