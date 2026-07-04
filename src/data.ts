import { ServiceItem, DentistProfile, TestimonialItem, FAQItem, GalleryItem, PricingItem } from './types';

export const CLINIC_INFO = {
  name: 'BrightSmile Dental Care',
  tagline: 'Healthy Smiles Begin Here',
  phone: '+91 98200 12345',
  emergencyPhone: '+91 22 2640 5678',
  email: 'appointments@brightsmiledental.in',
  address: 'Ground Floor, Shanti Enclave, Off Linking Road, Santacruz West, Mumbai, Maharashtra - 400054',
  landmark: 'Opposite National College, Next to Blue Tokai Coffee',
  timings: [
    { days: 'Monday to Saturday', morning: '10:00 AM – 1:30 PM', evening: '4:30 PM – 8:30 PM' },
    { days: 'Sunday', note: '10:00 AM – 1:00 PM (By Appointment Only)' }
  ]
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'general',
    title: 'General Dentistry',
    description: 'Comprehensive dental exams, tooth-colored composite fillings, and diagnostic X-rays using advanced digital imaging that reduces radiation by 80%.',
    iconName: 'Stethoscope',
    priceEstimate: '₹400 - ₹1,500',
    benefits: ['Detailed 17-point oral health screening', 'High-durability tooth-colored restorations', 'Early cavity detection with digital X-rays']
  },
  {
    id: 'cleaning',
    title: 'Advanced Scaling & Polishing',
    description: 'Deep cleaning utilizing state-of-the-art ultrasonic scalers to remove stubborn plaque, tartar, and coffee stains without damaging your tooth enamel.',
    iconName: 'Sparkles',
    priceEstimate: '₹1,000 - ₹2,000',
    benefits: ['Gently removes tobacco and tea stains', 'Improves gum health and prevents bleeding', 'Leaves breath feeling completely fresh']
  },
  {
    id: 'rct',
    title: 'Painless Root Canal Treatment',
    description: 'Single-sitting microscopic RCT performed with automated rotary endodontic systems, ensuring maximum comfort and saving your natural teeth.',
    iconName: 'Shield',
    priceEstimate: '₹3,500 - ₹5,500',
    benefits: ['98% success rate with digital mapping', 'Virtually painless single-visit procedure', 'Preserves the structure of your natural teeth']
  },
  {
    id: 'implants',
    title: 'Premium Dental Implants',
    description: 'Restore missing teeth permanently with biocompatible titanium implants from world-leading Swedish and German systems for a natural feel.',
    iconName: 'Smile',
    priceEstimate: '₹18,500 - ₹35,000',
    benefits: ['Lifetime warranty on selected implants', 'Restores full biting and chewing strength', 'Prevents bone loss in the jawline']
  },
  {
    id: 'braces',
    title: 'Braces & Clear Aligners',
    description: 'Invisible clear aligners and custom metallic/ceramic braces to correct crowded, spaced, or misaligned teeth for teenagers and working professionals.',
    iconName: 'Check',
    priceEstimate: '₹7,500 - ₹35,000',
    benefits: ['Customized 3D digital treatment simulation', 'Almost invisible, highly comfortable aligners', 'Easy-to-clean removable options available']
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry & Veneers',
    description: 'Tailored smile makeovers using ultra-thin porcelain or composite veneers to instantly correct chipped, spaced, or slightly crooked teeth.',
    iconName: 'Heart',
    priceEstimate: '₹5,000 - ₹12,000 per tooth',
    benefits: ['Natural, light-reflecting glass-ceramic', 'Stain-resistant and highly durable material', 'Individually crafted to complement your face shape']
  },
  {
    id: 'whitening',
    title: 'Advanced Teeth Whitening',
    description: 'Get up to 8 shades lighter teeth in just 45 minutes with our clinically proven, laser-activated Zoom Teeth Whitening system with zero sensitivity.',
    iconName: 'Zap',
    priceEstimate: '₹6,500 - ₹9,500',
    benefits: ['Instant results in a single clinic visit', 'Safe formula that protects precious enamel', 'Includes free home-maintenance touch-up kit']
  },
  {
    id: 'pediatric',
    title: "Children's Pediatric Dentistry",
    description: 'A comforting, playful environment for kids. Services include preventive dental sealants, fluoride applications, and cavity prevention counseling.',
    iconName: 'Baby',
    priceEstimate: '₹500 - ₹1,500',
    benefits: ['Child-friendly, anxiety-free approach', 'Strengthens young teeth with fluoride defense', 'Prevents future misalignment with space maintainers']
  }
];

export const DENTISTS: DentistProfile[] = [
  {
    id: 'amit',
    name: 'Dr. Amit Sharma',
    role: 'Chief Orthodontist & Aligner Specialist',
    qualifications: 'MDS (Orthodontics), BDS - Government Dental College, Mumbai',
    experience: '12+ Years of Clinical Excellence',
    introduction: 'Dr. Amit Sharma is a certified Invisalign Provider in Mumbai, specializing in digital orthodontic planning and self-ligating braces. He has successfully transformed over 1,500 smiles, blending biometric technology with classical aesthetic balance.',
    quote: "Every smile has a unique geometric harmony. Our goal is to bring out that natural symmetry comfortably using advanced modern aligner technology.",
    imageUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=600&h=600&q=80',
    specialties: ['Invisalign Clear Aligners', 'Self-Ligating Damon Braces', 'Myofunctional Orthodontics', 'Digital Smile Design']
  },
  {
    id: 'priya',
    name: 'Dr. Priya Patel',
    role: 'Senior Endodontist & Microscopic RCT Expert',
    qualifications: 'MDS (Conservative Dentistry & Endodontics) - KMC Manipal',
    experience: '9+ Years of Clinical Practice',
    introduction: 'Dr. Priya Patel is renowned for her painless single-sitting root canal treatments. She leverages microscopic endodontics to resolve deep-rooted dental pain and infection with exceptional precision and a calming bedside manner.',
    quote: "A lot of people associate dentists with discomfort. My absolute priority is to change that perception by delivering root canal therapy that is entirely relaxed and pain-free.",
    imageUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&h=600&q=80',
    specialties: ['Microscopic Root Canal Therapy', 'Biomimetic Restorations', 'Pediatric Dental Care', 'Laser Dentistry']
  },
  {
    id: 'rajesh',
    name: 'Dr. Rajesh Iyer',
    role: 'Prosthodontist & Implantologist',
    qualifications: 'MDS (Prosthodontics), Fellow in Oral Implantology (ICOI, USA)',
    experience: '15+ Years of Clinical Expertise',
    introduction: 'Dr. Rajesh Iyer specializes in complete mouth reconstructions, dental implants, and premium aesthetic crowns. He has trained extensively in Europe and the USA to master immediate-loading implant systems, providing seamless teeth replacements.',
    quote: "Restoring the ability to chew and smile confidently directly improves a patient's quality of life. We use only premium, biocompatible Swiss-engineered implant systems.",
    imageUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&h=600&q=80',
    specialties: ['Immediate Load Implants', 'Full Mouth Rehabilitation', 'Zirconia Aesthetic Crowns', 'BPS Dentures']
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: '1',
    name: 'Aarav Mehta',
    location: 'Bandra, Mumbai',
    rating: 5,
    treatment: 'Microscopic Root Canal',
    review: 'I was extremely anxious about my root canal treatment due to bad past experiences. However, Dr. Priya Patel made it completely pain-free. She explained every step on the screen. The clinic is incredibly clean, and the staff is highly professional.',
    date: '2 weeks ago'
  },
  {
    id: '2',
    name: 'Meera Deshmukh',
    location: 'Kothrud, Pune',
    rating: 5,
    treatment: 'Clear Aligners',
    review: "Got my clear aligners from BrightSmile. Dr. Amit Sharma explained the entire digital plan beforehand. The progress is exactly as simulated. I love that there are no food restrictions, and no one can tell I'm wearing aligners! Best decision ever.",
    date: '1 month ago'
  },
  {
    id: '3',
    name: 'Rohan Malhotra',
    location: 'South Extension, Delhi',
    rating: 5,
    treatment: 'Zoom Teeth Whitening',
    review: 'Outstanding results! My teeth were heavily stained due to excessive tea and coffee intake. The Zoom Whitening session took just 45 minutes, and the difference is massive. Transparent pricing in Rupees and highly punctual doctor timings.',
    date: '3 weeks ago'
  },
  {
    id: '4',
    name: 'Ananya Sen',
    location: 'Salt Lake, Kolkata',
    rating: 5,
    treatment: 'Pediatric Checkup',
    review: "My 6-year-old daughter was terrified of dental visits. Dr. Priya's gentle and playful technique made her feel so safe that she was actually smiling during the tooth sealing! Genuinely warm family-oriented clinic.",
    date: '2 months ago'
  }
];

export const WHY_CHOOSE_US = [
  {
    title: 'Experienced MDS Dentists',
    description: 'Our treatments are performed exclusively by certified MDS specialists with years of training at premier government and private dental colleges.'
  },
  {
    title: 'Advanced Medical Tech',
    description: 'From 3D digital scanners to microscopic endodontics and ultra-low-radiation digital X-rays, we invest in technology that makes treatments safer and faster.'
  },
  {
    title: 'World-Class Hygiene',
    description: 'We follow strict multi-step autoclaving and chemical sterilization protocols benchmarked to European Class-B standards for 100% patient safety.'
  },
  {
    title: 'Transparent Pricing',
    description: 'No surprises or hidden fees. We provide written, itemized treatment quotes in ₹ and clear breakdowns before starting any dental procedure.'
  },
  {
    title: 'Anxiety-Free Comfort',
    description: 'We provide noise-canceling headphones, soothing acoustic music, soft lighting, and micro-fine painless needles to keep dental anxiety at bay.'
  },
  {
    title: 'Punctual Timings',
    description: 'We value your busy schedule. Our clinic uses digital slot management to ensure waiting times are kept below 10 minutes for pre-booked appointments.'
  },
  {
    title: 'Emergency Care Support',
    description: 'Accidental tooth fractures or unbearable toothaches cannot wait. We offer priority same-day emergency slots to relieve acute dental pain immediately.'
  },
  {
    title: 'Comprehensive Pediatric Care',
    description: 'Special child-friendly treatment methods and preventive procedures designed to give kids a lifetime of positive association with dental hygiene.'
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Premium Patient Reception Lounge',
    category: 'clinic',
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g2',
    title: 'State-of-the-Art Dental Operatory',
    category: 'treatment',
    imageUrl: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g3',
    title: 'Ultra-Hygienic Sterilized Dental Equipment',
    category: 'equipment',
    imageUrl: 'https://images.unsplash.com/photo-1512223792601-592a9809eed4?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g4',
    title: 'Happy Patient Showing Aligned Teeth',
    category: 'smiles',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g5',
    title: 'Modern Clinical Setup',
    category: 'treatment',
    imageUrl: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g6',
    title: 'Radiant, Healthy Male Smile',
    category: 'smiles',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80'
  }
];

export const PRICING: PricingItem[] = [
  {
    category: 'Preventive & General Care',
    treatments: [
      { name: 'Specialist Consultation & Digital X-Ray', price: '₹300', note: 'Includes comprehensive 17-point screen' },
      { name: 'Advanced Scaling & Polishing (Dental Cleaning)', price: '₹1,000', isPopular: true, note: 'Removes stubborn plaque & stains' },
      { name: 'Fluoride Gel Therapy (Kids Preventive)', price: '₹800', note: 'Strengthens young enamel' },
      { name: 'Tooth-Colored Composite Filling', price: '₹1,200', note: 'Per cavity, seamless ceramic matches' }
    ]
  },
  {
    category: 'Advanced Treatments',
    treatments: [
      { name: 'Single-Sitting Microscopic Root Canal (RCT)', price: '₹3,500', isPopular: true, note: 'Rotary endodontic system, painless' },
      { name: 'Metal-Free High-Translucency Zirconia Crown', price: '₹6,500', note: 'Includes 15-year warranty card' },
      { name: 'Biocompatible Titanium Dental Implant', price: '₹18,500', note: 'Includes implant fixture & MDS surgery' }
    ]
  },
  {
    category: 'Cosmetics & Alignment',
    treatments: [
      { name: 'Philips Zoom WhiteSpeed Whitening (In-Office)', price: '₹6,500', note: 'Up to 8 shades lighter, zero pain' },
      { name: 'Traditional Metal Braces (Upper & Lower)', price: '₹7,500', note: 'Strong, effective, highly durable treatment' },
      { name: 'Premium Ceramic Braces (Upper & Lower)', price: '₹11,500', isPopular: true, note: 'Highly aesthetic tooth-colored braces' },
      { name: 'Invisible Clear Aligners (Full Arch)', price: '₹18,000', note: 'Starting price, 0% interest monthly EMI available' }
    ]
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq1',
    category: 'appointments',
    question: 'Do I need to book an appointment, or are walk-ins accepted?',
    answer: 'We highly recommend booking an appointment beforehand to ensure minimal wait times. Pre-booked appointments typically have a wait time of under 10 minutes. However, we always accommodate walk-ins for dental emergencies like severe dental pain, accidental fractures, or continuous bleeding.'
  },
  {
    id: 'faq2',
    category: 'treatments',
    question: 'Are root canals painful at BrightSmile?',
    answer: "No, root canals are completely comfortable. Dr. Priya Patel uses computerized rotary endodontics and micro-needles for anesthetics, ensuring the procedure is virtually painless. Most of our patients describe the sensation as being no different from receiving a standard dental filling."
  },
  {
    id: 'faq3',
    category: 'cosmetic',
    question: 'Is teeth whitening safe for my natural enamel?',
    answer: 'Yes, absolutely. We use the globally recognized Philips Zoom system which has been clinically proven to be safe for enamel. The whitening gel contains protective agents that mineralize and reinforce teeth structure while restoring their natural white brilliance.'
  },
  {
    id: 'faq4',
    category: 'pediatric',
    question: 'At what age should I bring my child for their first visit?',
    answer: 'The Indian Dental Association recommends bringing your child for their first dental screening by their first birthday or when their first tooth erupted. This helps us ensure healthy jaw development and guides you on proper milk tooth cleaning to prevent early cavities.'
  },
  {
    id: 'faq5',
    category: 'pricing',
    question: 'Do you offer monthly payment options (EMIs) for premium braces and aligners?',
    answer: 'Yes, we offer 0% interest monthly installment plans (EMIs) in partnership with leading healthcare financing companies. You can start your clear aligner or braces treatment with a small down payment and pay the remainder over 6 to 12 months with zero hidden surcharges.'
  }
];
