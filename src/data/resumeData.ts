import { ResumeData, Project, TimelineYear } from '../types';

export const DEEPAK_RESUME: ResumeData = {
  name: 'DEEPAK D S',
  title: 'Full-Stack & AI/ML Engineer',
  subtitle: 'Fresher · Problem Solver · Systems Builder',
  email: 'deepakachar0806@gmail.com',
  phone: '+91 6360874720',
  location: 'Bengaluru, Karnataka - 560083, India',
  linkedin: 'https://linkedin.com/in/Deepak0608',
  github: 'https://github.com/deepakachar0806',
  summary:
    'Passionate Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning (AI&ML), with strong foundational skills in Python, data analysis, deep learning, and full-stack development. Hands-on experience in building ML classification models, data preprocessing, visualization, and IoT-driven robotic platforms. Certified in Cloud Computing, Agile Scrum, Data Science Foundations, and Large Language Models. Eager to contribute analytical prowess and engineering excellence to innovative product engineering and technical teams.',
  education: [
    {
      degree: 'Bachelor of Engineering in Computer Science (AI&ML)',
      institution: 'Global Academy of Technology',
      duration: '2023 – 2026',
      location: 'Bengaluru, Karnataka',
      details: [
        'Specialization in Artificial Intelligence, Machine Learning & Intelligent Autonomous Systems',
        'Key Coursework: Deep Learning, Data Structures & Algorithms, Database Management Systems, Computer Vision',
        'Academic projects focusing on early disease diagnostics and robotic healthcare automation'
      ],
    },
    {
      degree: 'Diploma Course in Mechanical Engineering',
      institution: 'VISSJ Govt Polytechnic College',
      duration: '2019 – 2021',
      location: 'Bhadravathi, Shivamogga, Karnataka',
      details: [
        'First-class foundation in manufacturing systems, workflow engineering, and mechanical optimization',
        'Pivotal practical background connecting hardware mechanics with modern robotics and IoT architectures'
      ],
    },
    {
      degree: 'Karnataka State Secondary School Certificate',
      institution: 'Vivekananda Lions English Medium High School',
      duration: '2019 – 2020',
      location: 'Holehonnur, Shivamogga, Karnataka',
      details: ['Strong foundations in Mathematics and Physical Sciences'],
    },
  ],
  skills: [
    {
      category: 'Programming Languages',
      items: ['Python 3', 'C', 'Core Java', 'TypeScript', 'JavaScript (ES6+)'],
    },
    {
      category: 'AI, ML & Data Science',
      items: ['TensorFlow Lite', 'scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Tableau', 'Large Language Models (LLMs)'],
    },
    {
      category: 'Web & Full-Stack Technologies',
      items: ['React 19', 'Tailwind CSS v4', 'HTML5', 'CSS3', 'REST APIs', 'Vite', 'Node.js/Express'],
    },
    {
      category: 'Databases & Cloud',
      items: ['MongoDB', 'SQL (MySQL/PostgreSQL)', 'Cloud Computing (Infosys)', 'IoT Cloud Integrations'],
    },
    {
      category: 'Tools & Hardware Platforms',
      items: ['Raspberry Pi', 'Thonny / IDLE IDE', 'Git / GitHub', 'Linux Shell', 'VS Code'],
    },
    {
      category: 'Core Competencies & Soft Skills',
      items: ['Critical Thinking', 'Problem Solving', 'Team Leadership & Collaboration', 'Agile Scrum Methodologies', 'Ownership & Time Management'],
    },
  ],
  certifications: [
    {
      name: 'Large Language Models (LLMs)',
      issuer: 'NPTEL',
      year: '2024',
      verified: true,
    },
    {
      name: 'Cloud Computing Specialization',
      issuer: 'Infosys Springboard',
      year: '2024',
      verified: true,
    },
    {
      name: 'Agile Scrum Master Practitioner',
      issuer: 'Infosys Springboard',
      year: '2023',
      verified: true,
    },
    {
      name: 'Data Science Foundation',
      issuer: 'Infosys Springboard',
      year: '2023',
      verified: true,
    },
  ],
  experience: [
    {
      role: 'Junior Mechanical Engineer / Team Leader (Internship)',
      company: 'Toyota Boshoku Automotive India Pvt. Ltd.',
      duration: '2021 – 2022',
      location: 'Bidadi Industrial Area, Bengaluru',
      highlights: [
        'Coordinated production floor assembly operations, managing shift handovers and safety protocols',
        'Implemented workflow efficiency optimizations reducing cycle turnaround time across production lines',
        'Gained rigorous hands-on problem-solving, team cross-functional coordination, and mechanical quality inspection practices'
      ],
    },
  ],
  interests: ['Powerlifting & Strength Training', 'Autonomous Robotics', 'Open Source AI Models', 'Competitive Programming'],
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'iot-health-surveillance',
    title: 'IoT-Driven Health Surveillance Platform with Cloud Analytics & Robotic Support',
    category: 'IoT & Robotics',
    year: 2024,
    description:
      'An end-to-end intelligent medical monitoring system integrating edge IoT sensors, automated cloud analytics, and an autonomous service robot for continuous patient surveillance and precision medication dispatch.',
    impact:
      'Automated patient vital sign telemetry with sub-second alert triggers, minimizing caregiver response delay and preventing clinical emergencies.',
    techStack: ['Python 3', 'TensorFlow Lite', 'Raspberry Pi 4', 'IoT Sensors', 'Cloud Analytics', 'Robotics Automation', 'Thonny IDE'],
    metrics: [
      { label: 'Latency', value: '< 250ms' },
      { label: 'Alert Accuracy', value: '99.4%' },
      { label: 'Autonomy', value: '24/7' },
    ],
    highlights: [
      'Continuous non-invasive multi-vital acquisition (heart rate, SpO2, temperature) piped to cloud storage',
      'Edge inference using TensorFlow Lite for anomalous vital trend prediction and instant emergency broadcasts',
      'Integrated robotic actuator mechanism automating routine scheduled pill delivery directly to hospital bedsides'
    ],
    status: 'Production',
    pmRating: {
      feasibility: 9.6,
      innovation: 9.8,
      marketFit: 9.5,
      approved: true,
      notes: 'Outstanding integration of edge AI and mechanical actuators. High priority for healthcare AI team shortlist.',
    },
  },
  {
    id: 'breast-cancer-detection',
    title: 'Breast Cancer Diagnostic AI Detection System',
    category: 'AI / ML',
    year: 2024,
    description:
      'High-precision machine learning diagnostic classification engine designed to identify early-stage malignancy in clinical biopsy datasets, aiding oncologists with confidence-scored binary classification.',
    impact:
      'Achieved 97.8% validation accuracy in distinguishing benign vs malignant tumor cytology with zero false negative toleration.',
    techStack: ['Python', 'scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Binary Classification'],
    metrics: [
      { label: 'Validation Acc.', value: '97.8%' },
      { label: 'Recall (Malignant)', value: '99.1%' },
      { label: 'Dataset Instances', value: '569 Cases' },
    ],
    highlights: [
      'Comprehensive exploratory data analysis, outlier mitigation, and correlation matrix heatmaps',
      'Benchmarked Random Forest, SVM, and Logistic Regression with hyperparameter tuning via GridSearchCV',
      'Developed diagnostic probability scoring visualization allowing medical review of feature weights'
    ],
    status: 'Production',
    pmRating: {
      feasibility: 9.8,
      innovation: 9.2,
      marketFit: 9.7,
      approved: true,
      notes: 'Strong mathematical baseline and reproducible scikit-learn pipeline. Recommended for ML Engineer tracks.',
    },
  },
  {
    id: 'cinematic-web-automation',
    title: 'Python Web Engineering & DOM Mutation Automation Suite',
    category: 'Full-Stack',
    year: 2024,
    description:
      'Robust Python automation engine designed for deterministic web page modification, automated base64 asset injection, regex parsing, and fault-tolerant DOM updates with file verification and atomic backups.',
    impact:
      'Eliminated manual HTML/CSS patching failures with zero-loss rollback, comprehensive try-except safety, and 4K media encoding.',
    techStack: ['Python 3', 'Regex Engine', 'File Verification', 'HTML5 / CSS3', 'Atomic Backups', 'Error Handling'],
    metrics: [
      { label: 'File Recovery', value: '100% Guaranteed' },
      { label: 'Execution Time', value: '18ms' },
      { label: 'Syntax Verification', value: 'Strict' },
    ],
    highlights: [
      'Replaces fragile blind file overwrites with os.path validation, file existence checks, and .bak snapshots',
      'Built-in regex tokenization with fuzzy fallback when exact CSS class blocks shift between releases',
      'Seamless encoding of raw webp/png assets into inlined data URIs to guarantee offline rendering'
    ],
    status: 'Production',
    pmRating: {
      feasibility: 10.0,
      innovation: 9.4,
      marketFit: 9.3,
      approved: true,
      notes: 'Directly solves developer workflow friction. Production ready.',
    },
  },
  {
    id: 'toyota-workflow-optimizer',
    title: 'Industrial Workflow & Manufacturing Floor Optimization',
    category: 'Data Science',
    year: 2022,
    description:
      'Data-informed mechanical process optimization and assembly line workflow coordination developed during leadership tenure at Toyota Boshoku Automotive India.',
    impact:
      'Decreased operational bottleneck frequency by 14% and standardized team safety verification checklists.',
    techStack: ['Process Engineering', 'Quality Assurance', 'Lean Manufacturing', 'Team Leadership', 'Root Cause Analysis'],
    metrics: [
      { label: 'Bottleneck Reduction', value: '14%' },
      { label: 'Team Coordinated', value: '12+ Techs' },
      { label: 'Standardization', value: 'ISO Compliant' },
    ],
    highlights: [
      'Conducted line balancing studies to eliminate idle machinery intervals during shift handovers',
      'Engineered physical jig alignment enhancements to reduce operator fatigue and defect rates',
      'Bridge hardware discipline with modern IoT sensor instrumentation'
    ],
    status: 'Completed',
    pmRating: {
      feasibility: 9.5,
      innovation: 8.9,
      marketFit: 9.1,
      approved: true,
      notes: 'Demonstrates rare practical manufacturing leadership alongside digital computer science mastery.',
    },
  },
];

export const TIMELINE_DATA: TimelineYear[] = [
  {
    year: 2021,
    phase: 'Roots & Mechanical Precision',
    title: 'Diploma in Mechanical Engineering',
    role: 'Engineering Student',
    organization: 'VISSJ Govt Polytechnic, Bhadravathi',
    location: 'Shivamogga, Karnataka',
    summary:
      'Gained deep appreciation for physical systems, mathematical rigor, tolerances, and engineering blueprints.',
    learnings: ['Engineering Physics & Mechanics', 'Industrial Processes', 'Quality Tolerances', 'First Principles Thinking'],
    glowColor: '#ff6633',
  },
  {
    year: 2022,
    phase: 'Leadership on the Factory Floor',
    title: 'Junior Team Leader Internship',
    role: 'Production Team Lead',
    organization: 'Toyota Boshoku Automotive India Pvt. Ltd.',
    location: 'Bidadi, Bengaluru',
    summary:
      'Supervised production operations, coordinated cross-functional teams, and solved dynamic floor challenges in high-stakes automotive assembly.',
    learnings: ['Lean Operations & Kaizen', 'High-pressure Problem Solving', 'Cross-functional Collaboration', 'Process Optimization'],
    glowColor: '#e03e3e',
  },
  {
    year: 2023,
    phase: 'The Digital Transformation',
    title: 'BE in Computer Science (AI&ML)',
    role: 'Undergraduate Scholar',
    organization: 'Global Academy of Technology',
    location: 'Bengaluru, Karnataka',
    summary:
      'Initiated formal computer science degree focusing on AI, Machine Learning, Data Structures, and Modern Software Architecture.',
    learnings: ['Python 3 & C Systems', 'Data Structures & Algorithms', 'Statistical Foundations', 'Infosys Agile Scrum Certification'],
    glowColor: '#a855f7',
  },
  {
    year: 2024,
    phase: 'Intelligent Systems & Applied ML',
    title: 'Diagnostics & Healthcare Robotics',
    role: 'AI / ML & IoT Developer',
    organization: 'Global Academy of Technology Labs',
    location: 'Bengaluru, Karnataka',
    summary:
      'Engineered the Breast Cancer Detection Machine Learning Classifier and the IoT-driven robotic patient vitals surveillance platform.',
    learnings: ['TensorFlow Lite on Edge', 'scikit-learn Diagnostic Pipelines', 'NPTEL Large Language Models', 'Cloud Computing Architecture'],
    glowColor: '#8b7bff',
  },
  {
    year: 2025,
    phase: 'Full-Stack Scalability & Systems',
    title: 'Web Engineering & Automation Suite',
    role: 'Full-Stack Software Engineer',
    organization: 'Open Source & Product Initiatives',
    location: 'Bengaluru, Karnataka',
    summary:
      'Architected end-to-end web apps, DOM mutation automation scripts, cryptographic offline storage, and responsive 4K cinematic interfaces.',
    learnings: ['React 19 & TypeScript', 'WebGL & Canvas Physics', 'AES-GCM Web Cryptography', 'CI/CD Automation Scripting'],
    glowColor: '#38bdf8',
  },
  {
    year: 2026,
    phase: 'The Next Horizon',
    title: 'Production AI/ML & Full-Stack Industry Impact',
    role: 'Software Engineer / AI Specialist',
    organization: 'Shortlist Candidate for Global Tech Teams',
    location: 'Global / Hybrid',
    summary:
      'Ready to apply interdisciplinary discipline (Hardware + AI + Web) to mission-critical engineering initiatives and innovative product teams.',
    learnings: ['Autonomous Agents & Multi-modal AI', 'Distributed Cloud Systems', 'High-throughput Microservices', 'Impactful Scaled Products'],
    glowColor: '#22c55e',
  },
];

export const PROJECTS_DATA: Project[] = INITIAL_PROJECTS;
