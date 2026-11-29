/**
 * Catchment corridor data for 5 North Bengaluru SEO pages.
 * Source: "North Bengaluru Spa Catchment SEO Blueprint" PDF.
 *
 * Pricing rule:
 *   ₹1,000 first-visit voucher applies ONLY to qualifying therapies:
 *     Swedish ₹1,600 | Aroma ₹1,800 | Thai / Balinese ₹2,000 | Deep Tissue ₹2,100 | Four Hand ₹3,300
 *   Muscle Relaxing Massage stays at its standard ₹2,300 rate (voucherEligible: false).
 */

export const catchmentCorridors = {
  /* ------------------------------------------------------------------ */
  /*  1. Manyata Tech Park, Nagawara & Thanisandra                      */
  /* ------------------------------------------------------------------ */
  'spa-near-manyata-tech-park': {
    slug: 'spa-near-manyata-tech-park',
    titleTag: 'Spa Near Manyata Tech Park & Nagawara | Tropical Spa',
    metaDescription:
      'Post-work spa near Manyata, Nagawara & Thanisandra at Tropical Spa Yelahanka. Deep Tissue from ₹2,100 with ₹1,000 1st-visit voucher & easy parking.',
    h1: 'Body Massage & Wellness Spa Near Manyata Tech Park, Nagawara & Thanisandra',
    tagline: 'Manyata Tech Park Corridor',
    introText:
      'Located at 1st Floor, Building No. 1, ACSS Complex, Doddaballapura Main Rd, next to Nice Mart, Yelahanka, Bengaluru\u00A0-\u00A0560064, Tropical Spa is a direct highway drive north of Manyata Gate\u00A01, Nagawara Junction, and Thanisandra Road. Skip the congested Kalyan Nagar and Hegde Nagar side roads — enjoy transparent first-visit pricing, acoustically isolated private suites with attached hot showers, and ample highway parking right on the Doddaballapura Highway.',
    h2Sections: [
      'Why Manyata & Nagawara Professionals Choose Doddaballapura Main Rd',
      'Top Therapies for Tech-Neck, Desk Posture & Post-Work Recovery',
      'Route Guide from Manyata Gate 1, Nagawara & Thanisandra',
      'Private Attached Showers, Hygiene & ₹1,000 First-Visit Savings',
      'Frequently Asked Questions for Manyata & Thanisandra Guests',
    ],
    featuredServices: [
      {
        title: 'Deep Tissue Massage',
        focus: 'Chronic Pain & Myofascial Relief',
        durations: '60 / 90 Min',
        path: '/services/deep-tissue-massage/',
        desc: 'Firm cross-fiber neuromuscular pressure targeting desk posture strain, stiff shoulders, and deep muscle knots.',
        price: 2100,
        standardPrice: 3100,
        voucherEligible: true,
      },
      {
        title: 'Traditional Thai Massage',
        focus: 'Oil-Free Passive Yoga Stretches',
        durations: '60 / 90 Min',
        path: '/services/traditional-thai-massage/',
        desc: 'Dry acupressure along SEN energy meridians with assisted stretching — no oils, no shower needed.',
        price: 2000,
        standardPrice: 3000,
        voucherEligible: true,
      },
      {
        title: 'Muscle Relaxing Massage',
        focus: 'Post-Workout Recovery',
        durations: '60 / 90 Min',
        path: '/services/muscle-relaxing-massage/',
        desc: 'Targeted soothing bodywork to release lactic acid buildup and relieve physical fatigue from long work hours.',
        price: 2300,
        standardPrice: 2300,
        voucherEligible: false,
      },
      {
        title: 'Back Massage (30 Min)',
        focus: 'Express Desk-Strain Relief',
        durations: '30 Min',
        path: '/services/back-massage/',
        desc: 'Fast, focused relief for upper and lower back pain — perfect for a quick reset after leaving the office.',
        price: null,
        standardPrice: null,
        voucherEligible: false,
      },
    ],
    driveInfo: [
      {
        landmark: 'Manyata Gate 1',
        distance: '10.7 km',
        offPeak: '~25–30 min',
        peak: '~40–55 min',
      },
    ],
    faqs: [
      {
        question: 'Is Tropical Spa located inside Manyata Tech Park or Nagawara?',
        answer:
          'No — Tropical Spa operates exclusively at 1st Floor, ACSS Complex, Doddaballapura Main Rd, next to Nice Mart, Yelahanka (near CRPF Campus), a direct highway drive of 10.7 km (~25–30 min off-peak / ~40–55 min peak) from Manyata Gate 1.',
      },
      {
        question: 'What is the last booking slot for after-work Manyata visitors?',
        answer:
          'We are open daily from 10:00 AM to 9:00 PM; plan to arrive by 7:30 PM for a 60-minute session or 7:00 PM for a 90-minute therapy.',
      },
      {
        question: 'How much does Deep Tissue cost compared to spas near Kalyan Nagar?',
        answer:
          'With our ₹1,000 first-visit welcome voucher, a 60-minute Deep Tissue session is ₹2,100 (standard rate ₹3,100) and Swedish Massage is ₹1,600 (standard rate ₹2,600).',
      },
      {
        question: 'Can I shower after my massage before driving home to Thanisandra?',
        answer:
          'Yes. Every suite is acoustically isolated and includes a private attached hot shower, luxury toiletries, and fresh sterilized towels.',
      },
      {
        question: 'Do you offer an oil-free massage if I want to skip showering?',
        answer:
          'Yes, our 60-minute Traditional Thai Massage (₹2,000 on first visit) is 100% oil-free and performed in loose cotton attire on a cushioned floor mat.',
      },
    ],
    areaServed: [
      'Manyata Tech Park',
      'Nagawara',
      'Thanisandra',
      'Embassy Manyata Business Park',
    ],
    whatsappCta:
      'Hello Tropical Spa! I am visiting from Manyata Tech Park and would like to claim the Rs.1000 voucher.',
    testimonialTitle: 'Real Experiences from Manyata & Nagawara Guests',
    testimonialSubtitle:
      'Hear why IT professionals and tech-park commuters trust Tropical Spa for post-work recovery and expert therapists.',
  },

  /* ------------------------------------------------------------------ */
  /*  2. Sahakaranagar (Sahakarnagar)                                   */
  /* ------------------------------------------------------------------ */
  'spa-near-sahakaranagar': {
    slug: 'spa-near-sahakaranagar',
    titleTag: 'Luxury Spa Near Sahakaranagar, Bengaluru | Tropical Spa',
    metaDescription:
      'Couples & Swedish spa near Sahakarnagar at Tropical Spa Yelahanka. Private shower suites, organic oils, ₹1,000 off 1st visit & highway parking.',
    h1: 'Luxury Day Spa & Couples Retreat Near Sahakaranagar (Sahakarnagar)',
    tagline: 'Sahakaranagar Corridor',
    introText:
      'Located at 1st Floor, Building No. 1, ACSS Complex, Doddaballapura Main Rd, next to Nice Mart, Yelahanka, Bengaluru\u00A0-\u00A0560064, Tropical Spa sits just north of Sahakara Nagar via the Doddaballapura Highway. Avoid narrow F-Block and G-Block residential lanes — enjoy wide highway parking, private acoustically isolated suites with attached hot showers, and transparent first-visit pricing with our ₹1,000 welcome voucher.',
    h2Sections: [
      'A Quiet Highway Sanctuary Minutes from Sahakaranagar',
      'Signature Couples Suites, Swedish & Four-Hand Therapies',
      'Directions from Kodigehalli Gate & Sahakara Nagar Main Rd',
      'Upfront Menu Rates & 100% Money-Back Guarantee',
      'Sahakaranagar Guest FAQs',
    ],
    featuredServices: [
      {
        title: 'VIP Couples & Jacuzzi Retreat',
        focus: 'Side-by-Side Private Experience',
        durations: '90 / 120 Min',
        path: '/services/couples-massage/',
        desc: 'Private couples suite with synchronized bodywork, calming aromatherapy, warm herbal steam, and a hydrotherapy Jacuzzi bath.',
        price: null,
        standardPrice: null,
        voucherEligible: false,
      },
      {
        title: 'Classic Swedish Therapy',
        focus: 'Full Body Stress Relaxation',
        durations: '60 / 90 Min',
        path: '/services/swedish-massage/',
        desc: 'Effleurage gliding strokes using warm botanical oils to melt away everyday work stress and physical exhaustion.',
        price: 1600,
        standardPrice: 2600,
        voucherEligible: true,
      },
      {
        title: 'Four Hand Massage',
        focus: 'VIP Luxury Synchronized Therapy',
        durations: '60 / 90 Min',
        path: '/services/four-hand-massage/',
        desc: 'Two certified therapists working in flawless unison for ultimate sensory immersion and profound relaxation.',
        price: 3300,
        standardPrice: 4300,
        voucherEligible: true,
      },
      {
        title: 'Balinese Massage',
        focus: 'Traditional Indonesian Healing',
        durations: '60 / 90 Min',
        path: '/services/balinese-massage/',
        desc: 'Indonesian healing ritual combining gentle stretching, acupressure rolling, and scented exotic floral oils.',
        price: 2000,
        standardPrice: 3000,
        voucherEligible: true,
      },
    ],
    driveInfo: [
      {
        landmark: 'Kodigehalli Gate',
        distance: '8.1 km',
        offPeak: '~20–25 min',
        peak: '~35–45 min',
      },
    ],
    faqs: [
      {
        question:
          'Where is Tropical Spa located relative to Sahakaranagar / Sahakarnagar?',
        answer:
          'We are located just north of Sahakara Nagar at 1st Floor, ACSS Complex, Doddaballapura Main Rd, next to Nice Mart, Yelahanka (near CRPF Campus), just 8.1 km (~20–25 min off-peak / ~35–45 min peak) from Kodigehalli Gate.',
      },
      {
        question:
          'Do you have private couples suites with steam and hydrotherapy?',
        answer:
          'Yes, our VIP Couples Retreat includes an acoustically isolated double suite, two dedicated master therapists, warm herbal steam, and a hydrotherapy Jacuzzi bath.',
      },
      {
        question:
          'Is parking easier at ACSS Complex than inside Sahakaranagar?',
        answer:
          'Yes, our complex sits directly on the wide Doddaballapura Highway with ample guest parking.',
      },
      {
        question:
          'What are your starting prices for Sahakaranagar residents?',
        answer:
          'First-time guests receive ₹1,000 off qualifying full-body massages — bringing 60-minute Swedish to ₹1,600, Aroma Therapy to ₹1,800, and Balinese or Thai to ₹2,000.',
      },
      {
        question:
          'How do you ensure privacy and hygiene for women and couples?',
        answer:
          'Every room features an attached hot shower, strict international draping standards, certified background-verified therapists, and a 100% money-back satisfaction guarantee.',
      },
    ],
    areaServed: [
      'Sahakaranagar',
      'Sahakarnagar',
      'Sahakara Nagar',
      'Kodigehalli',
      'Amrutahalli',
    ],
    whatsappCta:
      'Hello Tropical Spa! I am booking from Sahakaranagar and would like to claim the Rs.1000 voucher.',
    testimonialTitle: 'Real Experiences from Sahakaranagar Guests',
    testimonialSubtitle:
      'Read why families and couples from Sahakara Nagar trust Tropical Spa for privacy, hygiene, and transparent pricing.',
  },

  /* ------------------------------------------------------------------ */
  /*  3. Hebbal & Jakkur                                                */
  /* ------------------------------------------------------------------ */
  'spa-near-hebbal-jakkur': {
    slug: 'spa-near-hebbal-jakkur',
    titleTag: 'Body Massage & Spa Near Hebbal & Jakkur | Tropical Spa',
    metaDescription:
      'Spa near Hebbal & Jakkur at Tropical Spa Yelahanka. Certified Thai, Deep Tissue & Couples suites with attached showers, ₹1,000 voucher & parking.',
    h1: 'Body Massage & Luxury Spa Near Hebbal & Jakkur',
    tagline: 'Hebbal & Jakkur Corridor',
    introText:
      'Located at 1st Floor, Building No. 1, ACSS Complex, Doddaballapura Main Rd, next to Nice Mart, Yelahanka, Bengaluru\u00A0-\u00A0560064, Tropical Spa is just north of the Hebbal Flyover and Jakkur Aerodrome along NH44. Drive counter-flow away from city-bound Bellary Road congestion, enjoy transparent pricing, and walk into an acoustically isolated private suite — open all 7 days from 10 AM to 9 PM, including Tuesdays.',
    h2Sections: [
      'Open All 7 Days Just North of Hebbal Flyover & Jakkur',
      'Targeted Muscle Relief & Luxury Retreats for Hebbal & Jakkur',
      'Route Guide from Esteem Mall Hebbal & Jakkur Aerodrome',
      '100% Organic Oils, Hospital-Grade Hygiene & Welcome Beverages',
      'Hebbal & Jakkur Visitor FAQs',
    ],
    featuredServices: [
      {
        title: 'Deep Tissue Massage',
        focus: 'Chronic Pain & Myofascial Relief',
        durations: '60 / 90 Min',
        path: '/services/deep-tissue-massage/',
        desc: 'Firm cross-fiber neuromuscular pressure targeting desk posture strain, stiff shoulders, and deep muscle knots.',
        price: 2100,
        standardPrice: 3100,
        voucherEligible: true,
      },
      {
        title: 'Aroma Therapy Massage',
        focus: 'Sensory Holistic Healing',
        durations: '60 / 90 Min',
        path: '/services/aromatherapy-massage/',
        desc: 'Harmonize mind and body with 100% pure organic essential botanical oils customized to your sensory profile.',
        price: 1800,
        standardPrice: 2800,
        voucherEligible: true,
      },
      {
        title: 'VIP Couples & Jacuzzi Retreat',
        focus: 'Side-by-Side Private Experience',
        durations: '90 / 120 Min',
        path: '/services/couples-massage/',
        desc: 'Private couples suite with synchronized bodywork, calming aromatherapy, warm herbal steam, and a hydrotherapy Jacuzzi bath.',
        price: null,
        standardPrice: null,
        voucherEligible: false,
      },
      {
        title: 'Balinese Massage',
        focus: 'Traditional Indonesian Healing',
        durations: '60 / 90 Min',
        path: '/services/balinese-massage/',
        desc: 'Indonesian healing ritual combining gentle stretching, acupressure rolling, and scented exotic floral oils.',
        price: 2000,
        standardPrice: 3000,
        voucherEligible: true,
      },
    ],
    driveInfo: [
      {
        landmark: 'Esteem Mall Hebbal',
        distance: '9.4 km',
        offPeak: '~20–25 min',
        peak: '~35–50 min',
      },
      {
        landmark: 'Jakkur Aerodrome',
        distance: '5.2 km',
        offPeak: '~12–15 min',
        peak: '~20–30 min',
      },
    ],
    faqs: [
      {
        question:
          'How do I reach Tropical Spa from Esteem Mall Hebbal or Jakkur Aerodrome?',
        answer:
          'Travel north along NH44 into Yelahanka and turn onto Doddaballapura Main Rd; ACSS Complex is on the 1st floor next to Nice Mart (near CRPF Campus) — 9.4 km (~20–25 min off-peak / ~35–50 min peak) from Esteem Mall Hebbal and 5.2 km (~12–15 min off-peak / ~20–30 min peak) from Jakkur Aerodrome.',
      },
      {
        question: 'Are you open on Tuesdays and weekends?',
        answer:
          'Yes, unlike some Bellary Road spas that close on Tuesdays, Tropical Spa is open daily — including Tuesdays and Sundays — from 10:00 AM to 9:00 PM.',
      },
      {
        question:
          'Why drive north to Yelahanka instead of heading toward Kalyan Nagar from Hebbal?',
        answer:
          'Heading north avoids city-bound Ring Road traffic, provides easy highway parking, and offers 60-minute Deep Tissue at ₹2,100 on your first visit versus ₹2,799 published at Kalyan Nagar spas.',
      },
      {
        question: 'Are your oils and linens safe for sensitive skin?',
        answer:
          'We exclusively use 100% pure cold-pressed botanical and organic essential oils with sterilized linens prepared fresh for every guest.',
      },
      {
        question:
          'Do you offer a satisfaction guarantee for first-time guests?',
        answer:
          'Yes, every session includes complimentary welcome drinks, hot/cold towels, herbal tea, and our 100% money-back satisfaction guarantee.',
      },
    ],
    areaServed: [
      'Hebbal',
      'Jakkur',
      'Hebbal Kempapura',
      'Kirloskar Business Park',
      'Esteem Mall Hebbal',
    ],
    whatsappCta:
      'Hello Tropical Spa! I am coming from Hebbal and Jakkur and want to claim the Rs.1000 voucher.',
    testimonialTitle: 'Real Experiences from Hebbal & Jakkur Guests',
    testimonialSubtitle:
      'Hear why villa and apartment residents near Hebbal Lake and Jakkur trust Tropical Spa for expert bodywork and 7-day availability.',
  },

  /* ------------------------------------------------------------------ */
  /*  4. Vidyaranyapura & BEL Circle                                    */
  /* ------------------------------------------------------------------ */
  'spa-near-vidyaranyapura': {
    slug: 'spa-near-vidyaranyapura',
    titleTag: 'Spa Near Vidyaranyapura & BEL Circle | Tropical Spa',
    metaDescription:
      'Premium massage near Vidyaranyapura & BEL Circle at Tropical Spa Yelahanka. Swedish from ₹1,600 with ₹1,000 1st-visit voucher & private suites.',
    h1: 'Authentic Body Massage & Spa Near Vidyaranyapura & BEL Circle',
    tagline: 'Vidyaranyapura & BEL Circle Corridor',
    introText:
      'Located at 1st Floor, Building No. 1, ACSS Complex, Doddaballapura Main Rd, next to Nice Mart, Yelahanka, Bengaluru\u00A0-\u00A0560064, Tropical Spa sits just across Yelahanka New Town from Vidyaranyapura and BEL Circle. Reach us via MS Palya without crossing Bellary Road — enjoy easy 1st-floor highway access, background-verified certified therapists, cold-pressed organic oils, and a 100% money-back satisfaction guarantee.',
    h2Sections: [
      'North-West Bengaluru\'s Trusted Wellness Sanctuary on Doddaballapura Rd',
      'Restorative Full-Body Massages & Express 30-Minute Therapies',
      'Quickest Route from BEL Circle & Vidyaranyapura',
      'Transparent Packages & ₹1,000 Welcome Voucher',
      'Vidyaranyapura & BEL Circle Guest FAQs',
    ],
    featuredServices: [
      {
        title: 'Classic Swedish Therapy',
        focus: 'Full Body Stress Relaxation',
        durations: '60 / 90 Min',
        path: '/services/swedish-massage/',
        desc: 'Effleurage gliding strokes using warm botanical oils to melt away everyday stress and physical exhaustion.',
        price: 1600,
        standardPrice: 2600,
        voucherEligible: true,
      },
      {
        title: 'Aroma Therapy Massage',
        focus: 'Sensory Holistic Healing',
        durations: '60 / 90 Min',
        path: '/services/aromatherapy-massage/',
        desc: 'Harmonize mind and body with 100% pure organic essential botanical oils customized to your sensory profile.',
        price: 1800,
        standardPrice: 2800,
        voucherEligible: true,
      },
      {
        title: 'Traditional Thai Massage',
        focus: 'Oil-Free Passive Yoga Stretches',
        durations: '60 / 90 Min',
        path: '/services/traditional-thai-massage/',
        desc: 'Dry acupressure along SEN energy meridians with assisted stretching to restore complete joint mobility.',
        price: 2000,
        standardPrice: 3000,
        voucherEligible: true,
      },
      {
        title: 'Complete Menu & Packages',
        focus: 'All 15 Therapies + 30-Min Options',
        durations: '30 / 60 / 90 Min',
        path: '/pricing/',
        desc: 'Explore our full therapy menu including targeted 30-minute Back Massage, Feet Reflexology, Body Polish, and Body Scrub.',
        price: null,
        standardPrice: null,
        voucherEligible: false,
      },
    ],
    driveInfo: [
      {
        landmark: 'BEL Circle',
        distance: '9.6 km',
        offPeak: '~20–25 min',
        peak: '~35–45 min',
      },
    ],
    faqs: [
      {
        question:
          'How close is Tropical Spa to Vidyaranyapura and BEL Circle?',
        answer:
          'Tropical Spa sits just across Yelahanka New Town on Doddaballapura Main Rd (1st Floor, ACSS Complex, next to Nice Mart, near CRPF Campus), 9.6 km (~20–25 min off-peak / ~35–45 min peak) from BEL Circle.',
      },
      {
        question:
          'Is Tropical Spa suitable for first-time visitors and families?',
        answer:
          'Yes. We enforce strict international modesty draping protocols, employ background-verified certified therapists, and house every session in an acoustically isolated private suite with an attached shower.',
      },
      {
        question:
          'Can I book a shorter 30-minute session for back or foot pain?',
        answer:
          'Yes, alongside 60- and 90-minute full-body massages, our menu includes targeted 30-minute Back Massage, Feet Massage, Body Polish, Body Scrub, Hot Stone, and Cupping options.',
      },
      {
        question:
          'Do I have to navigate steep high-rise floors to reach the spa?',
        answer:
          'No, our sanctuary occupies the 1st Floor of ACSS Complex directly off Doddaballapura Main Road, with easy parking.',
      },
      {
        question:
          'How does the ₹1,000 voucher apply for Vidyaranyapura residents?',
        answer:
          'First-time guests receive ₹1,000 off qualifying 60- and 90-minute full-body therapies — bringing 60-minute Swedish to ₹1,600 and Thai or Balinese to ₹2,000.',
      },
    ],
    areaServed: [
      'Vidyaranyapura',
      'BEL Circle',
      'MS Palya',
      'Yelahanka New Town',
    ],
    whatsappCta:
      'Hello Tropical Spa! I am visiting from Vidyaranyapura and would like to claim the Rs.1000 voucher.',
    testimonialTitle: 'Real Experiences from Vidyaranyapura & BEL Circle Guests',
    testimonialSubtitle:
      'Read why families and first-time spa-goers from the western corridor trust Tropical Spa for clean, reliable wellness.',
  },

  /* ------------------------------------------------------------------ */
  /*  5. Airport Road (NH44), Kogilu & Bagalur                          */
  /* ------------------------------------------------------------------ */
  'spa-near-airport-road-kogilu': {
    slug: 'spa-near-airport-road-kogilu',
    titleTag: 'Spa Near Airport Rd, Kogilu & Bagalur | Tropical Spa',
    metaDescription:
      'Reset off Airport Rd (NH44), Kogilu & Bagalur at Tropical Spa Yelahanka. Jet-lag Balinese, Thai & Foot therapies with ₹1,000 off & easy parking.',
    h1: 'Wellness Spa Near Airport Road (NH44), Kogilu & Bagalur',
    tagline: 'Airport Road & Kogilu Corridor',
    introText:
      'Located at 1st Floor, Building No. 1, ACSS Complex, Doddaballapura Main Rd, next to Nice Mart, Yelahanka, Bengaluru\u00A0-\u00A0560064, Tropical Spa is just 3.7 km (~12–16 min off-peak) from Kogilu Cross — your closest luxury spa whether you are heading to or from Kempegowda International Airport on NH44. Decompress in an acoustically isolated private suite with an attached hot shower, luxury toiletries, complimentary herbal tea, and ample highway parking.',
    h2Sections: [
      'Just 3.7 km (~12–16 min off-peak) from Kogilu Cross: Your Pre- or Post-Flight Reset',
      'Traveler Recovery: Balinese, Thai Stretching & Foot Reflexology',
      'Directions from NH44, Kogilu Cross & Bagalur Cross',
      'Private Hot Showers, Herbal Tea & Safe Highway Parking',
      'Airport Road & Kogilu Guest FAQs',
    ],
    featuredServices: [
      {
        title: 'Balinese Massage',
        focus: 'Jet-Lag & Travel Recovery',
        durations: '60 / 90 Min',
        path: '/services/balinese-massage/',
        desc: 'Warm aromatic oils with gentle acupressure — ideal for relieving jet lag and travel fatigue before or after a flight.',
        price: 2000,
        standardPrice: 3000,
        voucherEligible: true,
      },
      {
        title: 'Traditional Thai Massage',
        focus: 'Oil-Free Stretching for Stiff Legs',
        durations: '60 / 90 Min',
        path: '/services/traditional-thai-massage/',
        desc: 'Oil-free assisted stretching to restore joint mobility and relieve cramped legs from long flights or drives.',
        price: 2000,
        standardPrice: 3000,
        voucherEligible: true,
      },
      {
        title: 'Aroma Therapy Massage',
        focus: 'Sensory Holistic Healing',
        durations: '60 / 90 Min',
        path: '/services/aromatherapy-massage/',
        desc: 'Harmonize mind and body with 100% pure organic essential botanical oils — perfect for complete travel decompression.',
        price: 1800,
        standardPrice: 2800,
        voucherEligible: true,
      },
      {
        title: 'Feet Massage & Reflexology',
        focus: 'Quick Traveler Foot Recovery',
        durations: '30 Min',
        path: '/services/feet-massage/',
        desc: 'Acupressure foot reflexology revitalizing tired feet and improving whole-body equilibrium after hours in transit.',
        price: null,
        standardPrice: null,
        voucherEligible: false,
      },
    ],
    driveInfo: [
      {
        landmark: 'Kogilu Cross',
        distance: '3.7 km',
        offPeak: '~12–16 min',
        peak: '~20–30 min',
      },
      {
        landmark: 'Bagalur Cross',
        distance: '10.8 km',
        offPeak: '~20–25 min',
        peak: '~30–45 min',
      },
    ],
    faqs: [
      {
        question:
          'How far is Tropical Spa from Kogilu, Bagalur Cross, and NH44 Airport Road?',
        answer:
          'Our ACSS Complex centre on Doddaballapura Main Rd, next to Nice Mart (near CRPF Campus) is 3.7 km (~12–16 min off-peak / ~20–30 min peak) from Kogilu Cross and 10.8 km (~20–25 min off-peak / ~30–45 min peak) from Bagalur Cross.',
      },
      {
        question:
          'Can I shower and freshen up right before or after a flight?',
        answer:
          'Yes. Every suite includes a private attached hot shower, luxury toiletries, hot/cold towels, and complimentary herbal tea so travelers can decompress comfortably.',
      },
      {
        question:
          'Which therapy works best for jet lag and travel stiffness?',
        answer:
          'Our Balinese Massage (₹2,000 first visit) pairs warm aromatic oils with gentle acupressure, while oil-free Traditional Thai Massage (₹2,000 first visit) uses assisted stretching to restore joint mobility.',
      },
      {
        question:
          'Is parking convenient for airport cabs or personal SUVs?',
        answer:
          'Yes, ACSS Complex sits directly on the Doddaballapura Highway with ample guest parking space.',
      },
      {
        question: 'Are you open on weekends and Sundays for travelers?',
        answer:
          'Yes, Tropical Spa is open daily from 10:00 AM to 9:00 PM; reserve via WhatsApp beforehand so your private suite is ready on arrival.',
      },
    ],
    areaServed: [
      'Airport Road',
      'NH44',
      'Kogilu',
      'Bagalur',
      'Allalasandra',
      'Bagalur Cross',
    ],
    whatsappCta:
      'Hello Tropical Spa! I am coming from Airport Road and Kogilu and want to claim the Rs.1000 voucher.',
    testimonialTitle: 'Real Experiences from Airport Road & Kogilu Guests',
    testimonialSubtitle:
      'Hear why frequent flyers, cabin crew, and Kogilu residents trust Tropical Spa for pre- and post-flight recovery.',
  },
};

/** Ordered list of all catchment slugs for iterating in footers, sitemaps, etc. */
export const catchmentSlugs = Object.keys(catchmentCorridors);

/** Short display labels for footer / cross-link blocks */
export const catchmentNavLinks = [
  { to: '/locations/spa-near-manyata-tech-park/', label: 'Near Manyata Tech Park' },
  { to: '/locations/spa-near-sahakaranagar/', label: 'Near Sahakaranagar' },
  { to: '/locations/spa-near-hebbal-jakkur/', label: 'Near Hebbal & Jakkur' },
  { to: '/locations/spa-near-vidyaranyapura/', label: 'Near Vidyaranyapura' },
  { to: '/locations/spa-near-airport-road-kogilu/', label: 'Near Airport Road & Kogilu' },
];
