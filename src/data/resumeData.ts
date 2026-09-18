import { ResumeData, Project, TimelineYear } from '../types';

export const DEEPAK_RESUME: ResumeData = {
  name: 'DEEPAK D S',
  title: 'Full-Stack AI Engineer (Fresher)',
  subtitle: 'AI/ML · Full-Stack Development · Problem Solver',
  email: 'deepakachar0806@gmail.com',
  phone: '+91 6360874720',
  location: 'Bengaluru, India',
  linkedin: 'https://linkedin.com/in/Deepak0608',
  github: 'https://github.com/0806deepak',
  summary:
    'Computer Science Engineering student (AI & ML) with hands-on full-stack development experience across Python, Next.js, and Node.js, and applied machine learning and LLM projects. Built end-to-end AI-powered applications, including a retrieval-augmented generation (RAG) document assistant and ML classification models. Certified in Large Language Models, Cloud Computing, and Agile Scrum. Seeking a Full-Stack AI Engineer role to build production AI agent systems.',
  education: [
    {
      degree: 'Bachelor of Engineering, Computer Science (AI & ML)',
      institution: 'Global Academy of Technology',
      duration: '2023 – 2026',
      location: 'Bengaluru, Karnataka, India',
      details: ['Computer Science Engineering specialization in Artificial Intelligence and Machine Learning'],
    },
  ],
  skills: [
    {
      category: 'Languages',
      items: ['Python', 'Java', 'C'],
    },
    {
      category: 'AI/ML & LLMs',
      items: ['Machine Learning', 'scikit-learn', 'TensorFlow Lite', 'RAG', 'LLM Integration', 'Pandas', 'NumPy'],
    },
    {
      category: 'Full-Stack Development',
      items: ['Next.js', 'React', 'Node.js', 'Express.js', 'FastAPI', 'REST APIs'],
    },
    {
      category: 'Databases',
      items: ['MongoDB', 'PostgreSQL', 'SQL', 'Prisma ORM'],
    },
    {
      category: 'Tools & Other',
      items: ['HTML', 'CSS', 'Tableau', 'Matplotlib', 'Git', 'Agile/Scrum'],
    },
  ],
  certifications: [
    { name: 'Large Language Models', issuer: 'NPTEL', year: '2024', verified: true },
    { name: 'Agile Scrum', issuer: 'Infosys Springboard', year: '2024', verified: true },
    { name: 'Cloud Computing', issuer: 'Infosys Springboard', year: '2024', verified: true },
  ],
  experience: [
    {
      role: 'Junior Team Lead (Intern)',
      company: 'Toyota Boshoku Automotive India Pvt. Ltd.',
      duration: 'Internship',
      location: 'Bidadi, Bengaluru',
      highlights: [
        'Coordinated production floor operations and cross-functional team activities.',
        'Applied structured problem-solving and ownership while working in a production environment.',
      ],
    },
  ],
  interests: ['Powerlifting', 'Weightlifting'],
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'documind-ai',
    title: 'DocuMind AI — RAG Document Assistant (SaaS)',
    category: 'AI / ML',
    year: 2026,
    description:
      'Full-stack AI SaaS application for chatting with documents using retrieval-augmented generation (RAG) and LLM integration.',
    impact: 'Combines document retrieval, LLM integration, and a web application into an end-to-end AI workflow.',
    techStack: ['Next.js', 'Python', 'FastAPI', 'RAG', 'LLM Integration'],
    metrics: [
      { label: 'Type', value: 'AI SaaS' },
      { label: 'Architecture', value: 'Full-Stack' },
    ],
    highlights: [
      'Next.js frontend with Python/FastAPI backend',
      'Document question-answering using RAG',
      'LLM integration for conversational document assistance',
    ],
    status: 'Prototype',
  },
  {
    id: 'skillbridge',
    title: 'SkillBridge — Attendance Management Web App',
    category: 'Full-Stack',
    year: 2026,
    description:
      'Full-stack attendance management application built with a modern web frontend and Node.js backend.',
    impact: 'Designed as an end-to-end application with authentication, API services, database modeling, and role-based workflows.',
    techStack: ['Next.js', 'Clerk', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
    metrics: [
      { label: 'Type', value: 'Web App' },
      { label: 'Stack', value: 'Full-Stack' },
    ],
    highlights: [
      'Next.js and Clerk on the frontend',
      'Node.js/Express, Prisma, and PostgreSQL backend',
      'Worked through React hooks, TypeScript/ESM, and dependency-versioning issues',
    ],
    status: 'Prototype',
  },
  {
    id: 'breast-cancer-detection',
    title: 'Breast Cancer Detection System',
    category: 'AI / ML',
    year: 2024,
    description:
      'Machine learning binary classification project in Python to distinguish malignant and benign tumors from clinical diagnostic data.',
    impact: 'Applies data preprocessing and supervised machine learning to an early-stage breast cancer classification problem.',
    techStack: ['Python', 'scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Binary Classification'],
    metrics: [
      { label: 'Type', value: 'ML Model' },
      { label: 'Task', value: 'Binary Classification' },
    ],
    highlights: [
      'Prepared clinical diagnostic data for machine learning',
      'Built a binary classification model for malignant vs benign cases',
      'Used Python machine learning libraries for model development',
    ],
    status: 'Completed',
  },
  {
    id: 'iot-health-surveillance',
    title: 'IoT-Driven Health Surveillance Platform',
    category: 'IoT & Robotics',
    year: 2024,
    description:
      'IoT and cloud-based healthcare platform that monitors patient vitals, processes data for warning signs, and supports robotic assistance.',
    impact: 'Connects real-time patient monitoring, cloud analytics, AI processing, and robotic support into one healthcare-focused system.',
    techStack: ['Python 3', 'TensorFlow Lite', 'Raspberry Pi', 'IoT Sensors', 'Cloud Analytics', 'Robotics'],
    metrics: [
      { label: 'Type', value: 'IoT + Cloud' },
      { label: 'AI', value: 'TensorFlow Lite' },
    ],
    highlights: [
      'IoT sensors continuously monitor patient vitals and transmit real-time data to a cloud platform',
      'Cloud analytics evaluates medical data to identify warning signs and trigger alerts',
      'Robotic system supports medication delivery, routine monitoring, and patient assistance',
    ],
    status: 'Prototype',
  },
];

export const TIMELINE_DATA: TimelineYear[] = [
  {
    year: 2021,
    phase: 'Engineering Foundation',
    title: 'Mechanical Engineering Background',
    role: 'Engineering Student',
    organization: 'VISSJ Govt Polytechnic College',
    location: 'Bhadravathi, Shivamogga, Karnataka',
    summary: 'Built an engineering foundation that later supported practical problem-solving and hardware-oriented project work.',
    learnings: ['Mechanical Engineering', 'Manufacturing Fundamentals', 'Problem Solving'],
    glowColor: '#ff6633',
  },
  {
    year: 2022,
    phase: 'Industry Experience',
    title: 'Junior Team Lead Internship',
    role: 'Junior Team Lead',
    organization: 'Toyota Boshoku Automotive India Pvt. Ltd.',
    location: 'Bidadi, Bengaluru',
    summary: 'Coordinated production floor operations and cross-functional team activities while developing structured problem-solving skills.',
    learnings: ['Team Coordination', 'Production Operations', 'Ownership', 'Problem Solving'],
    glowColor: '#e03e3e',
  },
  {
    year: 2023,
    phase: 'AI & ML Education',
    title: 'BE in Computer Science (AI & ML)',
    role: 'Computer Science Engineering Student',
    organization: 'Global Academy of Technology',
    location: 'Bengaluru, Karnataka',
    summary: 'Started formal computer science education with a specialization in Artificial Intelligence and Machine Learning.',
    learnings: ['Python', 'Machine Learning', 'Data Analysis', 'Software Development'],
    glowColor: '#a855f7',
  },
  {
    year: 2024,
    phase: 'Applied AI/ML',
    title: 'Healthcare & ML Projects',
    role: 'AI/ML Project Developer',
    organization: 'Academic & Personal Projects',
    location: 'Bengaluru, Karnataka',
    summary: 'Developed a breast cancer classification model and an IoT-driven health surveillance platform.',
    learnings: ['scikit-learn', 'Pandas', 'NumPy', 'TensorFlow Lite', 'Raspberry Pi'],
    glowColor: '#8b7bff',
  },
  {
    year: 2026,
    phase: 'Full-Stack AI',
    title: 'Building AI-Powered Applications',
    role: 'Full-Stack AI Engineer (Fresher)',
    organization: 'Personal Projects',
    location: 'Bengaluru, India',
    summary: 'Building full-stack AI applications including a RAG document assistant and an attendance management web app.',
    learnings: ['Next.js', 'React', 'Node.js', 'FastAPI', 'RAG', 'LLM Integration'],
    glowColor: '#22c55e',
  },
];

export const PROJECTS_DATA: Project[] = INITIAL_PROJECTS;
