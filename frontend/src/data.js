export const LINKS = {
  github: 'https://github.com/ARTiwary',
  linkedin: 'https://www.linkedin.com/in/ayush-raj-tiwary-3b4392227',
  email: 'ayushrajtiwary07@gmail.com',
  resume: '/resume.pdf',
};

export const SWITCH_URL = 'https://artiwary.netlify.app'; // creative version of the site

export const filters = ['All', 'GenAI', 'Vision', 'Full-stack'];

export const stats = [
  { n: 94, suffix: '%', label: 'MRI classifier accuracy' },
  { n: 58, suffix: '', label: 'automated tests in Gather' },
  { n: 190, suffix: '+', label: 'verified ML internship hours' },
  { n: 2, suffix: '', label: 'industry internships' },
];

export const featured = [
  {
    title: 'Gather',
    tags: ['GenAI', 'Full-stack'],
    kind: 'GenAI · Full-stack',
    blurb: 'AI event planner for weddings, birthdays and community events. Give it guests, budget, date and style; get a budget split, timeline, vendor checklist and risks, then refine the plan in chat.',
    points: [
      'Budget lines are re-allocated server-side, so they always sum to the budget exactly.',
      '58 tests (~98% line coverage), 0 axe accessibility violations, zero runtime dependencies.',
      'Strict CSP, validated input, sanitised model output, per-IP rate limiting.',
    ],
    stack: ['Node.js', 'Groq · gpt-oss-120b', 'Vanilla JS', 'GitHub Actions'],
    code: 'https://github.com/ARTiwary/Event-Planner',
    live: 'https://event-planner-afif.vercel.app/',
    poster: '/img/gather-poster.jpg',
    loop: '/videos/gather-loop.mp4',
    full: '/videos/gather-full.mp4',
  },
  {
    title: 'Smart Dining Assistant',
    tags: ['GenAI', 'Full-stack'],
    kind: 'RAG · Full-stack',
    blurb: 'QR-per-table ordering with an in-house assistant (Zara) that answers menu questions in English, Hinglish and Telugu without staff.',
    points: ['Groq + ChromaDB RAG pipeline.', 'About 40% faster order-taking.', 'Admin dashboard with live order lifecycle and daily revenue.'],
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'ChromaDB', 'Groq', 'Docker'],
    code: 'https://github.com/ARTiwary/smart-dinning-assistent',
    live: 'https://smart-dinning-assistent.vercel.app',
    poster: '/img/smart-dining.webp',
  },
  {
    title: 'MRI Brain Tumor Detection',
    tags: ['Vision', 'Full-stack'],
    kind: 'Computer vision · ML in production',
    blurb: 'Four-class MRI classifier served through FastAPI, with touchless zoom, pan and scan navigation using OpenCV hand gestures.',
    points: ['94% accuracy on 4,000+ scans (CNN + ResNet18).', 'Sub-300 ms inference latency.', 'Deployed end to end: FastAPI backend, React frontend.'],
    stack: ['PyTorch', 'ResNet18', 'FastAPI', 'OpenCV', 'React'],
    code: 'https://github.com/ARTiwary/MRI-brain-tumour-detection-with-gesture-control-',
    live: 'https://brain-tumor-with-gesture.netlify.app/',
    poster: '/img/mri-tumor.webp',
  },
];

export const more = [
  { title: 'Road Accident Detection', tags: ['Vision'], stack: 'CNN · FastAPI · React', code: 'https://github.com/ARTiwary/Road_accident-_alert_system' },
  { title: 'Suraksha-Setu Tourist Safety', tags: ['Full-stack'], stack: 'Python · React', code: 'https://github.com/ARTiwary/compass-comfort-kit' },
  { title: 'Gesture File Transfer', tags: ['Vision', 'Full-stack'], stack: 'React · Node.js', code: 'https://github.com/ARTiwary/Air-gesture-recognition', live: 'https://air-gesture-drop.netlify.app/' },
  { title: 'Just Divide Game', tags: ['Full-stack'], stack: 'React · Tailwind', code: 'https://github.com/ARTiwary/just-divide-game', live: 'https://artiwary-just-divide.netlify.app/' },
];

export const experience = [
  {
    role: 'Backend, AI & SaaS Innovation Intern',
    org: 'Axentra OS',
    dates: 'Aug 2026 – Present',
    logo: '/logos/axentra.png',
    points: [
      'Built backend features for Axentra OS, a multi-tenant platform that brings customers back at the right time: merchant-configurable review and reorder reminders (timing, repeat interval, caps) and a Google Business Profile integration (per-merchant OAuth, live review reading, reply management, encrypted tokens).',
      'Secured the platform with JWT auth, tenant isolation, rate limiting and audit logging, shipped with Alembic migrations, Docker and PostgreSQL and a 190-test pytest suite, then demoed it live to the engineering team.',
    ],
    docs: [
  {
    label: 'Internship Certificate', href: '/certificates/axentra-internship-certificate.pdf'
  }
]
  },
  {
    role: 'Machine Learning Engineering Intern',
    org: 'FlyRank.ai',
    dates: 'Jul – Sep 2026',
    logo: '/logos/flyrank.png',
    points: [
      '36 practical assignments, 190+ verified hours: embeddings, clustering, intent modeling.',
      'Capstone accepted by the lead mentor; 20 Anthropic Academy courses (Claude API, MCP).',
    ],
    docs: [
      { label: 'ML certificate', href: '/certificates/flyrank-ml-certificate.pdf' },
      { label: 'AI Fluency certificate', href: '/certificates/flyrank-ai-fluency-certificate.pdf' },
      { label: 'Recommendation letter', href: '/certificates/flyrank-recommendation-letter.pdf' },
    ],
  },
];

export const stack = [
  ['AI / ML', ['Python', 'PyTorch', 'TensorFlow', 'OpenCV', 'scikit-learn', 'LangChain', 'ChromaDB', 'Groq', 'Embeddings & clustering']],
  ['Backend', ['FastAPI', 'Node.js', 'Express', 'PostgreSQL', 'REST APIs', 'Pydantic', 'Docker']],
  ['Frontend', ['React', 'Next.js', 'Tailwind CSS', 'GSAP', 'Accessibility (WCAG)']],
  ['Foundations', ['Java', 'C++', 'Data structures & algorithms', 'OOP', 'System design', 'Git', 'Linux']],
];

// Certifications, curated for AI/ML and agent work. Each `image` is the real badge/certificate shown in the viewer.
export const certs = [
  { id: 'api', title: 'Building with the Claude API', issuer: 'Anthropic', program: 'Claude Academy', date: 'Sep 2026', image: '/certs/api.webp', alt: 'Claude Academy course completion badge: Building with the Claude API',
    href: 'https://academy.claude.com/verify/c3ce365d1347b16a32e88226dd829a1d', where: 'Claude Academy' },
  { id: 'mcp', title: 'Model Context Protocol: Advanced Topics', issuer: 'Anthropic', program: 'Claude Academy', date: 'Sep 2026', image: '/certs/mcp.webp', alt: 'Claude Academy course completion badge: Model Context Protocol, Advanced topics',
    href: 'https://academy.claude.com/verify/59852f20d15b766c0e2dab716409f98b', where: 'Claude Academy' },
  { id: 'sub', title: 'Introduction to Subagents', issuer: 'Anthropic', program: 'Claude Academy', date: 'Sep 2026', image: '/certs/sub.webp', alt: 'Claude Academy course completion badge: Introduction to subagents',
    href: 'https://academy.claude.com/verify/8a7f6eecab2c217e9839aefb4e8e63fa', where: 'Claude Academy' },
  { id: 'code', title: 'Claude Code in Action', issuer: 'Anthropic', program: 'Claude Academy', date: 'Aug 2026', image: '/certs/code.webp', alt: 'Claude Academy course completion badge: Claude Code in action',
    href: 'https://academy.claude.com/verify/8107b49160ae399bffd968066bd270e1', where: 'Claude Academy' },
  { id: 'gcp', title: 'Claude on Google Cloud', issuer: 'Anthropic', program: 'Claude Academy', date: 'Sep 2026', image: '/certs/gcp.webp', alt: 'Claude Academy course completion badge: Claude on Google Cloud',
    href: 'https://academy.claude.com/verify/28f3fa261b71869533aa17c47659d432', where: 'Claude Academy' },
  { id: 'fluency', title: 'AI Fluency: Framework & Foundations', issuer: 'Anthropic', program: 'Claude Academy', date: 'Jul 2026', image: '/certs/fluency.webp', alt: 'Claude Academy course completion badge: AI Fluency, Framework and foundations',
    href: 'https://academy.claude.com/verify/ba188231b3bbfee233f5353e2e8c72a5', where: 'Claude Academy' },
  { id: 'qc', title: 'AI Upskilling Certificate: Technical Foundations', issuer: 'Qualcomm', program: 'Qualcomm Academy', date: 'Oct 2026', image: '/certs/qc.webp', round: true, alt: 'Qualcomm Academy AI Upskilling Certificate: Technical Foundations badge',
    href: 'https://www.credly.com/badges/b0c5614c-e24e-4201-bb06-23a16681168d/linked_in_profile', where: 'Credly' },
];
