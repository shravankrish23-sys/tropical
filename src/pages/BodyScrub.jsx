import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SeoMeta } from '../components/SeoMeta';
import { Button } from '../components/Button';
import { spaConfig } from '../config/spaConfig';
import scrubImg from '../assets/body-scrub-spa.jpg';

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://tropicalspa.in/services/body-scrub/#service",
      "name": "Exfoliating De-Tan Body Scrub & Steam (30 Min) in Yelahanka",
      "serviceType": "Exfoliating De-Tan Body Scrub & Steam",
      "description": "30-minute exfoliating de-tan body scrub in Yelahanka featuring warm steam-infused towel prep, choice of 4 natural scrubs (Coffee, Sea Salt, Raw Sugar, or Balinese Boreh warming spice), private soundproof suite, attached hot shower, and herbal tea.",
      "url": "https://tropicalspa.in/services/body-scrub/",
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
        "name": "30-Minute Exfoliating De-Tan Body Scrub",
        "price": "1600",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock",
        "url": "https://tropicalspa.in/services/body-scrub/",
        "eligibleQuantity": {
          "@type": "QuantitativeValue",
          "value": 30,
          "unitCode": "MIN"
        }
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://tropicalspa.in/services/body-scrub/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much is the body scrub in Yelahanka, and does the ₹1,000 welcome voucher apply?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our 30-minute Exfoliating De-Tan Body Scrub is ₹1,600 flat, including warm steam-infused towel prep, your choice of natural scrub, an attached hot shower, and herbal tea. The ₹1,000 first-time welcome voucher applies only to qualifying 60-minute and 90-minute full-body massages—not the standalone ₹1,600 scrub—so pair your scrub with a Swedish or Balinese massage to unlock the ₹1,000 discount."
          }
        },
        {
          "@type": "Question",
          "name": "Body scrub vs. body polish: which one should I book?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Book a Body Scrub if you want deeper exfoliation for sun tan, rough elbows and knees, clogged pores, or ingrown hairs. Choose a Body Polish if your skin feels dry, tight, or sensitive and you prefer a finer, oil-rich treatment focused on soft hydration. You can view our gentler option on the Body Polish page at /services/body-polish/."
          }
        },
        {
          "@type": "Question",
          "name": "Which of the 4 natural scrub mediums should I choose?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pick Coffee for oily skin and stubborn sun tan, Sea Salt for rough elbows, knees, and heels, Raw Sugar for normal or slightly dry skin (since sugar melts gently in warm water), or Balinese Boreh warming spice paste if you also want soothing heat for tired, stiff muscles. Your therapist will confirm the best match during your quick check-in before starting."
          }
        },
        {
          "@type": "Question",
          "name": "Is there a private hot shower and steam, and is the scrub safe for my face or active breakouts?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes—every private suite includes warm steam-infused towel prep and an attached hot shower with fresh towels and luxury toiletries, so no scrub residue stays on your clothes. This treatment is strictly for the body: we skip your face, sensitive areas, sunburnt patches, and any active or raw acne breakouts to avoid irritation."
          }
        },
        {
          "@type": "Question",
          "name": "Are male and female therapists available, and how private is the session?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we have background-verified, certified male and female therapists on duty daily from 10:00 AM to 9:00 PM. Your entire ritual happens inside an acoustically isolated private suite with disposable spa wear, fresh sterilized linens, and strict draping standards so only the area being worked on is uncovered."
          }
        },
        {
          "@type": "Question",
          "name": "Should I book the 30-minute scrub alone or pair it with a full-body massage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Book the 30-minute scrub alone for a fast tan-removal and skin-smoothing reset. If you want total relaxation, book our 75-minute Scrub + Full-Body Massage Fusion—exfoliating first clears dead skin so warm massage oils absorb better afterward, and adding a qualifying 60/90-minute massage also unlocks your ₹1,000 welcome voucher. Call or WhatsApp +91 95503 66963 to check live slots."
          }
        }
      ]
    }
  ]
};

export const BodyScrub = () => {
  const { links } = spaConfig;
  const [openFaq, setOpenFaq] = useState(0);

  const quickDecision = [
    { label: "Duration", value: "30 Min (or 75-Min Scrub + Massage Fusion)" },
    { label: "Starting Price (INR)", value: "₹1,600 (₹1,000 welcome voucher applies only on qualifying 60/90-min full-body massages)" },
    { label: "Scrub Mediums", value: "4 Natural Choices: Coffee, Sea Salt, Raw Sugar & Balinese Boreh" },
    { label: "Suite Facility", value: "Soundproof private suite with warm steam-infused towel prep & attached hot shower" }
  ];

  const journeySteps = [
    {
      step: "01",
      title: "Quick Skin Check & Scrub Selection",
      desc: "Settle into our lounge with a cool towel and drink. Your certified therapist asks about your skin type, sensitive spots, and goals, then helps you pick one of our four natural scrub mediums."
    },
    {
      step: "02",
      title: "Private Suite & Warm Steam-Infused Towel Prep",
      desc: "You change in total privacy inside your acoustically isolated suite with disposable spa wear and fresh, sterilized linens. Strict draping keeps you comfortably covered while warm, steam-infused towels soften your skin and open up pores."
    },
    {
      step: "03",
      title: "Full-Body Exfoliation (Choice of 4 Natural Mediums)",
      desc: "Using steady, circular strokes, your therapist works across your back, shoulders, arms, legs, and feet—giving extra attention to rough elbows, knees, and heels. We always avoid your face, delicate areas, and any active breakouts or irritated patches."
    },
    {
      step: "04",
      title: "Attached Hot Shower & Herbal Tea",
      desc: "Rinse every last grain cleanly inside your suite's private attached hot shower stocked with luxury toiletries and fresh towels. A light hydrating lotion seals in comfort before you relax with warm organic chamomile or ginger tea."
    }
  ];

  const scrubMediums = [
    {
      medium: "Coffee Grounds",
      feel: "Medium-coarse, steady buffing (does not melt mid-scrub)",
      suitedFor: "Oily or dull skin, stubborn sun tan, and clogged pores"
    },
    {
      medium: "Sea Salt",
      feel: "Coarse, mineral-rich granules",
      suitedFor: "Thick, rough elbows, knees, heels, and deep cleansing"
    },
    {
      medium: "Raw Sugar",
      feel: "Rounder grains that dissolve easily in warm water",
      suitedFor: "Normal or slightly dry skin wanting a gentler exfoliation"
    },
    {
      medium: "Balinese Boreh Warming Spice",
      feel: "Traditional ground rice, ginger, cloves, cinnamon & nutmeg paste",
      suitedFor: "Tired shoulders, chilled joints, and sluggish circulation after travel or rain"
    }
  ];

  const packages = [
    {
      duration: "30 Min",
      title: "Exfoliating De-Tan Body Scrub",
      label: "Standalone Suite Session",
      price: "₹1,600",
      badgeText: "Standard Rate",
      desc: "Consultation, warm steam-infused towel prep, choice of 4 natural scrubs, private hot shower, light lotion & herbal tea.",
      popular: true,
      whatsappMsg: "Hello Tropical Spa! I would like to book the 30-Min Exfoliating De-Tan Body Scrub (₹1,600) in Yelahanka. Please share available slots."
    },
    {
      duration: "75 Min",
      title: "Deluxe Scrub + Full-Body Massage Fusion",
      label: "Recommended Pairing",
      price: "Ask on WhatsApp",
      badgeText: "Bundle & Save ₹1,000*",
      desc: "Full 30-min body scrub followed by a relaxing full-body oil massage in the same private suite. Pair with Swedish or Balinese to unlock ₹1,000 off.",
      popular: false,
      whatsappMsg: "Hello Tropical Spa! I would like to inquire about the 75-Min Deluxe Body Scrub + Full-Body Massage Fusion and ₹1,000 first-visit welcome offer."
    }
  ];

  const idealFor = [
    {
      title: "Full body tan removal & dead skin exfoliation",
      desc: "Clears uneven sun tan from bike rides, daily commutes, swimming, or beach trips."
    },
    {
      title: "Ingrown hair & back acne body scrub treatment",
      desc: "Keeps pores clear of trapped sweat, sunscreen, and dust to cut down bumpy legs, ingrown hairs, and shoulder or back blemishes (performed around, not directly over, active raw breakouts)."
    },
    {
      title: "Rough elbows, knees & clogged pores exfoliation",
      desc: "Smooths thick, patchy texture on elbows, knees, ankles, and heels."
    },
    {
      title: "Pre-massage skin prep",
      desc: "Lifting built-up dead skin helps warm massage oils sink in evenly when you book a full-body session right after."
    },
    {
      title: "Body fatigue & stiffness",
      desc: "Selecting our Balinese Boreh warming spice scrub comforts tight muscles after long desk hours or flights."
    }
  ];

  const comparisonRows = [
    {
      feature: "Main Job",
      scrub: "Coarse exfoliation, dead skin removal, de-tan & unclogging pores",
      polish: "Gentle buffing, soft finish & extra hydration"
    },
    {
      feature: "Texture & Grains",
      scrub: "Coarser coffee, sea salt, raw sugar, or Boreh spice paste",
      polish: "Ultra-fine grains blended in rich oils and butter"
    },
    {
      feature: "Best When You Have…",
      scrub: "Sun tan, rough elbows/knees, ingrown hairs, or clogged pores",
      polish: "Dry, tight, or sensitive skin needing extra conditioning"
    },
    {
      feature: "Where to Book",
      scrub: "Right here — 30 Min @ ₹1,600",
      polish: "Visit our dedicated Body Polish page"
    }
  ];

  const addOns = [
    {
      title: "Brightening Body Polish (30 Min)",
      desc: "Prefer gentler hydration instead of coarse exfoliation? Explore our Body Polish treatment (₹2,600) for dry or sensitive skin needing extra nourishment.",
      path: "/services/body-polish/"
    },
    {
      title: "Classic Swedish Massage (60 Min)",
      desc: "Unlock ₹1,000 off by adding a relaxing massage: pair your scrub with a 60-Min Swedish Massage (first visit ₹1,600; standard ₹2,600) for calm, flowing full-body strokes.",
      path: "/services/swedish-massage/"
    },
    {
      title: "Balinese Massage (60 Min)",
      desc: "Want deeper kneading and light stretching? Add a 60-Min Balinese Massage (first visit ₹2,000; standard ₹3,000) to loosen tight shoulders and tired legs after your Boreh or coffee scrub.",
      path: "/services/balinese-massage/"
    }
  ];

  const faqs = [
    {
      q: "How much is the body scrub in Yelahanka, and does the ₹1,000 welcome voucher apply?",
      a: "Our 30-minute Exfoliating De-Tan Body Scrub is ₹1,600 flat, including warm steam-infused towel prep, your choice of natural scrub, an attached hot shower, and herbal tea. The ₹1,000 first-time welcome voucher applies only to qualifying 60-minute and 90-minute full-body massages—not the standalone ₹1,600 scrub—so pair your scrub with a Swedish or Balinese massage to unlock the ₹1,000 discount."
    },
    {
      q: "Body scrub vs. body polish: which one should I book?",
      a: "Book a Body Scrub if you want deeper exfoliation for sun tan, rough elbows and knees, clogged pores, or ingrown hairs. Choose a Body Polish if your skin feels dry, tight, or sensitive and you prefer a finer, oil-rich treatment focused on soft hydration."
    },
    {
      q: "Which of the 4 natural scrub mediums should I choose?",
      a: "Pick Coffee for oily skin and stubborn sun tan, Sea Salt for rough elbows, knees, and heels, Raw Sugar for normal or slightly dry skin (since sugar melts gently in warm water), or Balinese Boreh warming spice paste if you also want soothing heat for tired, stiff muscles. Your therapist will confirm the best match during your quick check-in before starting."
    },
    {
      q: "Is there a private hot shower and steam, and is the scrub safe for my face or active breakouts?",
      a: "Yes—every private suite includes warm steam-infused towel prep and an attached hot shower with fresh towels and luxury toiletries, so no scrub residue stays on your clothes. This treatment is strictly for the body: we skip your face, sensitive areas, sunburnt patches, and any active or raw acne breakouts to avoid irritation."
    },
    {
      q: "Are male and female therapists available, and how private is the session?",
      a: "Yes, we have background-verified, certified male and female therapists on duty daily from 10:00 AM to 9:00 PM. Your entire ritual happens inside an acoustically isolated private suite with disposable spa wear, fresh sterilized linens, and strict draping standards so only the area being worked on is uncovered."
    },
    {
      q: "Should I book the 30-minute scrub alone or pair it with a full-body massage?",
      a: "Book the 30-minute scrub alone for a fast tan-removal and skin-smoothing reset. If you want total relaxation, book our 75-minute Scrub + Full-Body Massage Fusion—exfoliating first clears dead skin so warm massage oils absorb better afterward, and adding a qualifying 60/90-minute massage also unlocks your ₹1,000 welcome voucher. Call or WhatsApp +91 95503 66963 to check live slots."
    }
  ];

  const whatsappBookingMsg = "Hello Tropical Spa! I would like to book the 30-Min Exfoliating De-Tan Body Scrub (₹1,600) in Yelahanka. Please share available slots.";

  return (
    <div>
      <SeoMeta
        title="Body Scrub in Yelahanka (De-Tan) @ ₹1,600 | Tropical Spa"
        description="Book a 30-min de-tan body scrub in Yelahanka at ₹1,600 on Doddaballapura Rd. 4 natural scrubs, warm towel prep & private hot shower. Book on WhatsApp!"
        canonical="https://tropicalspa.in/services/body-scrub/"
        schema={pageSchema}
      />

      <div className="page-container">

        {/* 1. Hero Banner */}
        <section className="service-hero-banner" aria-labelledby="bodyscrub-h1">
          <div className="service-banner-content">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(158, 184, 117, 0.12)', border: '1px solid rgba(158, 184, 117, 0.25)', borderRadius: '20px', padding: '0.35rem 1rem', marginBottom: '1.2rem', color: 'var(--clr-btn-bg)', fontSize: '0.82rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              ✦ De-Tan &amp; Natural Exfoliation | Yelahanka
            </div>

            <h1 id="bodyscrub-h1" style={{ lineHeight: '1.2', marginBottom: '1.2rem' }}>
              Exfoliating De-Tan Body Scrub &amp; Steam (30 Min) in Yelahanka
            </h1>

            <p className="service-desc" style={{ marginBottom: '1.2rem' }}>
              Daily commutes along Doddaballapura Main Road, traffic dust near Kogilu Cross, and strong afternoon sun leave skin looking tanned, patchy, and clogged. Regular soap only rinses the surface, leaving stubborn dead skin trapped around your shoulders, arms, back, elbows, and knees. Our <strong>body scrub in Yelahanka</strong> gives you a thorough, refreshing reset inside a quiet, private suite—using warm steam-infused towels and coarse natural scrubs before sending you straight into an attached hot shower.
            </p>

            <p className="service-desc" style={{ marginBottom: '1.8rem' }}>
              Whether you are driving over from Yelahanka New Town, Sahakarnagar, Jakkur, Vidyaranyapura, Hebbal, or Manyata Tech Park, our suite setup makes it effortless to fit a real <strong>de-tan body scrub in Yelahanka Bengaluru</strong> into your weekday evening or weekend—with ample highway parking right outside our building next to Nice Mart.
            </p>

            <div className="cta-button-group" style={{ justifyContent: 'flex-start' }}>
              <Button
                href={links.whatsappUrl(whatsappBookingMsg)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ padding: '0.9rem 2.2rem', fontSize: '1.05rem', boxShadow: '0 8px 24px rgba(158, 184, 117, 0.25)' }}
              >
                Book 30-Min Body Scrub on WhatsApp (₹1,600)
              </Button>
            </div>
          </div>

          <div className="service-image-holder">
            <picture>
              <source type="image/jpeg" srcSet={scrubImg} />
              <img
                src={scrubImg}
                alt="Exfoliating De-Tan Body Scrub with natural coffee, sea salt, raw sugar, and Balinese Boreh spice at Tropical Spa Yelahanka"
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

        {/* 2. What to Expect: Your 4-Step Scrub & Steam Ritual */}
        <section style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2>What to Expect: Your 4-Step Scrub &amp; Steam Ritual</h2>
            <p>We keep your session unhurried, hygienic, and straightforward from arrival to tea:</p>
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

        {/* Choose Your Natural Scrub Medium */}
        <section aria-labelledby="mediums-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="mediums-heading">Choose Your Natural Scrub Medium</h2>
            <p>Every body reacts differently to texture, so we never force a one-size-fits-all jar. Looking for a <strong>coffee and sea salt body scrub near me</strong> or a <strong>Balinese Boreh warming spice scrub North Bengaluru</strong> guests recommend? Pick the option that matches your skin today:</p>
          </div>

          <div className="pricing-table-wrap" style={{ overflowX: 'auto' }}>
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Scrub Medium</th>
                  <th>Feel &amp; Grain</th>
                  <th>Best Suited For</th>
                </tr>
              </thead>
              <tbody>
                {scrubMediums.map((row, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: '700', color: 'var(--clr-btn-bg)' }}>{row.medium}</td>
                    <td style={{ color: 'rgba(255, 255, 255, 0.88)' }}>{row.feel}</td>
                    <td style={{ color: 'rgba(255, 255, 255, 0.88)' }}>{row.suitedFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. Transparent Body Scrub Price in Yelahanka */}
        <section aria-labelledby="pricing-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="pricing-heading">Transparent Body Scrub Price in Yelahanka</h2>
            <p>Here is our simple, upfront pricing before you arrive:</p>
          </div>

          <div className="service-price-cards" style={{ maxWidth: '900px', margin: '0 auto' }}>
            {packages.map((pkg, i) => (
              <div
                key={i}
                className="price-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  border: pkg.popular ? '1px solid var(--clr-btn-bg)' : '1px solid rgba(255, 255, 255, 0.08)',
                  background: pkg.popular ? 'linear-gradient(145deg, rgba(158, 184, 117, 0.08) 0%, rgba(20, 28, 21, 0.8) 100%)' : 'rgba(255, 255, 255, 0.03)'
                }}
              >
                {pkg.popular && (
                  <div style={{ position: 'absolute', top: '-12px', right: '20px', background: 'var(--clr-btn-bg)', color: 'var(--clr-btn-text)', fontSize: '0.75rem', fontWeight: '800', textTransform: 'uppercase', padding: '0.25rem 0.8rem', borderRadius: '12px', letterSpacing: '0.05em' }}>
                    ✦ 30-Min Express Reset
                  </div>
                )}

                <div>
                  <div className="price-duration">{pkg.duration}</div>
                  <h3 style={{ fontSize: '1.35rem', color: 'var(--clr-white)', marginBottom: '0.4rem' }}>{pkg.title}</h3>
                  <div style={{ color: 'var(--clr-btn-bg)', fontSize: '0.92rem', fontWeight: '600', marginBottom: '1rem' }}>{pkg.label}</div>

                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.8rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--clr-white)' }}>{pkg.price}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--clr-btn-bg)', fontWeight: '700', background: 'rgba(158, 184, 117, 0.14)', padding: '0.2rem 0.6rem', borderRadius: '8px' }}>
                      {pkg.badgeText}
                    </span>
                  </div>

                  <p style={{ fontSize: '0.92rem', color: 'rgba(255, 255, 255, 0.82)', lineHeight: '1.6', marginBottom: '2rem' }}>{pkg.desc}</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <Button
                    href={links.whatsappUrl(pkg.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                    style={{ width: '100%', minHeight: '46px', fontSize: '0.95rem' }}
                  >
                    Book {pkg.duration} on WhatsApp &rarr;
                  </Button>
                  <Link
                    to="/pricing/"
                    className="btn cta-outline"
                    style={{ width: '100%', minHeight: '40px', fontSize: '0.9rem', textAlign: 'center' }}
                  >
                    View Full Menu &amp; Pricing
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p style={{ textAlign: 'center', color: 'rgba(255, 255, 255, 0.78)', fontSize: '0.92rem', maxWidth: '760px', margin: '1.8rem auto 0', lineHeight: '1.6' }}>
            <strong>First-Time Welcome Voucher Rule:</strong> Our ₹1,000 first-time welcome voucher applies strictly to qualifying 60-minute and 90-minute full-body massages—not to the standalone ₹1,600 30-minute scrub. Want to unlock the ₹1,000 discount? Pair your scrub with a qualifying full-body massage like our Swedish or Balinese therapy in a single visit.
          </p>
        </section>

        {/* 4. Who Is This Best For? */}
        <section className="service-highlights-section" aria-labelledby="ideal-for-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="ideal-for-heading">Who Is This Best For?</h2>
            <p>Skip the harsh home loofah and book this 30-minute session if you deal with any of the following:</p>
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

        {/* 5. Body Scrub vs. Body Polish: Which Is Better? */}
        <section aria-labelledby="comparison-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="comparison-heading">Body Scrub vs. Body Polish: Which Is Better?</h2>
            <p>Guests frequently ask <strong>body scrub vs body polish which is better</strong> for their skin. The short answer: a scrub deeply cleans and exfoliates, while a polish lightly buffs and nourishes.</p>
          </div>

          <div className="pricing-table-wrap" style={{ overflowX: 'auto', marginBottom: '1rem' }}>
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Body Scrub (This Page)</th>
                  <th>Body Polish</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: '600', color: 'var(--clr-white)' }}>{row.feature}</td>
                    <td style={{ color: 'var(--clr-btn-bg)', fontWeight: '500' }}>{row.scrub}</td>
                    <td style={{ color: 'rgba(255, 255, 255, 0.85)' }}>{row.polish}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 6. Why Choose Tropical Spa Yelahanka Over At-Home Services */}
        <section style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2>Why Choose Tropical Spa Yelahanka Over At-Home Services</h2>
            <p>Enjoy complete privacy, warm steam-infused towels, and zero bathroom cleanup.</p>
          </div>

          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.07)', borderRadius: '18px', padding: '2rem', marginBottom: '2.5rem', lineHeight: '1.7', color: 'rgba(255, 255, 255, 0.88)' }}>
            <p style={{ marginBottom: '1rem' }}>
              At-home scrub services leave you rinsing yourself off in a cold bathroom corner while coffee grounds or salt clog your drain. At Tropical Spa Yelahanka, every suite comes with an <strong>attached hot shower, luxury toiletries, warm steam-infused towels, and fresh sterilized linens</strong>—plus <strong>background-verified, certified male and female therapists</strong>.
            </p>
            <p style={{ margin: 0 }}>
              Whether you are searching for a <strong>body scrub and steam spa near Hebbal and Sahakarnagar</strong> or stepping out from Yelahanka New Town, you get complete privacy, ample highway parking, and our <strong>100% money-back satisfaction guarantee</strong>. We are open daily from 10:00 AM to 9:00 PM at 1st Floor, Building No. 1, ACSS Complex, Doddaballapura Main Rd, next to Nice Mart, Yelahanka, Bengaluru - 560064.
            </p>
          </div>

          <div className="section-header-center" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--clr-white)' }}>Pair or Compare Your Therapy</h3>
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

export default BodyScrub;
