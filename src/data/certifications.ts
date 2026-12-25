export type FeaturedCredentialType =
  | 'Specialization'
  | 'Professional Certificate'
  | 'NPTEL Online Certification';

export type AdditionalCredentialType =
  | 'Individual Course'
  | 'Training'
  | 'Participation';

export interface FeaturedCredential {
  id: string;
  title: string;
  issuer: string;
  institution?: string;
  platform: string;
  type: FeaturedCredentialType;
  dateLabel: string;
  dateValue: string;
  courseCount?: number;
  session?: string;
  duration?: string;
  grade?: string;
  score?: string;
  assignmentScore?: string;
  examScore?: string;
  rollNumber?: string;
  verificationUrl: string | null;
  verificationLabel?: string;
  credentialId?: string;
  courses: string[];
  detailsNote?: string;
}

export interface AdditionalCredential {
  id: string;
  title: string;
  issuer: string;
  type: AdditionalCredentialType;
  date: string | null;
  score?: string;
  note?: string;
  verificationUrl: string | null;
}

export const FEATURED_CREDENTIALS: FeaturedCredential[] = [
  {
    id: 'gpu-programming-specialization',
    title: 'GPU Programming Specialization',
    issuer: 'Johns Hopkins University',
    platform: 'Coursera',
    type: 'Specialization',
    dateLabel: 'Completed',
    dateValue: 'September 15, 2026',
    courseCount: 4,
    credentialId: '2HVBGIG6E1IP',
    verificationUrl: 'https://coursera.org/verify/specialization/2HVBGIG6E1IP',
    courses: [],
    detailsNote: '4-course specialization completed on Coursera (Johns Hopkins University).',
  },
  {
    id: 'google-data-analytics-professional-certificate',
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google',
    platform: 'Coursera',
    type: 'Professional Certificate',
    dateLabel: 'Completed',
    dateValue: 'September 23, 2026',
    courseCount: 9,
    credentialId: 'FIOO1TET1V1C',
    verificationUrl: 'https://coursera.org/verify/professional-cert/FIOO1TET1V1C',
    courses: [],
    detailsNote: '9-course professional certificate completed on Coursera (Google).',
  },
  {
    id: 'genai-data-scientists-specialization',
    title: 'Generative AI for Data Scientists Specialization',
    issuer: 'IBM',
    platform: 'Coursera',
    type: 'Specialization',
    dateLabel: 'Completed',
    dateValue: 'September 20, 2026',
    courseCount: 3,
    credentialId: '0E5LE6SPK5ZJ',
    verificationUrl: 'https://coursera.org/verify/specialization/0E5LE6SPK5ZJ',
    courses: [],
    detailsNote: '3-course specialization completed on Coursera (IBM).',
  },
  {
    id: 'responsible-safe-ai-systems-nptel',
    title: 'Responsible & Safe AI Systems',
    issuer: 'NPTEL Online Certification',
    institution: 'IIIT Hyderabad',
    platform: 'SWAYAM',
    type: 'NPTEL Online Certification',
    dateLabel: 'Session',
    dateValue: 'July–October 2026',
    duration: '12 weeks',
    grade: 'ELITE',
    score: '64%',
    assignmentScore: '24.53/25',
    examScore: '39/75',
    rollNumber: 'NPTEL26CS145S562700249',
    verificationUrl: 'https://beta.nptel.ac.in/verify/NOC-MA06-69SN-61288',
    verificationLabel: 'Verify NPTEL Certificate',
    courses: [],
  },
];

export const ADDITIONAL_CREDENTIALS: AdditionalCredential[] = [
  {
    id: 'neural-networks-deep-learning',
    title: 'Neural Networks and Deep Learning',
    issuer: 'DeepLearning.AI',
    type: 'Individual Course',
    date: 'September 24, 2026',
    verificationUrl: null,
  },
  {
    id: 'practical-machine-learning',
    title: 'Practical Machine Learning',
    issuer: 'Johns Hopkins University',
    type: 'Individual Course',
    date: 'November 6, 2025',
    verificationUrl: null,
  },
  {
    id: 'computational-thinking-problem-solving',
    title: 'Computational Thinking for Problem Solving',
    issuer: 'University of Pennsylvania',
    type: 'Individual Course',
    date: 'December 5, 2023',
    verificationUrl: null,
  },
  {
    id: 'programming-essentials-cpp',
    title: 'Programming Essentials in C++',
    issuer: 'Cisco Networking Academy / OpenEDG',
    type: 'Individual Course',
    date: 'April 25, 2024',
    verificationUrl: null,
  },
  {
    id: 'networking-basics',
    title: 'Networking Basics',
    issuer: 'MIT ADT University / Cisco Networking Academy',
    type: 'Individual Course',
    date: 'April 10, 2025',
    verificationUrl: null,
  },
  {
    id: 'operating-systems-basics',
    title: 'Operating Systems Basics',
    issuer: 'MIT ADT University / Cisco Networking Academy',
    type: 'Individual Course',
    date: 'April 10, 2025',
    verificationUrl: null,
  },
  {
    id: 'python-343-training',
    title: 'Python 3.4.3 Training',
    issuer: 'Spoken Tutorial Project, IIT Bombay',
    type: 'Training',
    date: 'May 9, 2024',
    score: '76.43%',
    verificationUrl: null,
  },
  {
    id: 'java-training',
    title: 'Java Training',
    issuer: 'Spoken Tutorial Project, IIT Bombay',
    type: 'Training',
    date: 'November 8, 2024',
    score: '90%',
    verificationUrl: null,
  },
  {
    id: 'c-training',
    title: 'C Training',
    issuer: 'Spoken Tutorial Project, IIT Bombay',
    type: 'Training',
    date: 'January 19, 2024',
    score: '50%',
    verificationUrl: null,
  },
  {
    id: 'national-financial-literacy-quiz-2026',
    title: 'National Financial Literacy Quiz 2026',
    issuer: 'NISM / SEBI',
    type: 'Participation',
    date: null,
    note: 'Participation certificate',
    verificationUrl: null,
  },
];
