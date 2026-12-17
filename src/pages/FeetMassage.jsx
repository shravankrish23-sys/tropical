import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SeoMeta } from '../components/SeoMeta';
import { Button } from '../components/Button';
import { spaConfig } from '../config/spaConfig';
import feetImg from '../assets/feet-massage-spa.jpg';

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://tropicalspa.in/services/feet-massage/#service",
      "name": "Foot Reflexology, Calf & Feet Massage in Yelahanka",
      "alternateName": "10-Zone Foot Reflexology & Lower-Leg Relief",
      "description": "Acoustically isolated private-suite foot reflexology in Yelahanka on Doddaballapura Main Rd. Includes warm sea-salt eucalyptus/lavender herbal foot soak, ergonomic recliner seating while staying comfortably clothed, 10-zone sole and heel reflexology, ankle mobilization, and soothing calf kneading.",
      "serviceType": "Foot Reflexology and Calf Massage",
      "url": "https://tropicalspa.in/services/feet-massage/",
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
        "priceRange": "₹1,000 - ₹2,500"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Foot Reflexology & Calf Massage Durations",
        "itemListElement": [
          {
            "@type": "Offer",
            "name": "30-Min Express Foot Reflexology",
            "description": "Warm sea-salt herbal foot soak, focused 10-zone sole & heel reflexology, and quick ankle mobilization in a private recliner suite.",
            "price": "1000",
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock",
            "url": "https://tropicalspa.in/services/feet-massage/"
          },
          {
            "@type": "Offer",
            "name": "60-Min Comprehensive Foot Reflexology",
            "description": "Extended herbal foot soak, full 10-zone foot reflexology, dedicated calf and shin kneading, and calming neck-shoulder touch.",
            "price": "1800",
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock",
            "url": "https://tropicalspa.in/services/feet-massage/"
          },
          {
            "@type": "Offer",
            "name": "90-Min Deluxe Foot Reflexology",
            "description": "Unhurried full lower-limb recovery with extended calf and knee massage, warm stone foot glides, and soothing head release.",
            "price": "2500",
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock",
            "url": "https://tropicalspa.in/services/feet-massage/"
          }
        ]
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://tropicalspa.in/services/feet-massage/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much does Foot Reflexology cost for 30, 60, or 90 minutes—and can I use the ₹1,000 welcome voucher?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our standalone sessions are ₹1,000 for 30-Min Express, ₹1,800 for 60-Min Comprehensive (most popular), and ₹2,500 for 90-Min Deluxe. The ₹1,000 first-time welcome voucher applies to qualifying 60- and 90-minute full-body therapies (such as Swedish, Aroma, Balinese, Deep Tissue, or Traditional Thai Massage) and does not apply to a standalone 30-minute foot session. You can add 30-min Foot Reflexology to any qualifying full-body booking to unlock the ₹1,000 discount."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between a regular feet massage and 10-zone foot reflexology?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A regular feet massage uses light, sweeping strokes mainly to soften surface tension in the feet. Our 10-zone foot reflexology uses deliberate, steady thumb-walking across mapped points on the soles, toes, arches, and heels—combined with Achilles tendon care, ankle rotations, and calf kneading. It delivers deeper relief for aching arches, heavy lower legs, and stress without feeling ticklish."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need to undress, and is a warm herbal foot soak included?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No—you stay comfortably clothed throughout your session. Simply wear or roll up loose trousers to the knee and relax back into our quiet ergonomic recliner. Yes, every session (30, 60, and 90 minutes) includes a warm sea-salt herbal foot soak infused with eucalyptus or lavender essential oils at no extra charge."
          }
        },
        {
          "@type": "Question",
          "name": "Can foot reflexology help with heel pain, swollen feet, and better sleep?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Many guests from Yelahanka and North Bengaluru book this session specifically for sore arches and heels, tight calves after walking or standing all day, and heavy, swollen ankles from long commutes. Focused calf kneading supports smoother blood flow, while calming the nerve endings on the soles helps your body wind down for deeper, more restful sleep. For severe pain, injuries, or diabetes-related numbness, please check with your doctor first and let your therapist know so we can adjust pressure."
          }
        },
        {
          "@type": "Question",
          "name": "Are male and female therapists available, and is the room private?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Tropical Spa employs certified, background-verified male and female therapists, and you can share your preference when booking on WhatsApp. All sessions take place in quiet, acoustically isolated private suites with sanitized linens and clean soaking basins—never crowded, open-floor salon chairs."
          }
        },
        {
          "@type": "Question",
          "name": "Can I pair 30-min Foot Reflexology with a Traditional Thai or Back Massage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Absolutely—it is one of our most popular combinations. Pairing a 30-min Foot Reflexology session with a 60- or 90-min Traditional Thai Massage or full-body therapy resets both your lower legs and upper body in one visit—and makes your full-body therapy eligible for our ₹1,000 first-time welcome voucher. Just mention the combo when messaging us on WhatsApp."
          }
        }
      ]
    }
  ]
};

export const FeetMassage = () => {
  const { links } = spaConfig;
  const [openFaq, setOpenFaq] = useState(0);

  const quickDecision = [
    { label: "Duration", value: "30 / 60 / 90 Min (Express, Comprehensive & Deluxe)" },
    { label: "Starting Price (INR)", value: "From ₹1,000* (₹1,800 for 60 Min · ₹2,500 for 90 Min)" },
    { label: "Ritual Style", value: "Warm herbal sea-salt soak + 10-zone foot reflexology, calf kneading & ankle mobility" },
    { label: "Seating & Attire", value: "Quiet ergonomic recliner in a private suite — stay comfortably clothed" }
  ];

  const journeySteps = [
    {
      step: "01",
      title: "Warm Sea-Salt Herbal Foot Soak",
      desc: "Your session begins with a soothing, warm foot bath infused with sea salts and calming eucalyptus or lavender essential oils. Within minutes, the warmth softens tight skin, eases swelling around your ankles, and washes away dust and fatigue from the day."
    },
    {
      step: "02",
      title: "Ergonomic Recliner Setup (Stay Comfortably Clothed)",
      desc: "Next, you settle into a plush, quiet ergonomic recliner inside our acoustically isolated private suite. There is no need to undress—simply roll your trousers up to the knee and lean back while we handle the rest."
    },
    {
      step: "03",
      title: "10-Zone Reflexology Across Soles, Arches & Heels",
      desc: "Using a nourishing, non-greasy peppermint foot balm, your therapist applies firm, steady thumb-walking pressure across 10 mapped reflex zones on the soles, toes, tops of the feet, and heels. Focused glides along the arch and heel (plantar fascia) release stubborn tension that causes morning heel soreness."
    },
    {
      step: "04",
      title: "Ankle Mobility & Soothing Calf Kneading",
      desc: "Finally, we extend the care upward to your ankles, the tender Achilles tendon at the back of your heel, and tight calf muscles. Slow, rhythmic kneading and gentle ankle rotations ease stiffness, encourage healthy blood flow through tired lower legs, and leave you deeply calm."
    }
  ];

  const packages = [
    {
      duration: "30-Min Express",
      title: "30-Min Express Foot Reflexology",
      label: "Midday Reset & Post-Commute Relief",
      price: "₹1,000",
      badgeText: "Standard Rate",
      desc: "Warm herbal foot soak, focused 10-zone sole & heel work, and quick ankle mobilization. Ideal for midday fatigue or pairing with a full-body therapy.",
      popular: false,
      whatsappMsg: "Hello Tropical Spa Yelahanka! I would like to book the 30-Min Express Foot Reflexology (₹1,000). Please share available slots today."
    },
    {
      duration: "60-Min Comprehensive",
      title: "60-Min Comprehensive Reflexology",
      label: "Most Popular Lower-Limb Reset",
      price: "₹1,800",
      badgeText: "Most Popular",
      desc: "Extended herbal soak, full 10-zone foot reflexology, dedicated calf & shin kneading, and calming neck-shoulder touch for aching feet and better sleep.",
      popular: true,
      whatsappMsg: "Hello Tropical Spa Yelahanka! I would like to book the 60-Min Comprehensive Foot Reflexology (₹1,800). Please share available slots today."
    },
    {
      duration: "90-Min Deluxe",
      title: "90-Min Deluxe Foot & Calf Immersion",
      label: "Runner & Gym Lower-Limb Recovery",
      price: "₹2,500",
      badgeText: "Standard Rate",
      desc: "Unhurried full lower-limb recovery, deep calf & knee massage, warm stone foot glides, and soothing head release for heavy leg fatigue.",
      popular: false,
      whatsappMsg: "Hello Tropical Spa Yelahanka! I would like to book the 90-Min Deluxe Foot Reflexology (₹2,500). Please share available slots today."
    }
  ];

  const idealFor = [
    {
      title: "Daily Commuters & Drivers",
      desc: "Ideal if bumper-to-bumper traffic on Bellary Road, Doddaballapura Main Road, or near Hebbal leaves your right calf cramped and your ankles stiff."
    },
    {
      title: "Professionals Standing All Day",
      desc: "Teachers, doctors, nurses, retail staff, and engineers around Yelahanka New Town and Manyata Tech Park dealing with aching arches and end-of-day heel soreness."
    },
    {
      title: "Runners, Walkers & Gym-Goers",
      desc: "Targeted relief for tight calves, stiff Achilles tendons, and tired lower legs after morning walks or workouts around Jakkur and Sahakarnagar."
    },
    {
      title: "Anyone Facing Swollen Feet or Restless Sleep",
      desc: "Gentle lower-leg kneading helps ease fluid heaviness in your ankles while calming your nervous system for deeper sleep at night."
    },
    {
      title: "Guests Who Prefer Keeping Clothes On",
      desc: "Perfect if you want genuine, restorative bodywork without changing into spa attire or washing off full-body oil afterward."
    }
  ];

  const comparisonRows = [
    {
      feature: "Main Focus",
      reflexology: "Mapped pressure points across 10 zones on soles, toes, arches & heels",
      regular: "General rubbing and light strokes over tired muscles"
    },
    {
      feature: "Pressure Technique",
      reflexology: "Steady, firm thumb-walking & targeted point holds (rarely tickles)",
      regular: "Light-to-medium gliding strokes"
    },
    {
      feature: "Lower-Leg Coverage",
      reflexology: "Includes Achilles tendon work, ankle rotations & rhythmic calf kneading",
      regular: "Usually limited to feet and lower ankles"
    },
    {
      feature: "Herbal Foot Soak",
      reflexology: "Warm sea-salt bath with eucalyptus or lavender oil included",
      regular: "Often skipped or offered only as an add-on"
    },
    {
      feature: "Best Outcome",
      reflexology: "Targeted heel/arch relief, lighter legs, reduced stress & better sleep",
      regular: "Brief surface comfort and light relaxation"
    }
  ];

  const addOns = [
    {
      title: "Traditional Thai Massage (60 / 90 Min)",
      desc: "Add 30-min Foot Reflexology to an oil-free, assisted-stretching Thai session in loose cotton attire to unlock tight hips, legs, and back—and qualify for your ₹1,000 first-time welcome voucher (60 min ₹2,000 / 90 min ₹3,100 after ₹1,000 off).",
      path: "/services/traditional-thai-massage/"
    },
    {
      title: "30-Min Express Back Massage",
      desc: "Pair tired feet with focused relief (₹1,600) for upper, mid, and lower back tightness from long hours at a desk or behind the wheel.",
      path: "/services/back-massage/"
    },
    {
      title: "30-Min Head Massage (Champi)",
      desc: "Finish your foot ritual with warm botanical scalp oiling and gentle neck release (₹900 Men / ₹1,100 Women) to quiet headaches and invite deep sleep.",
      path: "/services/head-massage/"
    }
  ];

  const faqs = [
    {
      q: "How much does Foot Reflexology cost for 30, 60, or 90 minutes—and can I use the ₹1,000 welcome voucher?",
      a: "Our standalone sessions are ₹1,000 for 30-Min Express, ₹1,800 for 60-Min Comprehensive (most popular), and ₹2,500 for 90-Min Deluxe. The ₹1,000 first-time welcome voucher applies to qualifying 60- and 90-minute full-body therapies (such as Swedish, Aroma, Balinese, Deep Tissue, or Traditional Thai Massage) and does not apply to a standalone 30-minute foot session. You can add 30-min Foot Reflexology to any qualifying full-body booking to unlock the ₹1,000 discount."
    },
    {
      q: "What is the difference between a regular feet massage and 10-zone foot reflexology?",
      a: "A regular feet massage uses light, sweeping strokes mainly to soften surface tension in the feet. Our 10-zone foot reflexology uses deliberate, steady thumb-walking across mapped points on the soles, toes, arches, and heels—combined with Achilles tendon care, ankle rotations, and calf kneading. It delivers deeper relief for aching arches, heavy lower legs, and stress without feeling ticklish."
    },
    {
      q: "Do I need to undress, and is a warm herbal foot soak included?",
      a: "No—you stay comfortably clothed throughout your session. Simply wear or roll up loose trousers to the knee and relax back into our quiet ergonomic recliner. Yes, every session (30, 60, and 90 minutes) includes a warm sea-salt herbal foot soak infused with eucalyptus or lavender essential oils at no extra charge."
    },
    {
      q: "Can foot reflexology help with heel pain, swollen feet, and better sleep?",
      a: "Many guests from Yelahanka and North Bengaluru book this session specifically for sore arches and heels, tight calves after walking or standing all day, and heavy, swollen ankles from long commutes. Focused calf kneading supports smoother blood flow, while calming the nerve endings on the soles helps your body wind down for deeper, more restful sleep. For severe pain, injuries, or diabetes-related numbness, please check with your doctor first and let your therapist know so we can adjust pressure."
    },
    {
      q: "Are male and female therapists available, and is the room private?",
      a: "Yes. Tropical Spa employs certified, background-verified male and female therapists, and you can share your preference when booking on WhatsApp. All sessions take place in quiet, acoustically isolated private suites with sanitized linens and clean soaking basins—never crowded, open-floor salon chairs."
    },
    {
      q: "Can I pair 30-min Foot Reflexology with a Traditional Thai or Back Massage?",
      a: "Absolutely—it is one of our most popular combinations. Pairing a 30-min Foot Reflexology session with a 60- or 90-min Traditional Thai Massage or full-body therapy resets both your lower legs and upper body in one visit—and makes your full-body therapy eligible for our ₹1,000 first-time welcome voucher. Just mention the combo when messaging us on WhatsApp."
    }
  ];

  const whatsappBookingMsg = "Hello Tropical Spa Yelahanka! I would like to book a Foot Reflexology, Calf & Feet Massage session. Please share available slots for 30/60/90 minutes.";

  return (
    <div>
      <SeoMeta
        title="Foot Reflexology in Yelahanka From ₹1,000 | Tropical Spa"
        description="Ease aching feet, heel pain & tight calves in Yelahanka on Doddaballapura Rd. Warm herbal foot soak & 10-zone reflexology from ₹1,000. Book on WhatsApp!"
        canonical="https://tropicalspa.in/services/feet-massage/"
        schema={pageSchema}
      />

      <div className="page-container">

        {/* 1. Hero Banner */}
        <section className="service-hero-banner" aria-labelledby="feetmassage-h1">
          <div className="service-banner-content">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(158, 184, 117, 0.12)', border: '1px solid rgba(158, 184, 117, 0.25)', borderRadius: '20px', padding: '0.35rem 1rem', marginBottom: '1.2rem', color: 'var(--clr-btn-bg)', fontSize: '0.82rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              ✦ 10-Zone Foot Reflexology &amp; Calf Care | Yelahanka
            </div>

            <h1 id="feetmassage-h1" style={{ lineHeight: '1.2', marginBottom: '1.2rem' }}>
              Foot Reflexology, Calf &amp; Feet Massage in Yelahanka (30–90 Min)
            </h1>

            <p className="service-desc" style={{ marginBottom: '1.2rem' }}>
              Long Bengaluru commutes, hours of standing, and stiff footwear can leave your feet throbbing, your heels aching, and your calves tight long after you get home. Our <strong>foot reflexology in Yelahanka</strong> melts away heavy leg fatigue, eases heel and arch pain, and helps you walk out lighter—ready for deeper, more restful sleep tonight.
            </p>

            <p className="service-desc" style={{ marginBottom: '1.8rem' }}>
              From the moment you step off Doddaballapura Main Road into Tropical Spa, every minute is built for quiet comfort in an acoustically isolated private recliner suite—no loud salon chatter, no rushing, and no need to undress.
            </p>

            <div className="cta-button-group" style={{ justifyContent: 'flex-start' }}>
              <Button
                href={links.whatsappUrl(whatsappBookingMsg)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ padding: '0.9rem 2.2rem', fontSize: '1.05rem', boxShadow: '0 8px 24px rgba(158, 184, 117, 0.25)' }}
              >
                Book Foot Reflexology on WhatsApp (From ₹1,000)
              </Button>
            </div>
          </div>

          <div className="service-image-holder">
            <picture>
              <source type="image/jpeg" srcSet={feetImg} />
              <img
                src={feetImg}
                alt="10-Zone Foot Reflexology and warm herbal sea-salt soak in private recliner suite at Tropical Spa Yelahanka"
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

        {/* 2. What to Expect: Your Step-by-Step Foot Reflexology Ritual */}
        <section style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2>What to Expect: Your Step-by-Step Foot Reflexology Ritual</h2>
            <p>Every session includes a warm sea-salt herbal foot soak, ergonomic recliner seating, and focused lower-limb care:</p>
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

        {/* 3. Transparent Pricing & Duration Options */}
        <section aria-labelledby="pricing-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="pricing-heading">Transparent Pricing &amp; Duration Options</h2>
            <p>Whether you need a quick midday reset between errands or an unhurried evening escape, choose the session length that fits your schedule:</p>
          </div>

          <div className="service-price-cards" style={{ maxWidth: '1080px', margin: '0 auto' }}>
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
                    ✦ Most Popular
                  </div>
                )}

                <div>
                  <div className="price-duration">{pkg.duration}</div>
                  <h3 style={{ fontSize: '1.3rem', color: 'var(--clr-white)', marginBottom: '0.4rem' }}>{pkg.title}</h3>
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

          <p style={{ textAlign: 'center', color: 'rgba(255, 255, 255, 0.78)', fontSize: '0.92rem', maxWidth: '780px', margin: '1.8rem auto 0', lineHeight: '1.6' }}>
            <strong>Welcome Voucher Note:</strong> Our ₹1,000 first-time welcome voucher applies to qualifying 60- or 90-minute full-body therapies (such as Swedish, Aroma, Balinese, Deep Tissue, or Traditional Thai Massage). It does not apply to a standalone 30-minute foot session—though you can easily add 30-min Foot Reflexology to a full-body booking to unlock the ₹1,000 off.
          </p>
        </section>

        {/* 4. Who Is This Foot & Calf Massage Best For? */}
        <section className="service-highlights-section" aria-labelledby="ideal-for-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="ideal-for-heading">Who Is This Foot &amp; Calf Massage Best For?</h2>
            <p>Our <strong>feet massage near me in Yelahanka, Bengaluru</strong> is designed for real everyday routines—not textbook scenarios:</p>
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

        {/* 5. 10-Zone Foot Reflexology vs. Regular Feet Massage */}
        <section aria-labelledby="comparison-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="comparison-heading">10-Zone Foot Reflexology vs. Regular Feet Massage</h2>
            <p>Undecided between a simple rub and structured reflexology? Here is how they compare:</p>
          </div>

          <div className="pricing-table-wrap" style={{ overflowX: 'auto', marginBottom: '1rem' }}>
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>10-Zone Foot Reflexology (Tropical Spa)</th>
                  <th>Regular Feet Massage</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: '600', color: 'var(--clr-white)' }}>{row.feature}</td>
                    <td style={{ color: 'var(--clr-btn-bg)', fontWeight: '500' }}>{row.reflexology}</td>
                    <td style={{ color: 'rgba(255, 255, 255, 0.85)' }}>{row.regular}</td>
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
            <p>Located on the 1st Floor, Building No. 1, ACSS Complex, Doddaballapura Main Road (next to Nice Mart), Tropical Spa brings hotel-grade serenity to North Bengaluru without hotel-spa pricing.</p>
          </div>

          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.07)', borderRadius: '18px', padding: '2rem', marginBottom: '2.5rem', lineHeight: '1.7', color: 'rgba(255, 255, 255, 0.88)' }}>
            <p style={{ marginBottom: '1rem' }}>
              Guests regularly visit us from <strong>Yelahanka New Town, Kogilu Cross, Vidyaranyapura, Jakkur, Sahakarnagar, Hebbal, and Manyata Tech Park</strong>—with ample highway parking right outside and zero mall-garage hassle.
            </p>
            <p style={{ margin: 0 }}>
              Every visit includes <strong>acoustically isolated private suites</strong> with plush ergonomic recliners, <strong>certified background-verified male and female therapists</strong>, fresh sterilized linens, sanitized soaking basins, non-greasy botanical foot balms, and our <strong>100% money-back satisfaction guarantee</strong>.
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

export default FeetMassage;
