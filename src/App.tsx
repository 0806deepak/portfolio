import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown, ArrowUpRight, BrainCircuit, Code2, Github, Linkedin, Mail,
  MapPin, Menu, X, Sparkles, Cpu, Layers3, Terminal, ExternalLink,
  Download, ChevronRight, Activity
} from "lucide-react";

const profile = {
  name: "Deepak D S",
  role: "Software Development Engineer",
  location: "Bengaluru, India",
  email: "deepakachar0806@gmail.com",
  github: "https://github.com/0806deepak",
  linkedin: "https://www.linkedin.com/in/Deepak0608",
};

const projects = [
  {
    number: "01", type: "GENERATIVE AI", title: "DocuMind AI",
    subtitle: "RAG DOCUMENT ASSISTANT",
    description: "An AI-powered document assistant concept that lets users ask questions about their files through retrieval-augmented generation.",
    stack: ["Next.js", "Python", "FastAPI", "RAG", "LLMs"],
    status: "IN DEVELOPMENT", color: "violet",
    impact: "Turns static documents into a searchable, conversational knowledge experience.",
    link: profile.github,
  },
  {
    number: "02", type: "FULL-STACK", title: "SkillBridge",
    subtitle: "ATTENDANCE MANAGEMENT PLATFORM",
    description: "A role-based platform designed to connect students, trainers and institutions with secure authentication and structured attendance workflows.",
    stack: ["Next.js", "Node.js", "Prisma", "PostgreSQL", "Clerk"],
    status: "IN DEVELOPMENT", color: "cyan",
    impact: "Brings multiple institutional roles and attendance workflows into one application.",
    link: "https://github.com/0806deepak/skillbridge",
  },
  {
    number: "03", type: "MACHINE LEARNING", title: "Breast Cancer Classification",
    subtitle: "BENIGN / MALIGNANT PREDICTION",
    description: "A supervised learning experiment using the Wisconsin Breast Cancer dataset to compare four classification algorithms.",
    stack: ["Python", "scikit-learn", "Pandas", "NumPy", "Matplotlib"],
    status: "COMPLETED", color: "pink",
    impact: "SVM achieved 97.37% test accuracy in this experiment; an educational prototype, not a diagnostic tool.",
    link: profile.github,
  },
  {
    number: "04", type: "IOT · HEALTHCARE", title: "IoT Health Surveillance",
    subtitle: "CLOUD ANALYTICS & ROBOTIC SUPPORT",
    description: "A healthcare-focused system concept combining patient-vital monitoring, cloud analytics, alerts and robotic assistance.",
    stack: ["IoT Sensors", "Python", "Cloud", "TensorFlow Lite", "Robotics"],
    status: "CONCEPT / PROTOTYPE", color: "amber",
    impact: "Explores connected monitoring and timely information support for patient care teams.",
    link: profile.github,
  },
  {
    number: "05", type: "PRODUCT BUILD", title: "Food Item Tracker",
    subtitle: "SMART GROCERY & EXPIRY TRACKING",
    description: "A grocery management application concept for tracking expiry dates, scanning products and finding recipes from available ingredients.",
    stack: ["React", "Firebase", "AI Assistant", "Camera", "Notifications"],
    status: "IN DEVELOPMENT", color: "lime",
    impact: "Helps households keep track of groceries and reduce avoidable food waste.",
    link: profile.github,
  },
];

const skills = [
  { group: "LANGUAGES", items: ["Python", "Java", "C", "JavaScript", "TypeScript"] },
  { group: "AI / MACHINE LEARNING", items: ["Machine Learning", "scikit-learn", "TensorFlow Lite", "RAG", "LLM Integration", "Pandas", "NumPy"] },
  { group: "WEB & BACKEND", items: ["React", "Next.js", "Node.js", "Express.js", "FastAPI", "REST APIs", "HTML", "CSS"] },
  { group: "DATA & TOOLS", items: ["PostgreSQL", "MongoDB", "SQL", "Prisma", "Git", "Tableau", "Matplotlib", "Agile / Scrum"] },
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: ReactNode; note?: string }) {
  return <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="section-heading">
    <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
    <h2>{title}</h2>
    {note && <p>{note}</p>}
  </motion.div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const nav = [["About", "#about"], ["Work", "#work"], ["Skills", "#skills"], ["Journey", "#journey"], ["Contact", "#contact"]];
  const scrollTo = (id) => { setMenuOpen(false); document.querySelector(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); };

  return <div className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Deepak home"><span className="brand-mark">D<span>.</span></span><span>DEEPAK DS<small>ENGINEER / BUILDER</small></span></a>
      <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <a className="nav-cta" href="#contact">LET'S CONNECT <ArrowUpRight size={15} /></a>
      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="cinema-bars" aria-hidden="true"><span /><span /></div>
        <div className="hero-grid" />
        <div className="hero-copy">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="availability"><span className="live-dot" /> OPEN TO SOFTWARE & AI/ML OPPORTUNITIES <span className="availability-year">2026</span></motion.div>
          <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .15 }}>HELLO, WORLD. I'M</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .85, delay: .2 }}><span>DEEPAK</span><span className="name-outline">D S<span className="name-period">.</span></span></motion.h1>
          <motion.div className="hero-role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .55 }}>
            <span className="role-line" /><span>SOFTWARE DEVELOPMENT</span><span className="role-accent">·</span><span>AI / ML</span><span className="role-accent">·</span><span>FULL-STACK</span>
          </motion.div>
          <motion.p className="hero-description" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .65 }}>
            I build thoughtful software and AI-powered products — from intelligent applications to full-stack systems that solve real problems.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }}>
            <a className="button button-primary" href="#work">EXPLORE MY WORK <ArrowUpRight size={17} /></a>
            <a className="button button-ghost" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GITHUB</a>
          </motion.div>
          <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
            <span><MapPin size={14} /> {profile.location}</span><span className="meta-divider" /><span>BUILDING WITH PURPOSE <Sparkles size={13} /></span>
          </motion.div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .82, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.1, delay: .3, ease: "easeOut" }}>
          <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
          <div className="art-core"><div className="core-inner"><BrainCircuit size={78} strokeWidth={1.1} /><span>IDEAS → IMPACT</span></div></div>
          <div className="art-chip chip-top"><Cpu size={16} /> INTELLIGENCE</div>
          <div className="art-chip chip-bottom"><Code2 size={16} /> ENGINEERING</div>
          <div className="art-cross cross-one">＋</div><div className="art-cross cross-two">✳</div>
          <div className="art-caption">FIG. 01 <span>THE BUILDER'S MINDSET</span></div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        <div className="hero-index">01 / 05</div>
      </section>

      <section className="about section-pad" id="about">
        <SectionHeading eyebrow="01 — THE PERSON BEHIND THE CODE" title={<>Curious mind.<br/><em>Practical builder.</em></>} />
        <div className="about-grid">
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="about-main">
            <p className="about-lead">I’m a software developer focused on building useful digital experiences at the intersection of <span>AI, engineering and product thinking.</span></p>
            <p>My work spans machine learning experiments, full-stack web applications and AI-assisted tools. I enjoy taking an idea from a rough concept to a working prototype, learning the engineering details along the way.</p>
            <p>I bring a practical, collaborative mindset, curiosity for emerging technologies and a strong interest in creating software that makes everyday workflows better.</p>
            <div className="about-links"><a href={profile.linkedin} target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={14}/></a><a href={profile.github} target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={14}/></a><a href={`mailto:${profile.email}`}>EMAIL ME <ArrowUpRight size={14}/></a></div>
          </motion.div>
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="about-side">
            <div className="side-label"><span>QUICK PROFILE</span><span>DS / 2026</span></div>
            <div className="profile-row"><span>FOCUS</span><strong>Software · AI / ML</strong></div>
            <div className="profile-row"><span>EDUCATION</span><strong>B.E. Computer Science (AI & ML)</strong></div>
            <div className="profile-row"><span>INSTITUTE</span><strong>Global Academy of Technology</strong></div>
            <div className="profile-row"><span>LOCATION</span><strong>Bengaluru, India</strong></div>
            <div className="profile-row"><span>EXPERIENCE</span><strong>Industry internship · Project builds</strong></div>
            <div className="profile-foot"><Activity size={16}/> LEARN · BUILD · ITERATE</div>
          </motion.div>
        </div>
      </section>

      <section className="work section-pad" id="work">
        <SectionHeading eyebrow="02 — SELECTED BUILDS" title={<>Proof of work<span className="accent-dot">.</span></>} note="A selection of projects exploring intelligent systems, useful products and full-stack engineering." />
        <div className="project-list">{projects.map((project, index) =>
          <motion.article key={project.number} className={`project-card ${project.color}`} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .12 }} whileHover={reduceMotion ? {} : { y: -5 }}>
            <div className="project-top"><span>{project.number} / PROJECT</span><span className="project-type">{project.type}</span></div>
            <div className="project-content">
              <div><span className="project-subtitle">{project.subtitle}</span><h3>{project.title}</h3></div>
              <p>{project.description}</p>
            </div>
            <div className="project-bottom">
              <div className="tech-list">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
              <div className="project-meta"><span className="project-status">{project.status}</span><a href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.title} source`}>VIEW SOURCE <ArrowUpRight size={15}/></a></div>
            </div>
            <div className="project-impact"><Sparkles size={14}/><span>{project.impact}</span></div>
            <div className="project-watermark">{project.number}</div>
          </motion.article>
        )}</div>
        <div className="all-work"><span>MORE CODE, EXPERIMENTS & LEARNING IN PUBLIC</span><a href={profile.github} target="_blank" rel="noreferrer">EXPLORE GITHUB <ArrowUpRight size={16}/></a></div>
      </section>

      <section className="skills section-pad" id="skills">
        <SectionHeading eyebrow="03 — MY TOOLKIT" title={<>Tools for turning<br/><em>ideas into systems.</em></>} note="A growing toolkit across software development, data and applied AI." />
        <div className="skills-grid">{skills.map((group, i) => <motion.div key={group.group} className="skill-group" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className="skill-index">0{i + 1}</div><h3>{group.group}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
        </motion.div>)}</div>
        <div className="cert-strip"><span className="cert-icon"><Layers3 size={18}/></span><div><strong>CONTINUOUS LEARNING</strong><p>Large Language Models · NPTEL &nbsp; / &nbsp; Agile Scrum · Infosys Springboard &nbsp; / &nbsp; Cloud Computing · Infosys Springboard</p></div></div>
      </section>

      <section className="journey section-pad" id="journey">
        <SectionHeading eyebrow="04 — THE JOURNEY SO FAR" title={<>Built on curiosity.<br/><em>Driven by progress.</em></>} />
        <div className="timeline">
          <motion.div className="timeline-item" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="timeline-year">2021 — 2022</span><div><h3>Engineering foundation & industry exposure</h3><p>Built an engineering foundation and gained practical team coordination experience as a Junior Team Lead Intern at Toyota Boshoku Automotive India, Bidadi.</p></div></motion.div>
          <motion.div className="timeline-item" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="timeline-year">2023 — 2026</span><div><h3>Computer Science · AI & Machine Learning</h3><p>Studying Computer Science at Global Academy of Technology, Bengaluru, while building projects across ML, IoT, web development and generative AI.</p></div></motion.div>
          <motion.div className="timeline-item" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="timeline-year">NOW / NEXT</span><div><h3>Building the next useful thing</h3><p>Focused on strengthening software engineering fundamentals and developing practical AI-powered applications with real product value.</p></div></motion.div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-glow" />
        <SectionHeading eyebrow="05 — HAVE A GOOD CHALLENGE?" title={<>Let's build<br/><em>something meaningful.</em></>} note="I'm open to entry-level software development, full-stack and AI/ML opportunities, collaborations and conversations." />
        <div className="contact-actions"><a className="button button-primary" href={`mailto:${profile.email}`}><Mail size={17}/> SAY HELLO <ArrowUpRight size={16}/></a><a className="button button-ghost" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> CONNECT ON LINKEDIN</a></div>
        <div className="contact-email">{profile.email}</div>
      </section>
    </main>

    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">D<span>.</span></span><span>DEEPAK DS<small>ENGINEER / BUILDER</small></span></a><span>DESIGNED TO BUILD. BUILT TO LEARN.</span><div className="footer-social"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={17}/></a></div><span className="copyright">© 2026 DEEPAK D S</span></footer>
  </div>;
}

export default App;
