export interface FacilityService {
  id: string;
  index: string;
  category: 'strength' | 'personal' | 'yoga' | 'group' | 'spa';
  title: string;
  subtitle: string;
  description: string;
  extendedDescription: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  membershipOption: string;
}

export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
  focusAreas: string[];
  featuredImage?: string;
}

export interface CommunityHighlight {
  id: string;
  category: string;
  title: string;
  description: string;
  scheduleNote: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Interiors & Equipment' | 'Training & Classes' | 'Spa & Recovery' | 'Community & Events';
  caption: string;
  image: string;
  span?: 'wide' | 'tall' | 'standard';
}

export interface MembershipTier {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  includes: string[];
}

export interface ReputationPillar {
  id: string;
  index: string;
  pillar: string;
  headline: string;
  summary: string;
  metricLabel: string;
}

export const CLUB_INFO = {
  name: 'BODYVILLA GYM & SPA',
  shortName: 'BODYVILLA',
  tagline: 'WHERE FITNESS MEETS LIFESTYLE.',
  established: '2018',
  city: 'Moga, Punjab',
  address:
    'Plot No. 25, Improvement Trust, Hardev Nagar, Moga Road, Near 4G Hotel, Moga, Punjab 142001',
  phoneDisplay: '+91 76966 00007',
  phoneHref: 'tel:+917696600007',
  whatsappNumber: '917696600007',
  websiteDisplay: 'www.bodyvilla.in',
  websiteHref: 'https://www.bodyvilla.in',
  instagramHandle: '@bodyvillamoga',
  instagramHref: 'https://www.instagram.com/bodyvillamoga/',
  hours: '5:30 AM – 9:00 PM',
  hoursNote: 'Confirm daily variations directly with the club.',
  googleRating: '4.9',
  googleReviewCount: 175,
  googleReviewsHref:
    'https://www.google.com/maps/search/?api=1&query=BODYVILLA+GYM+%26+SPA+Plot+No.+25+Hardev+Nagar+Moga+Punjab+142001',
  directionsHref:
    'https://www.google.com/maps/dir/?api=1&destination=BODYVILLA+GYM+%26+SPA+Plot+No.+25+Improvement+Trust+Hardev+Nagar+Moga+Road+Moga+Punjab+142001',
  logoPath: '/assets/bv-logo.png',
};

export const IMAGES = {
  heroClub: '/src/assets/images/hero_bodyvilla_club_1797406865467.jpg',
  aboutStudio: '/src/assets/images/about_strength_studio_1797406865034.jpg',
  personalTraining: '/src/assets/images/service_personal_training_1797406866990.jpg',
  yogaWellness: '/src/assets/images/service_yoga_wellness_1797406865768.jpg',
  groupClasses: '/src/assets/images/service_group_classes_1797406865711.jpg',
  spaRecovery: '/src/assets/images/service_spa_recovery_1797406866912.jpg',
};

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Established Since ~2018',
    detail: 'Nearly a decade of trusted fitness leadership and wellness standards in Moga, Punjab.',
  },
  {
    index: '02',
    title: 'Modern Workout Equipment',
    detail: 'Precision-calibrated strength machines, free weights, cardio suites, and functional turf lanes.',
  },
  {
    index: '03',
    title: 'Experienced & Approachable Trainers',
    detail: 'Certified coaches dedicated to proper biomechanics, consistency, and welcoming guidance.',
  },
  {
    index: '04',
    title: 'Spacious Workout Environment',
    detail: 'Generous floor architecture engineered for unobstructed movement, ventilation, and focus.',
  },
  {
    index: '05',
    title: 'Personal Training & Guidance',
    detail: 'Individualized programming, regular fitness assessments, and practical nutrition support.',
  },
  {
    index: '06',
    title: 'Dedicated Spa & Recovery',
    detail: 'Private sauna, steam bath, massage therapy, and restorative relaxation rooms under one roof.',
  },
];

export const FACILITIES_SERVICES: FacilityService[] = [
  {
    id: 'gym-strength',
    index: '01',
    category: 'strength',
    title: 'Gym & Strength Training',
    subtitle: 'Architectural Performance Floor',
    description:
      'Engineered for both dedicated strength athletes and everyday wellness seekers, our main floor combines modern calibrated equipment, dedicated cardio zones, and functional conditioning lanes.',
    extendedDescription:
      'Whether your goal is foundational strength, athletic conditioning, body recomposition, or explosive CrossFit-style metabolic conditioning, BodyVilla provides an uncrowded, meticulously maintained training sanctuary with dedicated stations for free weights, calisthenics, and power workouts.',
    image: IMAGES.aboutStudio,
    imageAlt: 'BodyVilla Gym and Strength Training floor with Olympic platforms and modern equipment',
    highlights: [
      'Modern gym equipment',
      'Strength and conditioning',
      'Cardio training',
      'Weight training',
      'Power workouts',
      'Body transformation programs',
      'Calisthenics',
      'CrossFit-style workouts',
    ],
    membershipOption: 'Gym Membership',
  },
  {
    id: 'personal-training',
    index: '02',
    category: 'personal',
    title: 'Personal Training',
    subtitle: 'Bespoke One-on-One Coaching',
    description:
      'Work side by side with certified personal trainers who design structured, progressive training blocks tailored to your body, schedule, and long-term ambitions.',
    extendedDescription:
      'Every personal training journey begins with a comprehensive movement and fitness assessment. Your dedicated coach builds an individualized workout plan, refines technique on every lift, and aligns sustainable nutrition and diet guidance so progress remains measurable and lasting.',
    image: IMAGES.personalTraining,
    imageAlt: 'Certified personal trainer coaching strength training session at BodyVilla',
    highlights: [
      'Certified personal trainers',
      'Individual workout plans',
      'Fitness assessments',
      'Personal fitness guidance',
      'Nutrition and diet guidance',
    ],
    membershipOption: 'Personal Training',
  },
  {
    id: 'yoga-wellness',
    index: '03',
    category: 'yoga',
    title: 'Yoga & Wellness',
    subtitle: 'Breath, Mobility & Restoration',
    description:
      'Step away from the pace of the city into a calm, softly illuminated studio dedicated to posture, breath control, flexibility, and holistic mental clarity.',
    extendedDescription:
      'Led by experienced instructors, our yoga program spans grounding traditional practices to vigorous Power Yoga flows and supportive group yoga sessions — cultivating mobility, core resilience, and enduring mind-body balance.',
    image: IMAGES.yogaWellness,
    imageAlt: 'Tranquil luxury yoga and wellness studio at BodyVilla',
    highlights: [
      'Traditional Yoga',
      'Power Yoga',
      'Group Yoga sessions',
      'Mind and body wellness',
    ],
    membershipOption: 'Yoga Membership',
  },
  {
    id: 'group-classes',
    index: '04',
    category: 'group',
    title: 'Group & Specialty Classes',
    subtitle: 'Rhythm, Energy & Community',
    description:
      'High-spirited, instructor-led sessions that turn cardiovascular conditioning into a shared celebration of movement for adults and younger members alike.',
    extendedDescription:
      'From spirited Bhangra fitness mornings rooted in Punjabi energy to structured aerobics, functional group circuits, and dedicated kids’ fitness and aerobics, our studio keeps every session engaging, safe, and welcoming.',
    image: IMAGES.groupClasses,
    imageAlt: 'Group fitness and aerobics studio at BodyVilla Gym & Spa',
    highlights: [
      'Aerobics',
      'Bhangra fitness sessions',
      'Kids’ fitness and aerobics',
      'Group workout sessions',
    ],
    membershipOption: 'Group Classes',
  },
  {
    id: 'spa-recovery',
    index: '05',
    category: 'spa',
    title: 'Spa & Recovery',
    subtitle: 'Thermal Sanctuary & Renewal',
    description:
      'True performance requires deliberate recovery. Complete every training cycle in our private thermal suite crafted with warm timber, stone, and restorative therapies.',
    extendedDescription:
      'Designed as a tranquil five-star wellness retreat within BodyVilla, our recovery wing offers traditional dry sauna heat, purifying steam baths, targeted massage sessions, and bespoke spa treatments to restore circulation and calm the nervous system.',
    image: IMAGES.spaRecovery,
    imageAlt: 'Cedarwood sauna and stone steam bath inside BodyVilla Spa Sanctuary',
    highlights: [
      'Sauna',
      'Steam bath',
      'Massage',
      'Spa treatments',
      'Relaxation and recovery facilities',
    ],
    membershipOption: 'Spa & Wellness Packages',
  },
];

export const TRAINER_ROLES: TrainerProfile[] = [
  {
    id: 'coach-strength',
    name: 'Strength & Conditioning Division',
    role: 'Certified Floor & Power Coaches',
    specialty: 'Hypertrophy · Biomechanics · Powerlifting',
    experience: 'Floor Guidance & Form Precision',
    bio: 'Our strength specialists oversee floor safety, progressive overload programming, and CrossFit-style conditioning circuits for beginners and seasoned lifters.',
    focusAreas: ['Barbell & Free Weight Technique', 'Body Transformation Blocks', 'Athletic Conditioning'],
    featuredImage: IMAGES.personalTraining,
  },
  {
    id: 'coach-pt',
    name: 'Personal Coaching & Nutrition Desk',
    role: '1-on-1 Certified Personal Trainers',
    specialty: 'Assessments · Custom Plans · Diet Guidance',
    experience: 'Structured Accountability',
    bio: 'Approachable personal trainers conduct baseline fitness assessments, craft individualized workout routines, and provide practical Indian & balanced nutrition guidance.',
    focusAreas: ['Initial Fitness Assessments', 'Tailored Weekly Splits', 'Sustainable Diet Planning'],
  },
  {
    id: 'coach-yoga',
    name: 'Yoga & Mindful Mobility Faculty',
    role: 'Traditional & Power Yoga Instructors',
    specialty: 'Asana Alignment · Breathwork · Flexibility',
    experience: 'Morning & Evening Batches',
    bio: 'Guiding traditional yoga postures, dynamic power flows, and restorative breathwork to improve joint longevity, posture, and stress resilience.',
    focusAreas: ['Traditional & Power Yoga', 'Group Flow Sessions', 'Post-Lift Mobility'],
  },
  {
    id: 'coach-group',
    name: 'Group Rhythm & Youth Movement Team',
    role: 'Aerobics & Bhangra Fitness Leaders',
    specialty: 'Bhangra Cardio · Aerobics · Kids’ Fitness',
    experience: 'High-Energy Studio Batches',
    bio: 'Bringing infectious warmth and disciplined pacing to Bhangra fitness, full-body aerobics, and confidence-building kids’ fitness and aerobics sessions.',
    focusAreas: ['Bhangra Fitness Choreography', 'Cardio Aerobics', 'Kids’ Coordination & Agility'],
  },
];

export const COMMUNITY_EVENTS: CommunityHighlight[] = [
  {
    id: 'event-workshops',
    category: 'Workshops',
    title: 'Form Clinics & Strength Workshops',
    description:
      'Periodic Saturday coaching clinics covering squat and deadlift mechanics, kettlebell conditioning, and injury-free mobility fundamentals.',
    scheduleNote: 'Announced on @bodyvillamoga',
  },
  {
    id: 'event-bhangra',
    category: 'Community Sessions',
    title: 'Weekend Bhangra & Group Wellness Mornings',
    description:
      'High-spirited community workouts bringing Moga members together for rhythmic cardio, camaraderie, and seasonal wellness celebrations.',
    scheduleNote: 'Open to Members & Guests',
  },
  {
    id: 'event-transformations',
    category: 'Achievements',
    title: 'Member Transformation & Consistency Milestones',
    description:
      'Celebrating real discipline across strength gains, fat-loss journeys, and post-rehabilitation comebacks supported by BodyVilla trainers.',
    scheduleNote: 'Tracked via Assessments',
  },
  {
    id: 'event-guests',
    category: 'Guest Appearances',
    title: 'Athlete Visits & Specialty Seminars',
    description:
      'Inviting visiting fitness athletes, nutrition educators, and wellness practitioners to share practical knowledge with our local community.',
    scheduleNote: 'Club Events Calendar',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'The Main Strength Hall',
    category: 'Interiors & Equipment',
    caption: 'Architectural stone walls, recessed bronze lighting, and calibrated free weights.',
    image: IMAGES.heroClub,
    span: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Conditioning Turf & Olympic Platforms',
    category: 'Interiors & Equipment',
    caption: 'Spacious lifting platforms paired with functional turf lanes and modern machines.',
    image: IMAGES.aboutStudio,
    span: 'standard',
  },
  {
    id: 'gal-3',
    title: 'Dedicated 1-on-1 Coaching',
    category: 'Training & Classes',
    caption: 'Precision barbell guidance and individualized strength progressions.',
    image: IMAGES.personalTraining,
    span: 'standard',
  },
  {
    id: 'gal-4',
    title: 'Mind & Body Yoga Sanctuary',
    category: 'Training & Classes',
    caption: 'Warm walnut acoustics and tranquil cove lighting for Traditional & Power Yoga.',
    image: IMAGES.yogaWellness,
    span: 'standard',
  },
  {
    id: 'gal-5',
    title: 'Group Aerobics & Bhangra Studio',
    category: 'Community & Events',
    caption: 'High-energy group workout sessions, aerobics, and community mornings.',
    image: IMAGES.groupClasses,
    span: 'standard',
  },
  {
    id: 'gal-6',
    title: 'Cedar Sauna & Basalt Steam Suite',
    category: 'Spa & Recovery',
    caption: 'Private thermal recovery and spa treatments designed for deep restoration.',
    image: IMAGES.spaRecovery,
    span: 'wide',
  },
];

export const MEMBERSHIP_OPTIONS: MembershipTier[] = [
  {
    id: 'tier-gym',
    title: 'Gym Membership',
    subtitle: 'Full Performance Floor Access',
    description:
      'Complete access to modern strength equipment, cardio suites, free weights, calisthenics rigs, and CrossFit-style conditioning spaces.',
    includes: [
      'Unisex gym floor access (5:30 AM – 9:00 PM)',
      'Cardio, free weights & strength machines',
      'General floor trainer assistance',
    ],
  },
  {
    id: 'tier-pt',
    title: 'Personal Training',
    subtitle: 'Private Coaching & Diet Guidance',
    description:
      'One-on-one coaching designed around your physiology, transformation timeline, and lifestyle commitments.',
    includes: [
      'Dedicated certified personal trainer',
      'Fitness assessment & custom workout plan',
      'Personalized nutrition & diet guidance',
    ],
  },
  {
    id: 'tier-group',
    title: 'Group Classes',
    subtitle: 'Aerobics, Bhangra & Kids’ Fitness',
    description:
      'Instructor-led studio sessions combining high-energy cardiovascular training with motivating community camaraderie.',
    includes: [
      'Aerobics & group workout sessions',
      'Bhangra fitness sessions',
      'Kids’ fitness & aerobics batches',
    ],
  },
  {
    id: 'tier-yoga',
    title: 'Yoga Membership',
    subtitle: 'Traditional, Power & Group Yoga',
    description:
      'Dedicated access to structured daily yoga sessions centered on strength, breath, alignment, and inner stillness.',
    includes: [
      'Traditional Yoga & Power Yoga sessions',
      'Guided group yoga practice',
      'Mobility & mind-body wellness focus',
    ],
  },
  {
    id: 'tier-spa',
    title: 'Spa & Wellness Packages',
    subtitle: 'Sauna, Steam & Recovery',
    description:
      'Curated recovery access and spa therapies tailored for muscle restoration, relaxation, and holistic renewal.',
    includes: [
      'Sauna & steam bath access',
      'Massage & spa treatment options',
      'Quiet relaxation & recovery suite',
    ],
  },
];

export const REPUTATION_PILLARS: ReputationPillar[] = [
  {
    id: 'rep-1',
    index: '01',
    pillar: 'Equipment & Environment',
    headline: 'Spacious Floor & Modern Machines',
    summary:
      'Recognized across Google reviews for an uncrowded, well-ventilated luxury training environment with maintained modern equipment for strength, cardio, and conditioning.',
    metricLabel: '4.9 ★ Google Rating · 175 Verified Reviews',
  },
  {
    id: 'rep-2',
    index: '02',
    pillar: 'Coaching & Guidance',
    headline: 'Approachable, Knowledgeable Trainers',
    summary:
      'Members consistently highlight attentive floor guidance, structured personal training plans, and supportive instructors across gym, yoga, and group classes.',
    metricLabel: 'Unisex Club · Moga, Punjab',
  },
  {
    id: 'rep-3',
    index: '03',
    pillar: 'Spa & Cleanliness',
    headline: 'Complete Fitness & Recovery Under One Roof',
    summary:
      'From invigorating morning sessions to relaxing sauna, steam bath, and spa recovery, BodyVilla stands apart in Moga for combining rigorous training with five-star hygiene.',
    metricLabel: 'Established ~2018 · Plot No. 25, Hardev Nagar',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLUB_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
