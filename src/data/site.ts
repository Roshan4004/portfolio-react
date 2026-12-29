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
  formKey: '472f6619-0c01-42dc-8a2f-1d571ddf6659', // Web3Forms key, made to be public: it can only send messages to my inbox
};

export type Job = {
  org: string;
  url?: string;
  year?: string; // big label on the timeline, only where a new year starts
  roles: { title: string; project?: string; period: string; points: string[] }[]; // project = slug of the related project page
};

export const jobs: Job[] = [
  {
    org: 'thefabgen',
    url: 'https://thefabgen.com',
    year: 'Now',
    roles: [
      {
        title: 'Lead Developer',
        period: 'Oct 2025 – Present',
        points: [
          'Backend moved from Strapi Cloud to AWS EC2',
          'Nginx, PM2 and HTTPS with automatic certificate renewal',
          'Contribution form with Google Docs and Sheets integration',
          'AWS resource and cost management',
        ],
      },
      {
        title: 'Full-Stack Developer',
        project: 'thefabgen',
        period: 'May 2025 – Sep 2025',
        points: ['React frontend and Strapi backend', 'Submission form with video upload', 'Mailchimp draft for every new blog'],
      },
    ],
  },
  {
    org: 'Manufacturing SaaS, contract',
    year: '2025',
    roles: [
      {
        title: 'Backend Architect',
        project: 'xano-backend',
        period: 'Oct 2025 – May 2026',
        points: ['Hierarchical RBAC: plant, location, zone, equipment', 'Central approval engine', 'Session management and token rotation'],
      },
    ],
  },
  {
    org: 'Trading automation, contract',
    roles: [
      {
        title: 'AI/ML Developer',
        project: 'ai-trading',
        period: 'Feb 2025 – Jan 2026',
        points: ['MT5, Finnhub and SEC data pipelines', 'Price prediction with LSTM and iTransformer'],
      },
    ],
  },
  {
    org: 'AI chatbots, contract',
    year: '2024',
    roles: [
      {
        title: 'Python Developer',
        period: 'May 2024 – Oct 2024',
        points: ['RAG pipeline for context retrieval', 'Chatbot backend with the OpenAI API'],
      },
    ],
  },
  {
    org: 'Dowell Research UK',
    url: 'https://dowellresearch.uk',
    year: '2022',
    roles: [
      {
        title: 'Backend Group Lead',
        period: 'Aug 2022 – Apr 2024',
        points: [
          'Promoted from Junior Developer to Backend Group Lead',
          'Authentication system and REST APIs with Django and PostgreSQL',
          'Guided a team of backend developers',
        ],
      },
    ],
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
    live: 'https://book-my-futsal.netlify.app',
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
  { title: 'Bachelor in Computer Engineering', org: 'Western Regional Campus, IOE', period: '2022 – 2027 (expected)' },
  { title: 'High school, Computer Science', org: 'SOS Hermann Gmeiner School Gandaki', period: '2020 – 2022' },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'C', 'C++', 'XanoScript'] },
  { group: 'Web and mobile', items: ['Django', 'Django REST', 'React', 'React Native', 'Strapi', 'Xano', 'R3F', 'Tailwind CSS', 'HTML', 'CSS'] },
  { group: 'Databases and DevOps', items: ['PostgreSQL', 'SQLite', 'Firebase', 'Docker', 'AWS EC2', 'Nginx', 'Git', 'GitHub', 'Postman'] },
  { group: 'AI and automation', items: ['PyTorch', 'LLM SDKs', 'LangChain', 'RAG', 'OCR', 'Celery', 'Redis'] },
];
