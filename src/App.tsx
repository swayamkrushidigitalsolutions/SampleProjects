import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowDownRight, ArrowUpRight, BrainCircuit, CircuitBoard, Code2, Cpu, ExternalLink,
  Github, Linkedin, Menu, MoveRight, Radio, Ruler, Send, Sparkles, Sun, X, Zap,
} from 'lucide-react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';

type Branch = 'ECE' | 'EEE' | 'MECH' | 'CIVIL' | 'AIML' | 'CSE';
type Project = {
  number: string; title: string; description: string; tags: string[]; accent: string;
  metric: string; metricLabel: string; icon: typeof Radio;
};
type Portfolio = {
  shortBranch: Branch; branchName: string; eyebrow: string; headline: string; deck: string;
  specialties: string[]; about: string; approach: string; skills: { name: string; level: number }[];
  stats: { value: string; label: string }[]; projects: Project[]; signal: string; availability: string;
  motif: string;
};

// Client-editable content model: each branch owns its complete identity, voice, metrics, and work.
const portfolioData: Record<Branch, Portfolio> = {
  ECE: {
    shortBranch: 'ECE', branchName: 'Electronics & Communication Engineering', eyebrow: '01 / 06  ·  BUILDING AT THE EDGE',
    headline: 'I make invisible signals feel tangible.', deck: 'An electronics engineer turning messy physical inputs into clear, useful experiences — one board, waveform, and late-night prototype at a time.',
    specialties: ['Embedded systems', 'RF + wireless', 'Edge AI'], about: 'I am Aanya Rao, a third-year ECE student at Vellore Institute of Technology. My sweet spot is the space between a sensor and a human decision: designing the hardware, writing the firmware, and shaping the signal until it becomes useful.',
    approach: 'My lab notebook is full of imperfect first passes. I measure early, question assumptions, and keep enough room for a surprising result.',
    skills: [{ name: 'Embedded C / C++', level: 88 }, { name: 'PCB design · KiCad', level: 77 }, { name: 'Python · signal processing', level: 84 }, { name: 'MATLAB / Simulink', level: 72 }],
    stats: [{ value: '14', label: 'prototype boards' }, { value: '3.82', label: 'current GPA / 4.0' }, { value: '640+', label: 'hours in the lab' }],
    projects: [
      { number: '01', title: 'PulsePatch', description: 'A low-power wearable that turns noisy PPG data into a readable recovery signal for athletes.', tags: ['nRF52840', 'BLE', 'TinyML'], accent: 'copper', metric: '92%', metricLabel: 'signal confidence', icon: Radio },
      { number: '02', title: 'MangoMesh', description: 'Long-range, battery-first soil sensing for small farms where Wi-Fi simply does not reach.', tags: ['LoRaWAN', 'ESP32', 'Sensors'], accent: 'teal', metric: '8.4 km', metricLabel: 'tested line-of-sight', icon: CircuitBoard },
      { number: '03', title: 'Echo / 01', description: 'An acoustic room map built from a tiny microphone array and a surprisingly stubborn filter.', tags: ['DSP', 'Python', 'Audio'], accent: 'gold', metric: '18 ms', metricLabel: 'latency achieved', icon: Sparkles },
    ], signal: 'Currently tuning a 2.4 GHz antenna', availability: 'Open to embedded + hardware internships · autumn 2026', motif: 'SIGNAL / 2.4 GHZ',
  },
  EEE: {
    shortBranch: 'EEE', branchName: 'Electrical & Electronics Engineering', eyebrow: '02 / 06  ·  MAKING POWER THOUGHTFUL',
    headline: 'I design systems that waste less.', deck: 'An electrical engineer with a bias for measured decisions — building power electronics and energy systems that work beautifully in the real world.',
    specialties: ['Power electronics', 'Energy systems', 'Control design'], about: 'I am Aanya Rao, a third-year EEE student at Vellore Institute of Technology. I bring large, consequential energy questions down to a clean schematic, a reliable control loop, and a working test rig.',
    approach: 'I start with the constraint. Heat, cost, efficiency, repairability — the real world is not an edge case, it is the brief.',
    skills: [{ name: 'Power electronics · LTspice', level: 86 }, { name: 'MATLAB / Simulink', level: 82 }, { name: 'PCB design · Altium', level: 74 }, { name: 'C / control systems', level: 79 }],
    stats: [{ value: '11', label: 'power prototypes' }, { value: '3.82', label: 'current GPA / 4.0' }, { value: '18.6k', label: 'watt-hours measured' }],
    projects: [
      { number: '01', title: 'Sunroom', description: 'A modular solar inverter controller that keeps a small campus microgrid calm under changing loads.', tags: ['STM32', 'MPPT', 'Control'], accent: 'copper', metric: '96.1%', metricLabel: 'peak efficiency', icon: Zap },
      { number: '02', title: 'Second Current', description: 'A regenerative braking test bench that makes energy visible, measurable, and easy to improve.', tags: ['BLDC', 'CAN bus', 'DAQ'], accent: 'teal', metric: '31%', metricLabel: 'energy recovered', icon: Ruler },
      { number: '03', title: 'Grid / 01', description: 'A digital twin for a neighborhood feeder, built to ask better questions before changing hardware.', tags: ['Python', 'OpenDSS', 'Data'], accent: 'gold', metric: '4.2 sec', metricLabel: 'simulation cycle', icon: Sparkles },
    ], signal: 'Currently characterising a SiC MOSFET', availability: 'Open to power systems + controls internships · autumn 2026', motif: 'BUS / 48 V DC',
  },
  MECH: {
    shortBranch: 'MECH', branchName: 'Mechanical Engineering', eyebrow: '03 / 06  ·  MAKING MATTER MOVE',
    headline: 'I turn constraints into motion.', deck: 'A mechanical engineer who works from first principles to physical prototypes — designing mechanisms that are simple, repairable, and satisfying to use.',
    specialties: ['Product mechanisms', 'CAD + FEA', 'Robotics'], about: 'I am Aanya Rao, a third-year mechanical engineering student at Vellore Institute of Technology. I like the moment a sketch gains tolerances, a fixture gains a purpose, and a mechanism earns its first real load.',
    approach: 'I prototype in the order a machine experiences reality: contact, friction, heat, then the beautiful detail.',
    skills: [{ name: 'SolidWorks · Fusion 360', level: 91 }, { name: 'FEA · ANSYS', level: 79 }, { name: 'GD&T + drawings', level: 86 }, { name: 'Python · MATLAB', level: 68 }],
    stats: [{ value: '26', label: 'parts fabricated' }, { value: '3.74', label: 'current GPA / 4.0' }, { value: '42 kg', label: 'load bench-tested' }],
    projects: [
      { number: '01', title: 'Fold / 02', description: 'A compact assistive hinge that makes one-handed opening feel natural without adding bulk.', tags: ['CAD', 'DFM', 'Polymer'], accent: 'copper', metric: '38%', metricLabel: 'fewer parts', icon: Ruler },
      { number: '02', title: 'Gripper Lab', description: 'A compliant soft gripper that handles delicate produce without a camera or a bruised edge.', tags: ['Robotics', 'TPU', 'Actuation'], accent: 'teal', metric: '1.8 N', metricLabel: 'contact force', icon: Cpu },
      { number: '03', title: 'Thermal / 01', description: 'An aluminium heat sink study that moves hot spots away from the work surface.', tags: ['FEA', 'Thermal', 'CNC'], accent: 'gold', metric: '14°C', metricLabel: 'peak drop', icon: Sparkles },
    ], signal: 'Currently iterating on a compliant gripper', availability: 'Open to product design + robotics internships · autumn 2026', motif: 'MOTION / 120 RPM',
  },
  CIVIL: {
    shortBranch: 'CIVIL', branchName: 'Civil Engineering', eyebrow: '04 / 06  ·  DESIGNING WHAT HOLDS',
    headline: 'I give strong ideas a place to stand.', deck: 'A civil engineer interested in resilient places — connecting structural thinking, careful materials, and the quiet choreography of a city.',
    specialties: ['Structural systems', 'Sustainable materials', 'Urban water'], about: 'I am Aanya Rao, a third-year civil engineering student at Vellore Institute of Technology. I am drawn to infrastructure that earns trust over decades: clear in its forces, generous in its use, and honest about its material footprint.',
    approach: 'Every line on a drawing has a consequence in the ground. I keep the model legible, the assumptions visible, and the people in the room.',
    skills: [{ name: 'AutoCAD · Revit', level: 89 }, { name: 'STAAD.Pro · ETABS', level: 83 }, { name: 'GIS · QGIS', level: 75 }, { name: 'Materials testing', level: 81 }],
    stats: [{ value: '9', label: 'structural models' }, { value: '3.68', label: 'current GPA / 4.0' }, { value: '2.4 t', label: 'load tested' }],
    projects: [
      { number: '01', title: 'Rain / Room', description: 'A campus water study that turns a monsoon roof into a reliable, measurable resource.', tags: ['GIS', 'Hydrology', 'Data'], accent: 'copper', metric: '62%', metricLabel: 'runoff captured', icon: Ruler },
      { number: '02', title: 'Low / Span', description: 'A light-footprint pedestrian canopy exploring bamboo, joints, and repeatable assembly.', tags: ['Bamboo', 'Structures', 'Detail'], accent: 'teal', metric: '4.6 m', metricLabel: 'clear span', icon: CircuitBoard },
      { number: '03', title: 'Soil Notes', description: 'A field-ready soil classification kit for faster decisions before a foundation is poured.', tags: ['Geotech', 'Field kit', 'Testing'], accent: 'gold', metric: '27 min', metricLabel: 'test to result', icon: Sparkles },
    ], signal: 'Currently mapping a campus drainage catchment', availability: 'Open to structural + climate resilience internships · autumn 2026', motif: 'LOAD / 2.4 TONNES',
  },
  AIML: {
    shortBranch: 'AIML', branchName: 'Artificial Intelligence & Machine Learning', eyebrow: '05 / 06  ·  TEACHING MACHINES TO NOTICE',
    headline: 'I build intelligence you can inspect.', deck: 'An AI/ML engineer focused on useful, explainable systems — where good data, careful evaluation, and human context matter as much as the model.',
    specialties: ['Applied ML', 'Computer vision', 'Responsible AI'], about: 'I am Aanya Rao, a third-year AI & ML student at Vellore Institute of Technology. I enjoy the whole loop: finding the signal in a dataset, training a model, and making its decision legible to the person who needs it.',
    approach: 'I am suspicious of magic. A strong baseline, a hard test set, and an honest failure mode make better products than a clever demo.',
    skills: [{ name: 'Python · PyTorch', level: 92 }, { name: 'Computer vision', level: 86 }, { name: 'Data pipelines · SQL', level: 81 }, { name: 'Model evaluation', level: 88 }],
    stats: [{ value: '18', label: 'models shipped' }, { value: '3.91', label: 'current GPA / 4.0' }, { value: '1.2m', label: 'rows evaluated' }],
    projects: [
      { number: '01', title: 'Field Notes', description: 'A small vision model that spots crop stress early, with confidence and uncertainty in the same frame.', tags: ['PyTorch', 'Vision', 'Edge'], accent: 'copper', metric: '89.4%', metricLabel: 'held-out F1', icon: BrainCircuit },
      { number: '02', title: 'Clearcase', description: 'A searchable research assistant that cites the exact sentence behind every answer.', tags: ['RAG', 'Python', 'NLP'], accent: 'teal', metric: '0.91', metricLabel: 'citation precision', icon: Code2 },
      { number: '03', title: 'Drift / 01', description: 'A quiet monitoring layer that catches when a live model stops seeing the world it learned.', tags: ['MLOps', 'Metrics', 'Alerts'], accent: 'gold', metric: '11 min', metricLabel: 'time to notice', icon: Sparkles },
    ], signal: 'Currently evaluating a multilingual vision model', availability: 'Open to applied AI + data internships · autumn 2026', motif: 'MODEL / 0.91 F1',
  },
  CSE: {
    shortBranch: 'CSE', branchName: 'Computer Science & Engineering', eyebrow: '06 / 06  ·  MAKING COMPLEXITY FEEL LIGHT',
    headline: 'I turn careful code into calm tools.', deck: 'A computer scientist building thoughtful software at the intersection of systems, interface, and the small details that make technology feel dependable.',
    specialties: ['Full-stack systems', 'Developer tooling', 'Human interfaces'], about: 'I am Aanya Rao, a third-year CSE student at Vellore Institute of Technology. I care about the layers beneath a polished screen: fast feedback, clear boundaries, and systems that stay understandable when they grow.',
    approach: 'I write the smallest thing that can teach me something. Then I make the next version easier for someone else to change.',
    skills: [{ name: 'TypeScript · React', level: 93 }, { name: 'Python · APIs', level: 87 }, { name: 'Systems · Docker', level: 74 }, { name: 'SQL · data modelling', level: 84 }],
    stats: [{ value: '23', label: 'tools released' }, { value: '3.88', label: 'current GPA / 4.0' }, { value: '99.3%', label: 'test suite green' }],
    projects: [
      { number: '01', title: 'Relay', description: 'A local-first lab notebook that keeps field notes useful even when the network disappears.', tags: ['TypeScript', 'SQLite', 'PWA'], accent: 'copper', metric: '180 ms', metricLabel: 'interaction budget', icon: Code2 },
      { number: '02', title: 'Queue / 02', description: 'A visual job runner for small teams that makes background work feel observable instead of mysterious.', tags: ['Node', 'Redis', 'Workers'], accent: 'teal', metric: '4.6×', metricLabel: 'faster triage', icon: CircuitBoard },
      { number: '03', title: 'Signal UI', description: 'An accessible component kit for dashboards where dense information still has a rhythm.', tags: ['React', 'A11y', 'Design'], accent: 'gold', metric: '41', metricLabel: 'tested patterns', icon: Sparkles },
    ], signal: 'Currently shaping a local-first developer tool', availability: 'Open to product engineering + frontend internships · autumn 2026', motif: 'BUILD / 99.3% GREEN',
  },
};

const queryClient = new QueryClient();
function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span><i /></div>;
}

function Home() {
  const [branch, setBranch] = useState<Branch>('ECE');
  const [menuOpen, setMenuOpen] = useState(false);
  const [switching, setSwitching] = useState(false);
  const data = portfolioData[branch];
  useEffect(() => { document.title = `Aanya Rao — ${data.shortBranch} Engineering`; }, [data.shortBranch]);
  const handleBranchChange = (nextBranch: Branch) => {
    if (nextBranch === branch) return;
    setSwitching(true); window.setTimeout(() => setSwitching(false), 480); setBranch(nextBranch);
  };
  const jump = (id: string) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };
  return (
    <main className={`portfolio-shell branch-${branch.toLowerCase()} ${switching ? 'is-switching' : ''}`}>
      <div className="grain" aria-hidden="true" />
      <header className="site-header">
        <button className="brand-mark" onClick={() => jump('top')} data-testid="button-brand-home" aria-label="Back to top"><span className="brand-symbol"><span /></span><span>AR<span className="brand-dot">.</span></span></button>
        <nav className={`desktop-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Primary navigation">
          {['about', 'skills', 'projects', 'contact'].map((item, index) => <button key={item} onClick={() => jump(item)} data-testid={`link-nav-${item}`}><span>0{index + 1}</span>{item}</button>)}
        </nav>
        <div className="header-actions">
          <label className="branch-control" data-testid="label-branch-selector"><span className="branch-led" /><span className="branch-control-label">discipline</span>
            <select value={branch} onChange={(event) => handleBranchChange(event.target.value as Branch)} aria-label="Select engineering branch" data-testid="select-engineering-branch">
              {(Object.keys(portfolioData) as Branch[]).map((option) => <option value={option} key={option}>{option}</option>)}
            </select>
          </label>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} data-testid="button-mobile-menu">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </header>
      <div id="top" className="hero-wrap">
        <section className="hero section-frame" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow reveal" data-testid="text-hero-eyebrow">{data.eyebrow}</div>
            <p className="hero-kicker reveal reveal-delay-1"><span className="pulse-dot" /> Aanya Rao · {data.branchName}</p>
            <h1 id="hero-title" className="hero-title reveal reveal-delay-2" data-testid="text-hero-headline">{data.headline.split(' ').map((word, index) => <span key={`${word}-${index}`} className={index > 3 ? 'accent-word' : ''}>{word} </span>)}</h1>
            <p className="hero-deck reveal reveal-delay-3" data-testid="text-hero-description">{data.deck}</p>
            <div className="hero-actions reveal reveal-delay-4"><button className="button-primary" onClick={() => jump('projects')} data-testid="button-view-projects">See the work <ArrowDownRight size={17} /></button><a className="text-link" href="mailto:aanya.rao.engineers@gmail.com" data-testid="link-hero-email">Let&apos;s talk <MoveRight size={17} /></a></div>
          </div>
          <div className="hero-visual reveal reveal-delay-2" aria-label={`${branch} technical motif`} data-testid="visual-circuit-board"><div className="visual-caption caption-top">LAB NOTE / {data.eyebrow.slice(0, 2).trim()}</div><div className="circuit-orbit orbit-one" /><div className="circuit-orbit orbit-two" /><div className="motif-lines" /><div className="circuit-core"><span>{branch}</span><i /></div><div className="trace trace-a"><i /><i /></div><div className="trace trace-b"><i /><i /></div><div className="trace trace-c"><i /><i /></div><div className="visual-caption caption-bottom">{data.motif}</div></div>
        </section>
        <div className="hero-ticker" aria-label="Current engineering status"><span data-testid="status-current-work"><span className="status-dot" /> {data.signal}</span><span className="ticker-rule" /><span>VIT · 2026</span><span className="ticker-rule" /><span>011 / 100 / 010</span></div>
      </div>
      <section id="about" className="section-frame about-section"><SectionLabel number="01">The person behind the prototype</SectionLabel><div className="about-grid"><h2 className="section-title" data-testid="heading-about">Curiosity is a <em>technical skill.</em></h2><div className="about-copy"><p className="lead-copy" data-testid="text-about-copy">{data.about}</p><p data-testid="text-about-approach">{data.approach}</p><div className="specialty-list" data-testid="list-specialties">{data.specialties.map((specialty, index) => <span key={specialty}><b>0{index + 1}</b>{specialty}</span>)}</div></div></div><div className="stats-row" data-testid="list-stats">{data.stats.map((stat) => <div className="stat" key={stat.label}><strong data-testid={`text-stat-value-${stat.label.replace(/[^a-z0-9]/gi, '-').toLowerCase()}`}>{stat.value}</strong><span>{stat.label}</span></div>)}<div className="stat-note"><ArrowUpRight size={18} /><span>Numbers from the<br />actual notebook.</span></div></div></section>
      <section id="skills" className="skills-band"><div className="section-frame"><SectionLabel number="02">Tools I reach for first</SectionLabel><div className="skills-grid"><h2 className="section-title" data-testid="heading-skills">A practical<br /><em>toolkit.</em></h2><div className="skills-list" data-testid="list-skills">{data.skills.map((skill) => <div className="skill-row" key={skill.name} data-testid={`skill-${skill.name.replace(/[^a-z0-9]/gi, '-').toLowerCase()}`}><div className="skill-meta"><span>{skill.name}</span><small>{skill.level}%</small></div><div className="skill-track"><span style={{ width: `${skill.level}%` }} /></div></div>)}</div><div className="skills-aside"><Code2 size={24} /><span>Always learning<br />one layer deeper.</span></div></div></div></section>
      <section id="projects" className="section-frame projects-section"><SectionLabel number="03">Selected experiments</SectionLabel><div className="projects-heading"><h2 className="section-title" data-testid="heading-projects">Things I&apos;ve<br /><em>made real.</em></h2><p>From a rough hypothesis to a result that survives the bench. Here are a few recent rabbit holes.</p></div><div className="project-list" data-testid="list-projects">{data.projects.map((project) => { const ProjectIcon = project.icon; return <article className={`project-card ${project.accent}`} key={project.title} data-testid={`card-project-${project.number}`}><div className="project-topline"><span>{project.number} / 03</span><ProjectIcon size={21} /></div><div className="project-body"><div><h3 data-testid={`text-project-title-${project.number}`}>{project.title}</h3><p>{project.description}</p></div><div className="project-metric"><strong>{project.metric}</strong><span>{project.metricLabel}</span></div></div><div className="project-footer"><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><button className="project-arrow" onClick={() => jump('contact')} aria-label={`Discuss ${project.title} project`} data-testid={`button-project-${project.number}`}><ExternalLink size={18} /></button></div></article>; })}</div></section>
      <section id="contact" className="contact-section"><div className="section-frame contact-inner"><SectionLabel number="04">Open channel</SectionLabel><div className="contact-content"><div><p className="eyebrow">Have a good problem?</p><h2 className="contact-title">Let&apos;s make<br /><em>something useful.</em></h2></div><div className="contact-cta"><p data-testid="text-contact-availability">{data.availability}</p><a className="button-primary" href="mailto:aanya.rao.engineers@gmail.com?subject=Hello%20Aanya" data-testid="link-contact-email">Send a signal <Send size={16} /></a></div></div><div className="contact-bottom"><span>AR / {branch} / 2026</span><div className="social-links"><a href="https://github.com" target="_blank" rel="noreferrer" data-testid="link-github"><Github size={17} /> GitHub</a><a href="https://linkedin.com" target="_blank" rel="noreferrer" data-testid="link-linkedin"><Linkedin size={17} /> LinkedIn</a></div><span>Built with measured optimism.</span></div></div></section>
    </main>
  );
}

function Router() {
  return <ErrorBoundary resetKey={useLocation()[0]}><Switch><Route path="/" component={Home} /><Route component={NotFound} /></Switch></ErrorBoundary>;
}
function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Router /></WouterRouter><Toaster /></TooltipProvider></QueryClientProvider>;
}
export default App;