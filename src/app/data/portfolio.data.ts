/**
 * Single source of truth for all portfolio content.
 * Edit text, links and projects here — components only render this data.
 */

export interface NavLink { id: string; label: string; }
export interface SocialLink { label: string; icon: string; url: string; }
export interface Pillar { icon: string; title: string; points: string[]; }
export interface SkillGroup { title: string; icon: string; blurb: string; items: string[]; featured?: boolean; }
export interface Project {
  title: string;
  subtitle: string;
  status: 'Current' | 'Completed';
  description: string;
  tech: string[];
  image: { webp: string; fallback: string; width: number; height: number; fit: 'cover' | 'contain' };
}
export interface Experience { role: string; company: string; client: string; period: string; current: boolean; }
export interface Education { degree: string; university: string; }
export interface Language { name: string; level: string; }
export interface Metric { value: number; suffix: string; label: string; }

export const PROFILE = {
  name: 'Rakesh Dhobila',
  firstName: 'Rakesh',
  lastName: 'Dhobila',
  role: 'Angular | TypeScript | Node.js | MongoDB',
  headline: 'Angular Front-End Developer & MEAN Stack Engineer',
  lede: 'Building scalable, accessible, enterprise-grade applications with Angular, TypeScript, and Node.js — contributing to ABDM-focused healthcare solutions at my current organization.',
  location: 'Hyderabad, India',
  email: 'rakeshdhobila006@gmail.com',
  website: 'https://lnkd.in/ghK3yN3Q',
  phone: '+91 8639822946',
  whatsapp: 'https://wa.me/918639822946',
  photo: { webp: 'assets/rakesh-passport.webp', fallback: 'assets/rakesh-passport.jpg', width: 720, height: 960 },
  resume: 'assets/Resume.pdf',
  coverLetter: 'assets/Cover_Letter.pdf'
} as const;

export const NAV_LINKS: NavLink[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/rakesh-dhobila-a34523222/' },
  { label: 'GitHub', icon: 'github', url: 'https://github.com/DhobilaRakesh' },
  { label: 'Email', icon: 'mail', url: 'mailto:rakeshdhobila006@gmail.com' }
];

export const TECH_MARQUEE = ['Angular', 'TypeScript', 'Node.js', 'MongoDB', 'jQuery', 'HTML5', 'CSS3', 'JavaScript', 'REST APIs'];

export const METRICS: Metric[] = [
  { value: 3, suffix: '+', label: 'Years of experience' },
  { value: 3, suffix: '', label: 'ABDM\u00a0M1–M3 milestones' },
  { value: 2, suffix: '', label: 'Enterprise projects' }
];

/** The twelve original summary points, preserved verbatim and grouped for quick scanning. */
export const ABOUT_LEAD =
  '3+ years of professional experience in front end web application development using Angular, TypeScript, HTML5, CSS3, SCSS, Bootstrap, and RxJS.';

export const ABOUT_CLOSING =
  'Recognized for delivering enterprise and government digital transformation projects with clean, reusable, and maintainable code following industry best practices.';

export const PILLARS: Pillar[] = [
  {
    icon: 'code',
    title: 'Frontend engineering',
    points: [
      'Strong expertise in Angular, TypeScript, RxJS, HTML5, CSS3, Bootstrap, PrimeNG, and building scalable, maintainable frontend applications.',
      'Strong understanding of Angular concepts such as components, modules, routing, lazy loading, reactive forms, directives, pipes, dependency injection, and state management.',
      'Good experience integrating Angular applications with back end APIs using HttpClient, services, and RxJS.',
      'Experience in improving application performance through code optimization, lazy loading, efficient change detection, and responsive UI development.'
    ]
  },
  {
    icon: 'server',
    title: 'Backend & data',
    points: [
      'Hands-on experience in backend development using Node.js, Express.js, and MongoDB to build RESTful APIs and server-side applications.',
      'Experience in designing, developing, and consuming RESTful APIs using Node.js and Express.js.',
      'Hands-on experience with MongoDB, including schema design, CRUD operations, queries, and aggregation pipelines.'
    ]
  },
  {
    icon: 'layers',
    title: 'Engineering practice',
    points: [
      'Worked on debugging, troubleshooting, and resolving issues across front end, back end, and database layers.',
      'Hands-on experience with Git, GitHub, and GitLab for version control and collaborative development.',
      'Experience using Postman for API development, testing, and validation.'
    ]
  }
];

export const SKILLS: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: 'code',
    blurb: 'My core craft — component-driven, typed and responsive.',
    featured: true,
    items: ['Angular', 'TypeScript', 'RxJS', 'Signals', 'JavaScript', 'HTML5', 'CSS3', 'SCSS', 'Bootstrap', 'PrimeNG']
  },
  {
    title: 'Backend',
    icon: 'server',
    blurb: 'APIs and server-side logic.',
    items: ['Node.js', 'REST API']
  },
  {
    title: 'Database & Cloud',
    icon: 'database',
    blurb: 'Data modelling and performance.',
    items: ['MongoDB', 'Query Optimization']
  },
  {
    title: 'Security & Tools',
    icon: 'shield',
    blurb: 'Secure auth and day-to-day tooling.',
    featured: true,
    items: ['JWT', 'OAuth', 'Git', 'Postman', 'PowerShell', 'Swagger']
  }
];

export const EXPERIENCES: Experience[] = [
  {
    role: 'MEAN Stack Developer',
    company: 'Suvarna Technosoft Pvt Ltd (SoftHealth India Pvt Ltd.)',
    client: 'ABDM Digital Healthcare Services Portal',
    period: 'May 2025 - Present',
    current: true
  },
  {
    role: 'Angular Developer',
    company: 'Suvarna Technosoft Pvt Ltd (SoftHealth India Pvt Ltd.)',
    client: 'ABDM Digital Healthcare Services Portal',
    period: 'May 2023 - Present',
    current: true
  }
];

export const PROJECTS: Project[] = [
  {
    title: 'Digital Healthcare Services',
    subtitle: 'ABDM integrated healthcare platform',
    status: 'Current',
    description:
      'Developed a healthcare portal for ABHA, HFR, HPR, and EMR OP/IP modules. The application supports patient registration, digital health profile management, healthcare professional and facility records, outpatient visits, inpatient admission, clinical records, prescriptions, and discharge summary workflows.',
    tech: ['Angular', 'TypeScript', 'JavaScript', 'REST API', 'Node.js', 'MongoDB'],
    image: { webp: 'assets/project-abha.webp', fallback: 'assets/abha1.png', width: 807, height: 657, fit: 'cover' }
  },
  {
    title: 'Workflow Approval System',
    subtitle: 'ABDM approval',
    status: 'Completed',
    description:
      'Received the official Integration Completion Certificate from the National Health Authority (NHA) for successfully implementing the Ayushman Bharat Digital Mission (ABDM) M1, M2 & M3 milestones while contributing to enterprise healthcare solutions.',
    tech: ['Angular', 'TypeScript', 'JavaScript', 'REST API', 'Node.js', 'MongoDB'],
    image: { webp: 'assets/project-nha.webp', fallback: 'assets/Suv_Technosoft.png', width: 1000, height: 940, fit: 'contain' }
  }
];

export const ACHIEVEMENTS: string[] = [
  'Delivered multiple enterprise applications with improved user experience and faster business processing.',
  'Received appreciation certificates from clients and project stakeholders.'
];

export const EDUCATION: Education[] = [
  { degree: 'M.Sc Computer Science', university: 'Satavahana University' },
  { degree: 'B.Sc Computer Science', university: 'Satavahana University' }
];

export const LANGUAGES: Language[] = [
  { name: 'Telugu', level: 'Native Speaker' },
  { name: 'English', level: 'Professional' },
  { name: 'Hindi', level: 'Professional' }
];

export const HOBBIES: string[] = ['Net Browsing', 'Cooking', 'Playing Games'];
