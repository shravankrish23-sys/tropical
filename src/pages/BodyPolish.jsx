import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SeoMeta } from '../components/SeoMeta';
import { Button } from '../components/Button';
import { spaConfig } from '../config/spaConfig';
import polishImg from '../assets/body-polish-spa.jpg';

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Brightening & Hydrating Body Polish (30 Min)",
      "serviceType": "Body Polish",
      "description": "Gentle 30-minute brightening and hydrating body polish in Yelahanka using rounded jojoba beads, bamboo powder, and fine cane sugar, finished with shea butter and sweet almond oil body butter inside an acoustically isolated private suite with an attached hot shower.",
      "url": "https://tropicalspa.in/services/body-polish/",
      "areaServed": [
        "Yelahanka",
        "Yelahanka New Town",
        "Doddaballapura Main Road",
        "Kogilu Cross",
        "Sahakarnagar",
        "Jakkur",
        "Vidyaranyapura",
        "Hebbal",
        "Manyata Tech Park",
        "Bengaluru"
      ],
      "provider": {
        "@type": "DaySpa",
        "name": "Tropical Spa",
        "url": "https://tropicalspa.in",
        "telephone": "+919550366963",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "1st Floor, Building No. 1, ACSS Complex, Doddaballapura Main Rd, next to Nice Mart, Yelahanka",
          "addressLocality": "Bengaluru",
          "addressRegion": "KA",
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
        "name": "30-Minute Brightening & Hydrating Body Polish",
        "price": "2600",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock",
        "url": "https://tropicalspa.in/services/body-polish/"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the exact price of a 30-minute Body Polish, and does the ₹1,000 welcome voucher apply?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our standalone 30-minute Brightening & Hydrating Body Polish is ₹2,600. Our ₹1,000 first-time welcome voucher applies strictly to qualifying 60-minute and 90-minute full-body massages—not to a standalone 30-minute Body Polish. However, if you pair your Body Polish with a 60-minute Swedish Massage (₹2,600 standard, ₹1,600 first visit) or Balinese Massage (₹3,000 standard, ₹2,000 first visit), you unlock the full ₹1,000 off your massage."
          }
        },
        {
          "@type": "Question",
          "name": "How is a Body Polish different from a Body Scrub?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A Body Polish focuses on gentle brightening, silky softness, and deep moisture lock using ultra-fine rounded jojoba beads, bamboo powder, and fine cane sugar finished with rich shea butter and sweet almond oil. A Body Scrub uses coarser particles for deeper, firmer buffing on rougher areas. If you want a gentle glow and hydration, choose Body Polish; if you want stronger exfoliation, choose our Body Scrub."
          }
        },
        {
          "@type": "Question",
          "name": "When should brides, grooms, or wedding guests book a bridal body polish before an event?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For best results, book your final pre-wedding body glow spa session 3 to 5 days before your wedding, haldi, or main function so your skin settles and looks naturally radiant in photos. If you are waxing, complete waxing at least 48 hours before your Body Polish—and avoid polishing your hands or feet right before mehendi so the henna stain stays rich."
          }
        },
        {
          "@type": "Question",
          "name": "Does a Body Polish remove tan or brighten skin? Is it safe for dry, sensitive skin, and does it cover the face?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Gentle botanical buffing lifts dull, dry surface layers and mild surface dullness so your skin looks noticeably brighter, fresher, and more even-toned after a single session, especially when sealed with body butter. Because the particles are rounded and ultra-fine, it suits dry and sensitive skin well; however, we strictly avoid the face, neck, and any active skin lesions, cuts, or sunburn."
          }
        },
        {
          "@type": "Question",
          "name": "Are male and female therapists available, and will I have a private shower?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We have background-verified, certified male and female therapists available, and you may state your preference when booking on WhatsApp. Every Body Polish takes place inside an acoustically isolated private suite with an attached private hot shower, fresh linens, and luxury toiletries."
          }
        },
        {
          "@type": "Question",
          "name": "How do I book a standalone session, a couples visit, or a Body Polish + full-body massage combo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Simply tap our WhatsApp button or call +91 95503 66963 with your preferred date, time, and whether you want a standalone 30-minute Body Polish, a full-body massage pairing, or a couples suite slot. We are open daily from 10:00 AM to 9:00 PM with ample parking right outside on Doddaballapura Main Road."
          }
        }
      ]
    }
  ]
};

export const BodyPolish = () => {
  const { links } = spaConfig;
  const [openFaq, setOpenFaq] = useState(0);

  const quickDecision = [
    { label: "Duration", value: "30 Min (Standalone) or 90/120 Min (With Full-Body Massage)" },
    { label: "Starting Price (INR)", value: "₹2,600 Standalone (Pair with a 60/90-min massage to unlock ₹1,000 Off)" },
    { label: "Botanical Blend", value: "Rounded jojoba beads, bamboo powder & fine cane sugar + shea butter & sweet almond oil finish" },
    { label: "Suite Facility", value: "Acoustically isolated private suite with attached hot shower & luxury toiletries" }
  ];

  const journeySteps = [
    {
      step: "01",
      title: "Warm Welcome & Skin Comfort Check",
      desc: "You begin with a refreshing welcome drink and a quick chat with your certified therapist about your skin type, any sensitive areas, and your upcoming event or wedding schedule. Disposable spa wear and full modesty draping keep you completely comfortable throughout."
    },
    {
      step: "02",
      title: "Gentle Botanical Buffing",
      desc: "Instead of gritty salt or harsh scrub particles, your therapist massages a creamy blend of rounded jojoba beads, bamboo powder, and fine cane sugar in slow, rhythmic circles over your arms, back, shoulders, and legs. For your safety and comfort, this treatment strictly avoids the face, neck, and any active skin lesions, cuts, or sunburn."
    },
    {
      step: "03",
      title: "Private Attached Hot Shower Rinse",
      desc: "Once your skin feels velvety and refreshed, step directly into your suite's attached private hot shower, stocked with fresh towels and gentle luxury toiletries, to rinse off every trace of polish in total privacy."
    },
    {
      step: "04",
      title: "Moisture-Lock Body Butter Finish",
      desc: "After drying off, your therapist seals in lasting softness with a rich shea butter and sweet almond oil body butter finish that keeps skin glowing and hydrated long after you leave. You step out to a warm cup of organic herbal tea before heading back to your day."
    }
  ];

  const pricingRows = [
    {
      option: "Brightening & Hydrating Body Polish (Standalone)",
      duration: "30 Min",
      standard: "₹2,600",
      firstVisit: "₹2,600",
      notes: "Welcome voucher does not apply to standalone 30-min therapies."
    },
    {
      option: "Glow Pairing: Body Polish + 60-Min Swedish Massage",
      duration: "90 Min (30 + 60)",
      standard: "₹5,200 (₹2,600 + ₹2,600)",
      firstVisit: "₹4,200 (Save ₹1,000)",
      notes: "₹1,000 welcome voucher applies to the 60-min Swedish Massage."
    },
    {
      option: "Bridal & Event Pairing: Body Polish + 60-Min Balinese Massage",
      duration: "90 Min (30 + 60)",
      standard: "₹5,600 (₹2,600 + ₹3,000)",
      firstVisit: "₹4,600 (Save ₹1,000)",
      notes: "₹1,000 welcome voucher applies to the 60-min Balinese Massage."
    }
  ];

  const idealFor = [
    {
      title: "Brides, Grooms & Wedding Guests",
      desc: "Ideal when you want an even, luminous wedding glow on your arms, back, and shoulders for sleeveless or deep-back outfits."
    },
    {
      title: "AC-Dehydrated & Dry, Flaky Skin",
      desc: "Built for Bengaluru residents whose skin feels tight, dull, or patchy from long office hours in air conditioning or seasonal dry weather."
    },
    {
      title: "Pre-Event & Holiday Prep",
      desc: "A quick 30-minute refresh before festivals, parties, photo shoots, or beach holidays when you want instant smoothness and a natural sheen."
    },
    {
      title: "Sensitive-Skin Guests",
      desc: "Designed for anyone who finds coarse salt or spice scrubs too scratchy and prefers rounded botanical buffing paired with a nourishing body butter lock."
    }
  ];

  const comparisonRows = [
    {
      feature: "Best For",
      polish: "Bridal glow, dull or uneven skin tone, dry flaky skin, and pre-event shine",
      scrub: "Stubborn roughness, heavy build-up, and tired, congested skin"
    },
    {
      feature: "Texture & Feel",
      polish: "Creamy, ultra-fine botanical buffing (rounded jojoba beads, bamboo powder, fine cane sugar)",
      scrub: "Granular mineral or warming spice scrub (firm circular feel)"
    },
    {
      feature: "Main Outcome",
      polish: "Gentle brightening, silky softness, and deep moisture lock with body butter",
      scrub: "Deep surface buffing and warming skin refresh"
    },
    {
      feature: "Skin Type Match",
      polish: "Dry, sensitive, normal, or event-ready skin",
      scrub: "Resilient skin needing stronger exfoliation"
    },
    {
      feature: "Recommended Page",
      polish: "You are here (/services/body-polish/)",
      scrub: "Explore Body Scrub (/services/body-scrub/)"
    }
  ];

  const addOns = [
    {
      title: "Need Deeper Texture Renewal? (Body Scrub)",
      desc: "Looking for a stronger, granular buffing treatment for rougher areas or warming spice relief? Pair or switch to our 30-minute Body Scrub in Yelahanka (₹1,600).",
      path: "/services/body-scrub/"
    },
    {
      title: "Add Calm Full-Body Flow (Swedish Massage)",
      desc: "Turn your polish into a 90-minute head-to-toe unwind by adding a 60-minute Swedish Massage—and unlock ₹1,000 off the massage on your first visit.",
      path: "/services/swedish-massage/"
    },
    {
      title: "Upgrade to Island-Style Relaxation (Balinese Massage)",
      desc: "Want gentle stretching and warm aromatic oils after your polish? Add a 60-minute Balinese Massage for a complete bridal or weekend reset (eligible for the ₹1,000 first-visit voucher).",
      path: "/services/balinese-massage/"
    }
  ];

  const faqs = [
    {
      q: "What is the exact price of a 30-minute Body Polish, and does the ₹1,000 welcome voucher apply?",
      a: "Our standalone 30-minute Brightening & Hydrating Body Polish is ₹2,600. Our ₹1,000 first-time welcome voucher applies strictly to qualifying 60-minute and 90-minute full-body massages—not to a standalone 30-minute Body Polish. However, if you pair your Body Polish with a 60-minute Swedish Massage (₹2,600 standard, ₹1,600 first visit) or Balinese Massage (₹3,000 standard, ₹2,000 first visit), you unlock the full ₹1,000 off your massage."
    },
    {
      q: "How is a Body Polish different from a Body Scrub?",
      a: "A Body Polish focuses on gentle brightening, silky softness, and deep moisture lock using ultra-fine rounded jojoba beads, bamboo powder, and fine cane sugar finished with rich shea butter and sweet almond oil. A Body Scrub uses coarser particles for deeper, firmer buffing on rougher areas. If you want a gentle glow and hydration, choose Body Polish; if you want stronger exfoliation, choose our Body Scrub."
    },
    {
      q: "When should brides, grooms, or wedding guests book a bridal body polish before an event?",
      a: "For best results, book your final pre-wedding body glow spa session 3 to 5 days before your wedding, haldi, or main function so your skin settles and looks naturally radiant in photos. If you are waxing, complete waxing at least 48 hours before your Body Polish—and avoid polishing your hands or feet right before mehendi so the henna stain stays rich."
    },
    {
      q: "Does a Body Polish remove tan or brighten skin? Is it safe for dry, sensitive skin, and does it cover the face?",
      a: "Gentle botanical buffing lifts dull, dry surface layers and mild surface dullness so your skin looks noticeably brighter, fresher, and more even-toned after a single session, especially when sealed with body butter. Because the particles are rounded and ultra-fine, it suits dry and sensitive skin well; however, we strictly avoid the face, neck, and any active skin lesions, cuts, or sunburn."
    },
    {
      q: "Are male and female therapists available, and will I have a private shower?",
      a: "Yes. We have background-verified, certified male and female therapists available, and you may state your preference when booking on WhatsApp. Every Body Polish takes place inside an acoustically isolated private suite with an attached private hot shower, fresh linens, and luxury toiletries."
    },
    {
      q: "How do I book a standalone session, a couples visit, or a Body Polish + full-body massage combo?",
      a: "Simply tap our WhatsApp button or call +91 95503 66963 with your preferred date, time, and whether you want a standalone 30-minute Body Polish, a full-body massage pairing, or a couples suite slot. We are open daily from 10:00 AM to 9:00 PM with ample parking right outside on Doddaballapura Main Road."
    }
  ];

  const whatsappBookingMsg = "Hi Tropical Spa! I would like to book the 30-Min Brightening & Hydrating Body Polish (₹2,600) at your Yelahanka spa. Please share available slots today.";

  return (
    <div>
      <SeoMeta
        title="Body Polish in Yelahanka @ ₹2,600 | Tropical Spa"
        description="Brightening & hydrating 30-min body polish in Yelahanka from ₹2,600. Private suite & hot shower on Doddaballapura Rd for bridal glow. Book on WhatsApp!"
        canonical="https://tropicalspa.in/services/body-polish/"
        schema={pageSchema}
      />

      <div className="page-container">

        {/* 1. Hero Banner */}
        <section className="service-hero-banner" aria-labelledby="bodypolish-h1">
          <div className="service-banner-content">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(158, 184, 117, 0.12)', border: '1px solid rgba(158, 184, 117, 0.25)', borderRadius: '20px', padding: '0.35rem 1rem', marginBottom: '1.2rem', color: 'var(--clr-btn-bg)', fontSize: '0.82rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              ✦ Bridal Glow &amp; Botanical Hydration | Yelahanka
            </div>

            <h1 id="bodypolish-h1" style={{ lineHeight: '1.2', marginBottom: '1.2rem' }}>
              Brightening &amp; Hydrating Body Polish (30 Min) in Yelahanka
            </h1>

            <p className="service-desc" style={{ marginBottom: '1.2rem' }}>
              Planning for a wedding, festive celebration, or simply tired of dull, flaky skin that looks dry no matter how much lotion you apply? Our <strong>body polish in Yelahanka</strong> gently buffs away dryness and leaves your arms, back, shoulders, and legs visibly brighter, silky-smooth, and deeply moisturised—without the sting or redness of harsh scrubbing.
            </p>

            <p className="service-desc" style={{ marginBottom: '1.8rem' }}>
              Performed inside an acoustically isolated private suite with an attached hot shower on Doddaballapura Main Road, every session finishes with a rich shea butter and sweet almond oil moisture lock.
            </p>

            <div className="cta-button-group" style={{ justifyContent: 'flex-start' }}>
              <Button
                href={links.whatsappUrl(whatsappBookingMsg)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ padding: '0.9rem 2.2rem', fontSize: '1.05rem', boxShadow: '0 8px 24px rgba(158, 184, 117, 0.25)' }}
              >
                Book 30-Min Body Polish on WhatsApp (₹2,600)
              </Button>
            </div>
          </div>

          <div className="service-image-holder">
            <picture>
              <source type="image/jpeg" srcSet={polishImg} />
              <img
                src={polishImg}
                alt="Brightening & Hydrating Body Polish with botanical buffing and body butter finish at Tropical Spa Yelahanka"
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

        {/* 2. What to Expect: Your Step-by-Step Body Polish Ritual */}
        <section style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2>What to Expect: Your Step-by-Step Body Polish Ritual</h2>
            <p>Every session unfolds inside a quiet, climate-controlled private suite designed for unhurried comfort and complete privacy:</p>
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

        {/* 3. Transparent Pricing and Duration */}
        <section aria-labelledby="pricing-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="pricing-heading">Transparent Pricing and Duration</h2>
            <p>Checking the <strong>body polish price in Yelahanka for 30 min</strong> should never mean chasing quotes over the phone. Below are our upfront INR rates for both a standalone glow session and popular pre-event massage pairings:</p>
          </div>

          <div className="pricing-table-wrap" style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Service Option</th>
                  <th>Duration</th>
                  <th>Standard Price (INR)</th>
                  <th>First-Visit Price (INR)</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {pricingRows.map((row, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: '700', color: i === 0 ? 'var(--clr-btn-bg)' : 'var(--clr-white)' }}>{row.option}</td>
                    <td>{row.duration}</td>
                    <td style={{ color: 'rgba(255, 255, 255, 0.85)' }}>{row.standard}</td>
                    <td style={{ fontWeight: '700', color: 'var(--clr-btn-bg)' }}>{row.firstVisit}</td>
                    <td style={{ color: 'rgba(255, 255, 255, 0.78)', fontSize: '0.9rem' }}>{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p style={{ textAlign: 'center', color: 'rgba(255, 255, 255, 0.78)', fontSize: '0.92rem', maxWidth: '780px', margin: '0 auto 1.5rem', lineHeight: '1.6' }}>
            <strong>Welcome Offer Rule:</strong> Our ₹1,000 first-time welcome voucher applies strictly to qualifying 60-minute and 90-minute full-body therapies (such as Swedish, Aromatherapy, Balinese, Thai, or Deep Tissue massage). It does not apply to a standalone 30-minute Body Polish. Pairing your Body Polish with any qualifying full-body massage lets you enjoy both deep relaxation and luminous skin while unlocking the full ₹1,000 savings on your first visit.
          </p>

          <div className="cta-button-group" style={{ justifyContent: 'center' }}>
            <Button
              href={links.whatsappUrl(whatsappBookingMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Book Body Polish on WhatsApp &rarr;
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
            <p>Our gentle, hydrating polish suits both women and men who want soft, radiant skin without aggressive abrasion:</p>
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

        {/* 5. Body Polish vs. Body Scrub: Which One Should You Pick? */}
        <section aria-labelledby="comparison-heading" style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2 id="comparison-heading">Body Polish vs. Body Scrub: Which One Should You Pick?</h2>
            <p>Many guests wonder whether a <strong>detan and hydrating body polish for women and men</strong> is the same as a body scrub. Use this quick comparison to pick the right 30-minute ritual:</p>
          </div>

          <div className="pricing-table-wrap" style={{ overflowX: 'auto', marginBottom: '1rem' }}>
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Brightening &amp; Hydrating Body Polish</th>
                  <th>Deep Exfoliating Body Scrub</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: '600', color: 'var(--clr-white)' }}>{row.feature}</td>
                    <td style={{ color: 'var(--clr-btn-bg)', fontWeight: '500' }}>{row.polish}</td>
                    <td style={{ color: 'rgba(255, 255, 255, 0.85)' }}>{row.scrub}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 6. Why Choose Tropical Spa in Yelahanka? */}
        <section style={{ marginBottom: '4.5rem' }}>
          <div className="section-header-center">
            <h2>Why Choose Tropical Spa in Yelahanka?</h2>
            <p>Trusted luxury body polishing near Hebbal and North Bengaluru—with zero parlour rush.</p>
          </div>

          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.07)', borderRadius: '18px', padding: '2rem', marginBottom: '2.5rem', lineHeight: '1.7', color: 'rgba(255, 255, 255, 0.88)' }}>
            <p style={{ marginBottom: '1rem' }}>
              Unlike busy parlours or cramped home setups, every session at Tropical Spa takes place in an <strong>acoustically isolated private suite with an attached hot shower</strong> and fresh luxury toiletries. You are cared for by <strong>background-verified, certified male and female therapists</strong> using gentle botanical ingredients, backed by our <strong>100% money-back satisfaction guarantee</strong>.
            </p>
            <p style={{ margin: 0 }}>
              Conveniently located on Doddaballapura Main Road, next to Nice Mart in Yelahanka (ACSS Complex, 1st Floor), we offer ample highway parking for a stress-free visit. Guests regularly drive in within minutes from Yelahanka New Town, Kogilu Cross, Sahakarnagar, Jakkur, Vidyaranyapura, Hebbal, and Manyata Tech Park. Open daily from 10:00 AM to 9:00 PM.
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

export default BodyPolish;
