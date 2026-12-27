// Single source of truth for the home page, project pages and CV.

export const profile = {
  name: 'Roshan Gautam',
  nameNe: 'रोशन गौतम',
  role: 'Backend Systems Engineer',
  intro:
    'I specialize in Python, Django and backend architecture. Currently working with React Native, AI automation and PyTorch.',
  email: 'gautamroshan4004@gmail.com',
  github: 'https://github.com/Roshan4004',
  linkedin: 'https://www.linkedin.com/in/roshan-g-b98308246',
  cv: '/RoshanGautam-BackendEngineer.pdf',
};

export type Role = {
  id: string;
  title: string;
  org: string;
  url?: string;
  period: string;
  points: string[];
};

export const roles: Role[] = [
  {
    id: 'fabgen-lead',
    title: 'Lead Developer',
    org: 'thefabgen',
    url: 'https://thefabgen.com',
    period: 'Oct 2025 – Present',
    points: [
      'Run and improve the platform: features, book and music releases, hosting.',
      'Moved the backend from Strapi Cloud to AWS with EC2, Nginx, HTTPS and PM2.',
    ],
  },
  {
    id: 'xano',
    title: 'Backend Developer, contract',
    org: 'Manufacturing SaaS',
    period: 'Oct 2025 – May 2026',
    points: ['Permissions by plant, location and zone, one shared approval engine, and token rotation, built in Xano.'],
  },
  {
    id: 'fabgen-build',
    title: 'Full-Stack Developer',
    org: 'thefabgen',
    url: 'https://thefabgen.com',
    period: 'May 2025 – Sep 2025',
    points: ['Built the whole site: React frontend, Strapi backend, blog and a contribution form with video upload.'],
  },
  {
    id: 'trading',
    title: 'AI Developer, contract',
    org: 'Trading automation',
    period: 'Feb 2025 – Jan 2026',
    points: ['Pipelines that bring MT5, Finnhub and SEC data together for analysis and signals.'],
  },
  {
    id: 'chatbots',
    title: 'Python Developer, contract',
    org: 'AI chatbots',
    period: 'May 2024 – Oct 2024',
    points: ['Chatbots that look up the right context before they answer, using RAG and OpenAI.'],
  },
  {
    id: 'dowell',
    title: 'Backend Developer, then Backend Group Lead',
    org: 'Dowell Research UK',
    url: 'https://dowellresearch.uk',
    period: 'Aug 2022 – Apr 2024',
    points: ['Joined as a junior and was promoted to lead. Built the authentication system and REST APIs, and guided other developers.'],
  },
];

export const projects = {
  bookmyfutsal: {
    title: 'BookMyFutsal',
    slug: 'bookmyfutsal',
    when: 'May 2026',
    line: 'Futsal court booking for players and court owners.',
    points: [
      'Row-level locking in PostgreSQL to prevent double booking',
      'Real-time booking updates with Server-Sent Events',
      'Automatic cancellation of unpaid bookings after 30 minutes',
    ],
    tech: 'Django, PostgreSQL, React, AWS EC2',
    code: 'https://github.com/roshan4004/book-my-futsal',
  },
  xano: {
    title: 'Manufacturing SaaS backend',
    slug: 'xano-backend',
    when: 'Oct 2025 – May 2026',
    line: 'Backend architect and developer for a multi-tenant manufacturing SaaS.',
    points: [
      'Hierarchical RBAC across plant, location, zone and equipment',
      'Central approval engine for safety, documents and audits',
      'Auth with session management and token rotation',
    ],
    tech: 'Xano, XanoScript, REST APIs',
  },
  fabgen: {
    title: 'thefabgen',
    slug: 'thefabgen',
    when: 'May 2025 – Present',
    line: 'Blog website where readers can also send in their own stories and videos.',
    points: [
      'Strapi CMS that drafts a Mailchimp campaign for every new blog',
      'Scroll animations with React and Framer Motion',
      'Backend moved from Strapi Cloud to AWS EC2',
    ],
    tech: 'React, Strapi, Node.js, Nginx',
    live: 'https://thefabgen.com',
  },
  studymitra: {
    title: 'StudyMitra AI',
    slug: 'studymitra',
    when: 'Ongoing',
    line: 'Exam prep app for engineering students in Nepal.',
    points: ['Questions mapped to the syllabus', 'RAG with LangChain and Milvus'],
    tech: 'Django, React, Redis, Docker',
    code: 'https://github.com/Roshan4004/StudyMitraAI',
  },
  trading: {
    title: 'AI Trading Automation',
    slug: 'ai-trading',
    when: 'Feb 2025 – Jan 2026',
    line: 'Automated trading pipelines using live market data.',
    points: ['MT5, Finnhub and SEC data', 'Price prediction with LSTM and iTransformer'],
    tech: 'Python, PyTorch, MT5, Finnhub',
  },
  neptravel: {
    title: 'NepTravelBlog AI',
    slug: 'neptravelblog',
    when: 'Jan 2025',
    line: 'Travel blog about Nepal with a 3D avatar that reads the posts aloud.',
    points: [
      'Lip sync with Oculus visemes',
      'Google TTS in English and Nepali',
      'Daily AI-written posts with Gemini',
    ],
    tech: 'Django, Celery, React Three Fiber',
    code: 'https://github.com/Roshan4004/NepalTravelBlog',
    live: 'https://neptravelblog.pythonanywhere.com',
  },
};

export const education = [
  { title: 'Bachelor in Computer Engineering', org: 'Western Regional Campus, IOE', period: '2023 – 2027 (expected)' },
  { title: 'High school, Computer Science', org: 'SOS Hermann Gmeiner School Gandaki', period: '2020 – 2022' },
];

export const skills = [
  { group: 'Main', items: 'Python, Django, Django REST Framework, PostgreSQL, Git, Docker' },
  { group: 'AI', items: 'RAG, LangChain, OpenAI, OCR, Celery, Redis' },
  { group: 'Also', items: 'React, Tailwind CSS, Strapi, Xano, AWS EC2, Nginx, Firebase' },
];
