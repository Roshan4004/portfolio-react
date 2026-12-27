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
    org: 'The Fabulous Generation',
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
    org: 'The Fabulous Generation',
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
    when: 'May 2026',
    line: 'Find a futsal court, book a slot, and let owners run their venue. Built to replace phone calls and WhatsApp messages.',
    tech: 'Django, PostgreSQL, React, AWS EC2',
    code: 'https://github.com/roshan4004/book-my-futsal',
  },
  xano: {
    title: 'Manufacturing SaaS backend',
    when: 'Oct 2025 – May 2026',
    line: 'A manager of one zone should see every machine in it and nothing next door. I built the permissions, the approval engine and the login system.',
    tech: 'Xano, XanoScript, REST APIs',
  },
  fabgen: {
    title: 'The Fabulous Generation',
    when: 'May 2025 – Present',
    line: 'A storytelling site for people born between 1988 and 1997. The founder runs it herself, without touching code.',
    tech: 'React, Strapi, Mailchimp, AWS',
    live: 'https://thefabgen.com',
  },
  studymitra: {
    title: 'StudyMitra AI',
    when: 'Ongoing',
    line: 'Exam helper for Nepali engineering students that will match past questions to the syllabus. In progress.',
    code: 'https://github.com/Roshan4004/StudyMitraAI',
  },
  drive: {
    title: 'Drive Viewer',
    when: 'Mar 2026',
    line: 'Made an old iPad with 1 GB of memory usable for studying again, by streaming PDFs from Google Drive.',
    code: 'https://github.com/roshan4004/google-drive-pdf-viewer',
  },
  neptravel: {
    title: 'NepTravelBlog AI',
    when: 'Jan 2025',
    line: 'Travel blog about Nepal that writes a new post daily, read aloud by a 3D avatar in English or Nepali.',
    code: 'https://github.com/Roshan4004/NepalTravelBlog',
    live: 'https://neptravelblog.pythonanywhere.com',
  },
};

export const quote = {
  text: 'This platform perfectly captures the vibe of our generation. The scroll animations are beautiful and the backend makes managing our blog and user submissions effortless.',
  by: 'AnneMarie, founder of The Fabulous Generation',
  rating: '5/5 from the client',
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
