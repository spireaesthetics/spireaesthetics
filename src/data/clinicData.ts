import { ServiceDetail, Testimonial, FaqItem, CareerRole, ClinicLocation } from '../types';

import HERO_IMAGE from '../assets/images/spire_hero_clinic_1785231586687.jpg';
import SKIN_TIGHTENING_IMAGE from '../assets/images/spire_skin_tightening_1785231604288.jpg';
import AGE_SPOTS_IMAGE from '../assets/images/spire_age_spots_1785231619449.jpg';
import ACTINIC_KERATOSES_IMAGE from '../assets/images/spire_actinic_keratoses_1785231636189.jpg';

export { HERO_IMAGE, SKIN_TIGHTENING_IMAGE, AGE_SPOTS_IMAGE, ACTINIC_KERATOSES_IMAGE };

export const CLINIC_LOCATIONS: ClinicLocation[] = [
  {
    name: 'Spire Aesthetics Windsor Clinic',
    address: '14 St Alban’s Street, Royal Windsor',
    city: 'Windsor, Berkshire',
    postcode: 'SL4 1PD',
    phone: '03300 100 092',
    email: 'windsor@spireaesthetics.co.uk',
    hours: 'Mon - Fri: 09:00 - 18:00 | Sat: 10:00 - 16:00',
  },
  {
    name: 'Spire Aesthetics Northampton Clinic',
    address: '8 Billing Road, Cultural Quarter',
    city: 'Northampton',
    postcode: 'NN1 5AW',
    phone: '03300 100 092',
    email: 'northampton@spireaesthetics.co.uk',
    hours: 'Mon - Fri: 09:00 - 18:00 | Sat: By Appointment',
  }
];

export const FEATURED_SERVICES: ServiceDetail[] = [
  {
    id: 'actinic-keratoses',
    title: 'Actinic Keratoses Treatment',
    subtitle: 'Targeted Medical Management & Photodynamic Restoration',
    badge: 'Medical Dermatology',
    shortDescription: 'Specialist medical diagnosis and non-invasive clearance of sun-damaged precancerous skin patches to prevent progression and restore smooth, healthy skin.',
    fullDescription: 'Actinic keratoses (rough, scaly patches caused by cumulative ultraviolet radiation) require expert clinical assessment. Our GMC-registered medical aesthetic practitioners utilise evidence-based treatment protocols—including targeted cryosurgery, prescription topical field treatments, and photodynamic therapy (PDT)—to selectively destroy damaged cells while preserving surrounding healthy tissue.',
    image: ACTINIC_KERATOSES_IMAGE,
    duration: '30 - 60 mins',
    recovery: 'Minimal (3 - 7 days soft redness)',
    resultsLast: 'Long-term with UV protection',
    priceFrom: '£220',
    externalUrl: 'https://spireaesthetics.co.uk/actinic-keratoses/',
    medicalNote: 'All actinic keratoses assessments include a dermoscopic skin check by a qualified clinical practitioner.',
    procedureSteps: [
      {
        title: 'Comprehensive Dermoscopic Mapping',
        desc: 'Detailed examination of lesion depth, boundaries, and skin tissue under polarising dermoscopy.'
      },
      {
        title: 'Selective Targeted Protocol',
        desc: 'Application of clinical-grade cryotherapy or targeted topical photosensitising agents.'
      },
      {
        title: 'Skin Barrier Recovery Treatment',
        desc: 'Soothing post-treatment medical ointment and customized UV protection prescription.'
      }
    ],
    suitableFor: [
      'Rough, dry, or scaly patches on sun-exposed skin (face, scalp, forearms, hands)',
      'Patients seeking preventative dermatological care against skin cell dysplasia',
      'Individuals looking for even skin texture and medical peace of mind'
    ],
    benefits: [
      'GMC / NMC Medical Practitioner Assessment',
      'Minimises risk of squamous cell progression',
      'Targeted precision with minimal scarring risk',
      'Restores soft, healthy skin texture'
    ]
  },
  {
    id: 'age-spots-removal',
    title: 'Age Spots Removal',
    subtitle: 'Precision Pigmentation & Solar Lentigines Clearance',
    badge: 'Advanced Laser & Pigment',
    shortDescription: 'Advanced Q-Switched laser and IPL photorejuvenation designed to eliminate solar lentigines, liver spots, and sun damage for an luminous, even complexion.',
    fullDescription: 'Age spots and stubborn hyperpigmentation develop over time as melanin accumulates in the upper dermal layers. At Spire Aesthetics, we deploy medical-grade IPL and precision laser wavelengths calibrated to shatter localized melanin clusters without harming adjacent skin. Over the days following treatment, the pigmented particles naturally rise and flake away, revealing fresh, uniform skin tone.',
    image: AGE_SPOTS_IMAGE,
    duration: '30 - 45 mins',
    recovery: '2 - 4 days mild darkening before natural exfoliation',
    resultsLast: 'Permanent for treated lesions',
    priceFrom: '£180',
    externalUrl: 'https://spireaesthetics.co.uk/age-spots-removal/',
    medicalNote: 'Lesions are checked prior to treatment to confirm benign solar lentigines before laser application.',
    procedureSteps: [
      {
        title: 'Skin Pigment Diagnostics',
        desc: 'Spectral analysis to evaluate melanin depth and skin fitzpatrick type safety.'
      },
      {
        title: 'Calibrated Photorejuvenation Pulse',
        desc: 'Targeted light energy shatters excess pigment into microscopic particles.'
      },
      {
        title: 'Cooling & Calming Infusion',
        desc: 'Epidermal cooling and botanical peptide application to soothe the skin instantly.'
      }
    ],
    suitableFor: [
      'Sun spots, liver spots, and age-related hyperpigmentation on face, neck, chest, or hands',
      'Uneven skin tone caused by UV exposure',
      'Clients desiring clear, youthful-looking skin without downtime'
    ],
    benefits: [
      'Noticeably clearer skin in 1-3 targeted sessions',
      'Pain-free cooling technology for patient comfort',
      'Customised laser pulse parameters tailored to skin type',
      'Stimulates secondary skin radiance and collagen synthesis'
    ]
  },
  {
    id: 'ultimate-skin-tightening',
    title: 'Ultimate Skin Tightening Treatment',
    subtitle: 'Deep Dermal Remodeling & Non-Surgical Neocollagenesis',
    badge: 'Signature Collagen Lift',
    shortDescription: 'Our flagship combination of Radiofrequency Microneedling and HIFU ultrasound to lift lax skin, redefine contouring, and restore structural firm elasticity.',
    fullDescription: 'The Ultimate Skin Tightening Treatment at Spire Aesthetics combines two gold-standard aesthetic technologies: Radiofrequency (RF) Microneedling and High-Intensity Focused Ultrasound (HIFU). By targeting the deep SMAS layer as well as the superficial dermis, this treatment triggers intense collagen synthesis and elastin contraction, delivering a visible lift, crisp jawline definition, and smoothed fine lines without surgery.',
    image: SKIN_TIGHTENING_IMAGE,
    duration: '60 - 90 mins',
    recovery: '24 - 48 hours subtle warmth or pinkness',
    resultsLast: '12 - 18 months',
    priceFrom: '£350',
    externalUrl: 'https://spireaesthetics.co.uk/ultimate-skin-tightening-treatment/',
    medicalNote: 'Includes pre-treatment topical numbing cream for optimal comfort during energy delivery.',
    procedureSteps: [
      {
        title: 'Facial Contour Mapping',
        desc: 'Assessment of skin elasticity, SMAS layer laxity, and structural treatment zones.'
      },
      {
        title: 'Targeted Thermal Energy Delivery',
        desc: 'Deep ultrasound focus and insulated RF microneedle matrix penetrate exact collagen depths.'
      },
      {
        title: 'Regenerative Post-Care Mask',
        desc: 'Hydrating hyaluronic acid and growth factor serum infusion under LED light.'
      }
    ],
    suitableFor: [
      'Mild-to-moderate skin laxity along jawline, neck, cheeks, and brow',
      'Patients seeking non-surgical face lifting and skin firming',
      'Crepey skin texture needing deep collagen stimulation'
    ],
    benefits: [
      'Non-surgical lifting with zero surgical downtime',
      'Progressive collagen building over 3-6 months',
      'Precise depth control tailored to individual facial anatomy',
      'Immediate tightening feel with long-lasting structural results'
    ]
  }
];

export const WHY_CHOOSE_US = [
  {
    iconName: 'ShieldCheck',
    title: 'GMC & NMC Doctor-Led Excellence',
    desc: 'Every treatment is designed and overseen by GMC-registered medical practitioners with specialist clinical background in medical aesthetics and dermatology.'
  },
  {
    iconName: 'Sparkles',
    title: 'Medically Proven Technologies',
    desc: 'We invest exclusively in CE-marked, FDA-approved medical-grade lasers, RF platforms, and therapeutic protocols backed by clinical peer-reviewed evidence.'
  },
  {
    iconName: 'UserCheck',
    title: 'Bespoke Consultation First',
    desc: 'We never offer one-size-fits-all packages. Every client journey starts with an in-depth dermatological assessment and realistic, honest advice.'
  },
  {
    iconName: 'Award',
    title: 'CQC Regulated Standards',
    desc: 'Our clinics adhere strictly to Care Quality Commission standards, maintaining clinical hygiene, sterile equipment, and rigorous patient safety protocols.'
  },
  {
    iconName: 'HeartHandshake',
    title: 'Natural Aesthetic Harmony',
    desc: 'Our clinical ethos is subtle enhancement—preserving your natural facial character while restoring youthful vitality, skin smoothness, and glow.'
  },
  {
    iconName: 'Clock',
    title: 'Dedicated Post-Care Guarantee',
    desc: 'Your treatment includes comprehensive post-care follow-up consultations, direct practitioner access, and tailored homecare skincare guidance.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    author: 'Victoria Sterling',
    location: 'Windsor, Berkshire',
    rating: 5,
    treatment: 'Actinic Keratoses Treatment',
    date: '12 March 2026',
    verified: true,
    quote: 'The clinical care at Spire Aesthetics was exemplary. Dr. Eleanor thoroughly explained my actinic keratosis condition and guided me through photodynamic treatment. My skin is clear and smooth again.',
    fullStory: 'I had developed several rough, sun-damaged spots on my forehead and nose after years of gardening. I was worried about skin health. The team made me feel completely safe, and within three weeks, the lesions had cleared beautifully.',
    avatarSeed: 'victoria'
  },
  {
    id: '2',
    author: 'Caroline Thorne',
    location: 'Northampton',
    rating: 5,
    treatment: 'Age Spots Removal',
    date: '28 January 2026',
    verified: true,
    quote: 'I had two prominent age spots on my right cheek that concealer could never cover. One session of laser pigment removal at Spire cleared them almost completely!',
    fullStory: 'I was cautious about laser treatments on my face, but the initial consultation put me at ease. The procedure was quick, virtually painless, and the post-treatment flaking was mild. My cheek skin tone looks completely uniform now.',
    avatarSeed: 'caroline'
  },
  {
    id: '3',
    author: 'Gillian Hughes',
    location: 'Beaconsfield',
    rating: 5,
    treatment: 'Ultimate Skin Tightening Treatment',
    date: '14 February 2026',
    verified: true,
    quote: 'The Ultimate Skin Tightening treatment gave my jawline and neck a subtle lift that friends kept commenting on. People said I looked refreshed and well-rested without guessing I had anything done.',
    fullStory: 'I was considering a surgical neck lift, but wanted to try non-invasive options first. The combination of RF microneedling and HIFU exceeded my expectations. Six weeks later, my skin feels significantly firmer and denser.',
    avatarSeed: 'gillian'
  },
  {
    id: '4',
    author: 'Dr. Marcus Vance',
    location: 'Ascot',
    rating: 5,
    treatment: 'Actinic Keratoses Treatment',
    date: '02 April 2026',
    verified: true,
    quote: 'As a medical fellow myself, I appreciate Spire Aesthetics’ uncompromising clinical protocols. Clean, precise, and transparent about outcomes.',
    fullStory: 'Their dermoscopic examination was thorough and professional. The cryotherapy was executed with precision, avoiding unnecessary tissue inflammation.',
    avatarSeed: 'marcus'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'general',
    question: 'Why is a pre-treatment medical consultation mandatory at Spire Aesthetics?',
    answer: 'At Spire Aesthetics, safety and medical integrity are paramount. A consultation allows our GMC-registered doctor or nurse practitioner to inspect your skin, review medical history, perform dermoscopic lesion checks, and design a customized, safe treatment plan suited to your specific skin needs.'
  },
  {
    id: 'faq-2',
    category: 'actinic',
    question: 'How do I know if my skin patch is an Actinic Keratosis?',
    answer: 'Actinic keratoses typically present as rough, dry, scaly, or sandpaper-like patches on sun-exposed skin such as the forehead, cheeks, ears, hands, or scalp. Because they represent precancerous skin changes, our medical team uses dermatoscopy to evaluate lesions and confirm diagnosis prior to treatment.'
  },
  {
    id: 'faq-3',
    category: 'agespots',
    question: 'How many sessions are required for Age Spots Removal?',
    answer: 'Most benign age spots and solar lentigines fade dramatically or disappear completely in 1 to 2 targeted laser/IPL sessions. During your consultation, we evaluate melanin depth to provide an accurate estimate.'
  },
  {
    id: 'faq-4',
    category: 'skintightening',
    question: 'Is the Ultimate Skin Tightening Treatment painful?',
    answer: 'We prioritize patient comfort. Topical prescription numbing cream is applied prior to RF microneedling or HIFU. Most clients describe the sensation as deep, manageable warmth or a faint prickling feeling during energy delivery.'
  },
  {
    id: 'faq-5',
    category: 'skintightening',
    question: 'When will I see results from Skin Tightening?',
    answer: 'You may notice an immediate subtle tightening due to instant collagen fiber contraction. However, the true structural results develop over 8 to 12 weeks as new collagen and elastin fibers are produced.'
  },
  {
    id: 'faq-6',
    category: 'booking',
    question: 'Can I combine multiple treatments in one visit?',
    answer: 'In many cases, yes. However, treatment sequencing is decided during your initial medical consultation to ensure skin healing is not compromised.'
  }
];

export const CAREER_ROLES: CareerRole[] = [
  {
    id: 'nurse-practitioner',
    title: 'Senior Aesthetic Nurse Practitioner (NMC Registered)',
    location: 'Windsor / Northampton',
    type: 'Full-Time / Part-Time',
    department: 'Clinical Care',
    summary: 'We are seeking an experienced NMC-registered Nurse Independent Prescriber with a minimum of 3 years dedicated medical aesthetics experience to deliver skin health treatments and consultations.',
    requirements: [
      'Active NMC registration with valid pin and prescribing qualification (V300)',
      'Proven experience in laser pigmentation, skin tightening, and advanced dermatological consultation',
      'Meticulous clinical note-keeping and commitment to patient safety'
    ]
  },
  {
    id: 'medical-aesthetician',
    title: 'Specialist Medical Aesthetician (Level 4/5)',
    location: 'Windsor Clinic',
    type: 'Full-Time',
    department: 'Skin Therapies',
    summary: 'Join our skin health team delivering energy-based skin tightening, IPL photorejuvenation, and advanced clinical facials under doctor direction.',
    requirements: [
      'NVQ Level 4 or 5 qualification in Advanced Skin Therapies & Laser/Light',
      'Demonstrated expertise in client consultations, skin analysis, and medical skincare regimes',
      'Warm, reassuring manner with exceptional client care standards'
    ]
  },
  {
    id: 'clinic-coordinator',
    title: 'Front of House & Patient Care Coordinator',
    location: 'Northampton Clinic',
    type: 'Full-Time',
    department: 'Patient Relations',
    summary: 'The face of Spire Aesthetics. You will manage patient appointments, front-of-house hospitality, phone enquiries, and clinical scheduling with warmth and professionalism.',
    requirements: [
      'Experience in high-end medical, luxury spa, or private healthcare front-of-house operations',
      'Excellent verbal & written communication skills in professional UK English',
      'Proficiency with clinical booking software and client management platforms'
    ]
  }
];
