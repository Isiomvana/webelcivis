export type AreaOfInterest =
  | 'Autism Support'
  | 'ADHD & Focus'
  | 'Intellectual Disability / IEP'
  | 'General Assessment';

export type SupportGuideTabId = 'autism' | 'adhd' | 'intellectual';

// Easy-to-replace media asset paths
export const HERO_PRIMARY_IMAGE_URL =
  '/assets/aistudio/Meta_AI_AQObsZezJLPhR2sqy174I9Tg-Q_SoFz7IJKRtkFVrHfvj7zTmnxOt8Vjtny34e377NpuqPV_tvaTA8yee-0qsugw_20261203_113948_d031ba49.jpg';
export const HERO_SECONDARY_IMAGE_URL =
  '/assets/aistudio/Meta_AI_AQOXHPnzokZogyEkVey5rrvqG9jnwr_vz2sC10z-8uMjEvhsyfEaMmIAoFjbWMKUTGlqR3MctSF5MPT1vUL5CVII_20261203_113705_c2ee4623.jpg';
export const FOUNDER_PORTRAIT_URL =
  '/src/assets/images/founder_portrait_studio_1796681110478.jpg';

export const PRACTICE_INFO = {
  brandName: 'ELCIVIS',
  fullName: 'ELCIVIS Child Development & Learning Support',
  tagline: 'Every child. A pathway to progress.',
  registration: 'BN 9908998',
  address: 'Flat B115, School of Nursing Road, Ibadan, Oyo State, Nigeria',
  cityRegion: 'Ibadan, Nigeria',
  phoneDisplay: '08066845767',
  phoneTel: '+2348066845767',
  whatsappNumber: '2348066845767',
  email: 'isiomvana@gmail.com',
  directWhatsAppUrl:
    'https://wa.me/2348066845767?text=Hello%20ELCIVIS%2C%20I%20would%20like%20to%20inquire%20about%20child%20development%20and%20learning%20support.',
} as const;

export const NAV_LINKS = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Services', href: '#services' },
  { label: 'About the Founder', href: '#founder' },
  { label: 'Support Guide', href: '#support-guide' },
  { label: 'Contact', href: '#contact' },
] as const;

export interface PhilosophyCommitment {
  id: 'open-pages' | 'caring-embrace' | 'central-child' | 'upward-pathway';
  symbolLabel: string;
  title: string;
  description: string;
}

export const PHILOSOPHY_COMMITMENTS: PhilosophyCommitment[] = [
  {
    id: 'open-pages',
    symbolLabel: 'Open Pages',
    title: 'Accessible Knowledge',
    description:
      'Tailored learning strategies designed around how your child naturally processes the world.',
  },
  {
    id: 'caring-embrace',
    symbolLabel: 'Caring Embrace',
    title: 'A Safe Space to Grow',
    description:
      'A calm, judgment-free environment supporting both child and family.',
  },
  {
    id: 'central-child',
    symbolLabel: 'The Central Child',
    title: 'Strength-Based Care',
    description:
      'Individualized Education Programs (IEPs) built around each child’s unique abilities, never a rigid template.',
  },
  {
    id: 'upward-pathway',
    symbolLabel: 'Upward Pathway',
    title: 'Progress at Their Pace',
    description:
      'Celebrating functional, incremental milestones toward independence and confidence.',
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  focusPoints: string[];
  accent: 'sage' | 'terracotta';
  areaOfInterest: AreaOfInterest;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Individualized Education Programs (IEPs)',
    description:
      'Structured, goal-oriented learning plans tailored to your child’s cognitive and developmental profile.',
    focusPoints: [
      'Baseline developmental & learning assessment',
      'Clear, measurable short- and long-term milestones',
      'Coordinated parent and school progress reviews',
    ],
    accent: 'sage',
    areaOfInterest: 'Intellectual Disability / IEP',
  },
  {
    number: '02',
    title: 'Autism Spectrum Support (ASD)',
    description:
      'Functional communication systems, visual schedules, sensory-aware learning, and social interaction coaching.',
    focusPoints: [
      'Visual communication boards & daily routine schedules',
      'Sensory-conscious classroom and home adaptations',
      'Guided play, turn-taking, and social connection skills',
    ],
    accent: 'terracotta',
    areaOfInterest: 'Autism Support',
  },
  {
    number: '03',
    title: 'ADHD & Executive Function Support',
    description:
      'Focus-building routines, behavioral scaffolding, task-initiation strategies, and classroom readiness.',
    focusPoints: [
      'Chunked learning blocks and visual timers',
      'Positive behavioral scaffolding and emotional regulation',
      'Homework structure and classroom transition readiness',
    ],
    accent: 'terracotta',
    areaOfInterest: 'ADHD & Focus',
  },
  {
    number: '04',
    title: 'Intellectual & Developmental Disability Support',
    description:
      'Foundational literacy/numeracy, adaptive life skills, and community & school reintegration.',
    focusPoints: [
      'Step-by-step foundational reading and numeracy tools',
      'Daily living, self-care, and independence routines',
      'Supportive school placement and teacher collaboration',
    ],
    accent: 'sage',
    areaOfInterest: 'Intellectual Disability / IEP',
  },
];

export interface SupportGuideTip {
  number: string;
  title: string;
  detail: string;
}

export interface SupportGuideTrack {
  id: SupportGuideTabId;
  tabLabel: string;
  shortLabel: string;
  summary: string;
  tips: SupportGuideTip[];
  recommendedPathwayTitle: string;
  recommendedPathwaySummary: string;
  firstSteps: string[];
  contactTopic: AreaOfInterest;
  prefillMessage: string;
}

export const SUPPORT_GUIDE_TRACKS: Record<SupportGuideTabId, SupportGuideTrack> = {
  autism: {
    id: 'autism',
    tabLabel: 'Autism & Communication',
    shortLabel: 'Autism & Communication',
    summary:
      'Predictable visual structure and gentle communication cues reduce daily overwhelm and invite meaningful connection.',
    tips: [
      {
        number: '01',
        title: 'Use a simple “First–Then” visual card',
        detail:
          'Show two clear pictures or drawn icons side-by-side (e.g., First: put on shoes, Then: play with blocks) to ease transitions without raised voices.',
      },
      {
        number: '02',
        title: 'Pause and honor every communication attempt',
        detail:
          'Whether your child points, hands you an object, gestures, or vocalizes, pause 5 seconds, name the item warmly, and respond consistently.',
      },
      {
        number: '03',
        title: 'Create a calm sensory corner at home',
        detail:
          'Set aside one quiet spot with soft lighting and familiar comforting items where your child can decompress before overwhelm builds.',
      },
    ],
    recommendedPathwayTitle: 'Autism Communication & Sensory Profile Assessment',
    recommendedPathwaySummary:
      'We begin with a relaxed, child-led observation session alongside parents to map communication strengths, sensory triggers, and realistic home-school goals.',
    firstSteps: [
      '60-minute parent intake & gentle child observation',
      'Custom visual schedule & communication toolkit',
      'Weekly 1-on-1 intervention with parent coaching',
    ],
    contactTopic: 'Autism Support',
    prefillMessage:
      'Hello, I reviewed the Autism & Communication support guide and would like to discuss a communication and sensory assessment for my child.',
  },
  adhd: {
    id: 'adhd',
    tabLabel: 'ADHD & Focus',
    shortLabel: 'ADHD & Focus',
    summary:
      'Children with attention differences thrive when big tasks are broken into visible, achievable micro-steps paired with movement.',
    tips: [
      {
        number: '01',
        title: 'Break homework into 10-minute focus sprints',
        detail:
          'Use a visible kitchen or sand timer for short work bursts followed by a 3-minute movement break, praising effort right at the finish.',
      },
      {
        number: '02',
        title: 'Give one clear, concrete instruction at a time',
        detail:
          'Make gentle eye contact and state a single action (“Put your notebook on the table”) rather than chaining three requests together.',
      },
      {
        number: '03',
        title: 'Anchor daily routines to a visual checklist',
        detail:
          'Post a 4-step morning or bedtime chart where your child can tick off each finished item—building ownership and task initiation.',
      },
    ],
    recommendedPathwayTitle: 'Executive Function & Classroom Readiness Plan',
    recommendedPathwaySummary:
      'Our specialist evaluates attention patterns, task-initiation hurdles, and study habits to design structured behavioral scaffolding that works at home and in school.',
    firstSteps: [
      'Attention, focus & learning routine evaluation',
      'Personalized home-study & behavioral scaffold plan',
      'Teacher alignment guide for classroom continuity',
    ],
    contactTopic: 'ADHD & Focus',
    prefillMessage:
      'Hello, I reviewed the ADHD & Focus support guide and would like to discuss focus routines and executive function support for my child.',
  },
  intellectual: {
    id: 'intellectual',
    tabLabel: 'Intellectual & Learning Support',
    shortLabel: 'Intellectual & Learning Support',
    summary:
      'Steady, multi-sensory teaching tailored to your child’s pace turns foundational literacy, numeracy, and life skills into lasting confidence.',
    tips: [
      {
        number: '01',
        title: 'Teach with hands-on, everyday objects',
        detail:
          'Practice counting, sorting, and matching using real household items—fruits, spoons, or wooden blocks—before moving to abstract worksheets.',
      },
      {
        number: '02',
        title: 'Break life skills into small repeatable steps',
        detail:
          'Model one tiny step of dressing, tidying, or reading at a time, practicing it consistently until your child completes it independently.',
      },
      {
        number: '03',
        title: 'Celebrate specific effort, not just speed',
        detail:
          'Notice incremental wins aloud (“You matched all five shapes carefully!”) to nurture intrinsic pride and willingness to try new skills.',
      },
    ],
    recommendedPathwayTitle: 'Comprehensive IEP & Adaptive Skills Pathway',
    recommendedPathwaySummary:
      'Led by Mrs. Elizabeth Elumelu’s specialized focus in intellectual and learning disabilities, we build a tailored Individualized Education Program centered on functional growth.',
    firstSteps: [
      'Developmental, literacy & adaptive skills screening',
      'Individualized Education Program (IEP) blueprint',
      'Structured 1-on-1 coaching & school reintegration support',
    ],
    contactTopic: 'Intellectual Disability / IEP',
    prefillMessage:
      'Hello, I reviewed the Intellectual & Learning Support guide and would like to schedule an IEP and developmental assessment for my child.',
  },
};

export const FOUNDER_PROFILE = {
  heading: 'Led by Expertise, Grounded in Empathy',
  name: 'Mrs. Elizabeth Elumelu',
  credentialsTitle:
    'M.Ed (Learning Disabilities), Ph.D. in View (Intellectual Disability), University of Ibadan',
  bio: 'Mrs. Elizabeth Elumelu is a Special Education Specialist with over 15 years of dedicated experience supporting children with diverse developmental and learning profiles. Holding a Master’s degree in Learning Disabilities and currently pursuing her Ph.D. in Intellectual Disability at the University of Ibadan, she bridges rigorous academic expertise with compassionate, practical intervention. Her work focuses on empowering children with Autism Spectrum Disorder (ASD), ADHD, and intellectual disabilities through individualized learning tools, functional communication, and strong family-school partnerships.',
  highlights: [
    '15+ Years Experience',
    'University of Ibadan (M.Ed, Ph.D. in View)',
    'Autism, ADHD & Intellectual Disabilities',
  ],
} as const;

export const AREA_OF_INTEREST_OPTIONS: AreaOfInterest[] = [
  'Autism Support',
  'ADHD & Focus',
  'Intellectual Disability / IEP',
  'General Assessment',
];

export interface InquiryFormData {
  parentName: string;
  phone: string;
  childAge: string;
  areaOfInterest: AreaOfInterest;
  message: string;
}

export function buildInquiryWhatsAppUrl(data: InquiryFormData): string {
  const lines = [
    'Hello ELCIVIS Child Development & Learning Support,',
    '',
    'I would like to schedule a consultation:',
    `• Parent/Guardian: ${data.parentName.trim()}`,
    `• Phone/WhatsApp: ${data.phone.trim()}`,
    `• Child's Age: ${data.childAge.trim()}`,
    `• Area of Interest: ${data.areaOfInterest}`,
  ];
  if (data.message.trim()) {
    lines.push(`• Notes: ${data.message.trim()}`);
  }
  return `https://wa.me/${PRACTICE_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildInquiryMailtoUrl(data: InquiryFormData): string {
  const subject = `Consultation Inquiry — ${data.areaOfInterest} (${data.parentName.trim()})`;
  const lines = [
    'Hello Mrs. Elizabeth Elumelu & the ELCIVIS Team,',
    '',
    'I would like to inquire about child development and learning support:',
    '',
    `Parent/Guardian Name: ${data.parentName.trim()}`,
    `Phone / WhatsApp Number: ${data.phone.trim()}`,
    `Child's Age: ${data.childAge.trim()}`,
    `Area of Interest: ${data.areaOfInterest}`,
    `Message: ${data.message.trim() || 'Looking forward to discussing an initial assessment.'}`,
    '',
    'Warm regards,',
    data.parentName.trim(),
  ];
  return `mailto:${PRACTICE_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}
