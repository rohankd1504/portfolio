import profilePhoto from '@/assets/rohan-dagade-profile.jpg';
import careerpathPreview from '@/assets/careerpath-ai-screenshot.jpg';
import smartCropPreview from '@/assets/smart-crop-placeholder.svg';
import studyBuddyPreview from '@/assets/ai-study-buddy-screenshot.jpg';
import irisClassificationPreview from '@/assets/iris-ai-studio-screenshot.jpg';

export interface SocialLink {
  label: string;
  handle: string;
  href: string | null;
  isPlaceholder: boolean;
}

export interface ProfileData {
  name: string;
  initials: string;
  headline: string;
  location: string;
  availabilityLabel: string;
  intro: string;
  photoSrc: string;
  photoAlt: string;
  isPhotoPlaceholder: boolean;
  email: string;
  isEmailPlaceholder: boolean;
  socials: SocialLink[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export type ProjectStatus = 'Verify status' | 'In progress' | 'Concept' | 'Completed';

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  status: ProjectStatus;
  statusNote: string;
  description: string;
  features?: string[];
  technologies: string[];
  imageSrc: string;
  imageAlt: string;
  isImagePlaceholder: boolean;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  highlight?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  isPeriodPlaceholder: boolean;
  notes: string[];
}

export interface PublicationItem {
  title: string;
  venue: string;
  date: string;
  description: string;
  link: string | null;
}

export interface CredentialItem {
  title: string;
  issuer: string;
  date: string;
  isPlaceholder: boolean;
  note: string;
}

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export const PROFILE: ProfileData = {
  name: 'Rohan Dagade',
  initials: 'RD',
  headline: 'Computer Science Engineering Student\nAspiring Software Engineer\nFull-Stack Development | AI/ML',
  location: 'Pune, India',
  availabilityLabel: 'Open to Internships & Graduate Software Engineering Opportunities',
  intro:
    'I build reliable full-stack web applications and practical AI/ML systems—bridging clean React interfaces, scalable backend APIs, and applied machine learning.',
  photoSrc: profilePhoto,
  photoAlt: 'Portrait of Rohan Dagade',
  isPhotoPlaceholder: false,
  email: 'rohankd1504@gmail.com',
  isEmailPlaceholder: false,
  socials: [
    {
      label: 'GitHub',
      handle: 'github.com/rohankd1504',
      href: 'https://github.com/rohankd1504',
      isPlaceholder: false,
    },
    {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/rohan-dagade-956545289',
      href: 'https://www.linkedin.com/in/rohan-dagade-956545289/',
      isPlaceholder: false,
    },
  ],
};

export const ABOUT_CONTENT = {
  lead: 'I am a B.Tech Computer Science and Engineering student at MIT ADT University, Pune, passionate about building useful software applications and exploring how AI can solve real-world problems.',
  paragraphs: [
    'My development experience includes building full-stack applications using React, JavaScript, Node.js, Express, and databases such as MongoDB and Firebase. I enjoy turning ideas into functional, user-friendly applications with clean interfaces and reliable backend systems.',
    'I also work on AI and machine learning projects using Python and Scikit-learn, with an interest in Generative AI, LLM integration, and data-driven applications.',
    'I am continuously improving my problem-solving and development skills while looking for opportunities to contribute to real-world software engineering projects.',
  ],
  principles: [
    {
      title: 'Product-Minded Engineering',
      detail: 'Prioritize clarity, maintainability, and real user workflows over unnecessary complexity.',
    },
    {
      title: 'Applied AI Integration',
      detail: 'Pair practical ML models and LLM pipelines with clean API contracts and predictable fallbacks.',
    },
    {
      title: 'Performance & Accessibility',
      detail: 'Build fast, responsive, keyboard-friendly web interfaces that work across desktop and mobile.',
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages for systems, DSA, backend, and ML scripting.',
    items: ['C', 'C++', 'Java', 'Python', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Accessible, responsive UI engineering and modern React workflows.',
    items: ['HTML', 'CSS', 'React', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'REST APIs, authentication, business logic, and service orchestration.',
    items: ['Node.js', 'Express.js', 'FastAPI'],
  },
  {
    id: 'ai-ml',
    title: 'AI / ML',
    description: 'Classical machine learning pipelines and LLM-powered applications.',
    items: ['Scikit-learn', 'Random Forest', 'Machine Learning', 'LLM integration'],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational, document, and real-time cloud data stores.',
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase'],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Version control, collaborative workflows, and daily development tools.',
    items: ['Git', 'GitHub', 'VS Code', 'REST APIs', 'Postman'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'careerpath-ai',
    title: 'CareerPath AI',
    role: 'Full-Stack & AI Developer (Team Project)',
    status: 'Completed',
    statusNote:
      'Deployed app uses an online AI API + Firebase; Ollama (Llama 3) is used separately for local development and experimentation.',
    description:
      'Dual-portal recruitment and career guidance platform. Students upload resumes (PDF, DOCX, TXT, RTF, Markdown up to 10 MB) for extraction, ATS scoring, skill-gap analysis, and application tracking; HR recruiters manage jobs, configure ATS evaluation weights, compare profiles, and rank candidates.',
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'Firebase', 'Online AI API', 'Ollama (Llama 3 — local dev)'],
    imageSrc: careerpathPreview,
    imageAlt: 'CareerPath AI Student & Career Guidance Portal screenshot showing job role selection, resume upload, and ATS screening controls',
    isImagePlaceholder: false,
    githubUrl: 'https://github.com/rohankd1504/careerpath-ai',
    liveDemoUrl: 'https://careerpath-ai-1en.pages.dev/',
    highlight: 'Featured Research Project',
  },
  {
    id: 'smart-crop-recommendation',
    title: 'Smart Crop Suggestion Platform',
    role: 'Backend Developer (Team Mini-Project)',
    status: 'Completed',
    statusNote:
      'Completed academic mini-project (MIT ADT University, 2025–26; Guide: Prof. Prasanjit Patil). Source code and live demo are not published publicly yet.',
    description:
      'Hybrid web and ML platform analyzing 7 soil & climate parameters (N, P, K, pH, temperature, humidity, rainfall) with a Random Forest classifier to recommend optimal crops and top 2–3 alternatives. Built the PHP–Python bridge (shell_exec), MySQL schema, role-based auth, and e-commerce module.',
    technologies: ['Python', 'Scikit-learn', 'Random Forest', 'Pandas', 'NumPy', 'PHP', 'MySQL'],
    imageSrc: smartCropPreview,
    imageAlt: 'Placeholder wireframe preview for Smart Crop Suggestion Platform',
    isImagePlaceholder: true,
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'ai-study-buddy',
    title: 'AI Study Buddy',
    role: 'Full-Stack & AI Developer',
    status: 'Completed',
    statusNote:
      'Live web app deployed on Vercel with PDF upload, multi-chat study sessions, and structured Q&A summaries.',
    description:
      'AI-powered educational web application that helps students understand study materials through PDF-based learning, structured AI-generated summaries, and interactive question answering.',
    features: [
      'Integrated Google Gemini and xAI Grok APIs for multi-model AI-powered question answering.',
      'Implemented automatic AI model fallback to handle API rate limits and temporary service failures.',
      'Developed PDF upload and text extraction for document-based question answering.',
      'Built persistent multi-chat conversations with chat history.',
      'Integrated MongoDB Atlas to manage users, chats, messages, and uploaded file metadata.',
      'Developed a responsive React frontend with a Node.js and Express backend.',
      'Implemented Markdown rendering for formatted explanations, mathematical formulas, tables, and code.',
    ],
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Python',
      'Google Gemini API',
      'xAI Grok API',
      'Tailwind CSS',
    ],
    imageSrc: studyBuddyPreview,
    imageAlt: 'AI Study Buddy web interface screenshot showing PDF upload, chat sidebar, and structured course notes overview',
    isImagePlaceholder: false,
    githubUrl: 'https://github.com/rohankd1504/AI-Study-Buddy',
    liveDemoUrl: 'https://ai-study-buddy-coral-tau.vercel.app/login',
  },
  {
    id: 'iris-multiclass-classification',
    title: 'Iris Multiclass Classification Basics',
    role: 'Machine Learning & Streamlit Developer (Team Project)',
    status: 'Completed',
    statusNote:
      'Stratified 80/20 split (120 train / 30 test, random_state=42). Test split results: kNN (k=5) 100.00% (30/30), Logistic Regression 96.67% (29/30), Decision Tree 93.33% (28/30). Small-dataset results do not guarantee general performance.',
    description:
      'Interactive multiclass flower species classification app (Iris AI Studio) built with Python, Scikit-learn, Joblib, and Streamlit. Compares Logistic Regression, k-Nearest Neighbors, and Decision Tree models with confusion matrices, decision-boundary plots, and real-time predictions.',
    technologies: ['Python', 'Scikit-learn', 'Streamlit', 'Joblib', 'Pandas', 'NumPy', 'Plotly', 'Matplotlib', 'Seaborn'],
    imageSrc: irisClassificationPreview,
    imageAlt: 'Iris AI Studio Streamlit dashboard screenshot showing dataset summary and model accuracy comparison for Logistic Regression, kNN, and Decision Tree',
    isImagePlaceholder: false,
    githubUrl: 'https://github.com/rohankd1504/iris-multiclass-classification',
    liveDemoUrl: 'https://iris-multiclass-classification-9tk759xx8ky5j6u6pbbfgd.streamlit.app/',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'MIT School of Computing, MIT ADT University, Pune',
    location: 'Loni-Kalbhor, Pune, Maharashtra, India',
    period: '2023 – 2027 (Expected)',
    isPeriodPlaceholder: false,
    notes: [
      'Core focus on Full-Stack Software Engineering, Data Structures & Algorithms, and Applied AI/ML.',
      'Final-year B.Tech project: CareerPath AI — Intelligent Recruitment and Career Guidance Platform (Guide: Prof. Sneha Deshmukh).',
    ],
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    title: 'CareerPath AI: An Intelligent Platform for Resume Analysis, Skill-Gap Identification, and Recruitment Support',
    venue: 'International Journal of Engineering Research & Technology (IJERT)',
    date: 'November 2026',
    description:
      'Co-authored by Rohan Kailas Dagade, Rudra Bade, and Parth Kerale (Faculty Guide: Prof. Sneha Deshmukh). Presents the dual-portal architecture, resume extraction, configurable ATS scoring, skill-gap identification, and recruitment decision-support workflow.',
    link: null,
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    title: '[Add Verified Certification or Course]',
    issuer: '[Issuing Organization]',
    date: '[Month Year]',
    isPlaceholder: true,
    note: 'Add only verified certificates, badges, or completed coursework with accurate dates.',
  },
  {
    title: '[Add Internship or Development Experience]',
    issuer: '[Company / Organization]',
    date: '[Month Year – Month Year]',
    isPlaceholder: true,
    note: 'Highlight concrete responsibilities, tech stack used, and verified outcomes.',
  },
];
