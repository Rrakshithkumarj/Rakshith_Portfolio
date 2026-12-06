import { useState, useEffect } from "react";
import { motion } from "motion/react";

// Local lightweight icons
function makeIcon(symbol) {
  return function LocalIcon({ size = 24, className = "" }) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center font-semibold leading-none ${className}`}
        style={{
          width: size,
          height: size,
          fontSize: Math.max(12, size * 0.78),
        }}
      >
        {symbol}
      </span>
    );
  };
}

const Code2 = makeIcon("</>");
const Menu = makeIcon("☰");
const X = makeIcon("×");
const ArrowUpRight = makeIcon("↗");
const Linkedin = makeIcon("in");
const Mail = makeIcon("✉");
const Phone = makeIcon("☎");
const MapPin = makeIcon("⌖");
const GraduationCap = makeIcon("▱");
const BriefcaseBusiness = makeIcon("▣");
const Download = makeIcon("↓");
const ExternalLink = makeIcon("↗");
const Terminal = makeIcon(">_");
const Database = makeIcon("▤");
const Globe = makeIcon("◎");
const Smartphone = makeIcon("▯");
const Layers = makeIcon("▱");
const Monitor = makeIcon("▭");
const ChevronDown = makeIcon("⌄");
const Send = makeIcon("➤");
const CheckCircle2 = makeIcon("✓");
const Sparkles = makeIcon("✦");

const profile = {
  name: "Rakshith Kumar",
  initials: "RK",
  role: "Full Stack Developer",
  location: "Bengaluru, India",
  email: "rakshithjohnrk@gmaill.com",
  phone: "+91 9742401265",
  github: "https://github.com/Rrakshithkumarj",
  linkedin: "https://www.linkedin.com/",
  resume: "/Rakshith_Resume.pdf",
};

const skills = [
  {
    category: "Frontend Development",
    icon: Monitor,
    items: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Backend Development",
    icon: Terminal,
    items: ["Python", "Django", "Django REST Framework"],
  },
  {
    category: "Database",
    icon: Database,
    items: ["SQLite", "PostgreSQL", "SQL"],
  },
  {
    category: "Tools & Technologies",
    icon: Layers,
    items: ["Git", "GitHub", "VS Code", "REST APIs", "UI/UX"],
  },
];

const projects = [
  {
    number: "01",
    name: "Montra",
    type: "Personal Finance Management",
    description:
      "A personal finance management platform designed to help users track expenses, manage budgets, organize transactions and understand their financial habits.",
    technologies: ["React", "Tailwind CSS", "Django REST", "SQLite"],
    status: "In Development",
    icon: Database,
  },
  {
    number: "02",
    name: "Paperstock",
    type: "Inventory Management System",
    description:
      "A stationery shop management application for handling inventory, sales, employee activities, stock alerts and product management.",
    technologies: ["React", "Django", "SQLite", "JavaScript"],
    status: "In Development",
    icon: Layers,
  },
  {
    number: "03",
    name: "Event Engineers",
    type: "Event Management System",
    description:
      "An integrated event management and business operations system with public-facing pages and dedicated administration and worker interfaces.",
    technologies: ["React", "Django", "PostgreSQL", "Android"],
    status: "In Development",
    icon: Globe,
  },
];

const education = [
  {
    degree: "SSLC",
    institution: "St. Joseph's University, Bengaluru",
    period: "2022",
    description:
      "Specialization in Computer Science and Information Technology.",
  },
  {
    degree: "PUC",
    institution: "St. Joseph's University, Bengaluru",
    period: "2022 – 2024",
    description:
      "Specialization in Computer Science and Information Technology.",
  },
  {
    degree: "Bachelor of Computer Applications",
    institution: "St. Joseph's University, Bengaluru",
    period: "2024 – 2027",
    description:
      "Specialization in Computer Science and Information Technology.",
  },
];

const certifications = [
  {
    name: "AWS Cloud Practitioner Essentials",
    provider: "Amazon Web Services",
    detail: "Cloud computing fundamentals",
    file: "/certificates/aws-cloud-practitioner-essentials.pdf",
  },
  {
    name: "Artificial Intelligence and Machine Learning using Python",
    provider: "Amazon Web Services",
    detail: "Cloud computing fundamentals",
    file: "/certificates/ai-ml-python.pdf",
  },
  {
    name: "UI/UX Designing",
    provider: "Amazon Web Services",
    detail: "Cloud computing fundamentals",
    file: "/certificates/ui-ux-designing.pdf",
  },
];

function SectionTitle({ label, title, description }) {
  return (
    <div className="mb-14">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#a3ff5f]">
        {label}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
        {title}
        <span className="text-[#a3ff5f]">.</span>
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-7 text-gray-400">
          {description}
        </p>
      )}
    </div>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Education", "#education"],
    ["Contact", "#contact"],
  ];

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/[0.07] bg-[#080b08]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <a
          href="#home"
          className="text-2xl font-black tracking-tighter text-white"
        >
          RAKSHITH<span className="text-[#a3ff5f]">.</span>DEV
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm text-gray-400 transition hover:text-[#a3ff5f]"
            >
              {label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-full border border-[#a3ff5f]/40 px-5 py-2.5 text-sm font-semibold text-[#a3ff5f] transition hover:bg-[#a3ff5f] hover:text-black md:block"
        >
          Let's Talk <ArrowUpRight className="ml-1 inline" size={15} />
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#080b08] px-6 py-5 md:hidden">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-white/[0.06] py-3 text-gray-300 hover:text-[#a3ff5f]"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32 lg:px-10"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-[#a3ff5f]/[0.07] blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[350px] w-[350px] rounded-full bg-[#a3ff5f]/[0.04] blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.3fr_0.7fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#a3ff5f]/20 bg-[#a3ff5f]/[0.06] px-4 py-2 text-sm text-[#a3ff5f]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#a3ff5f]" />
            Available for opportunities
          </div>

          <p className="mb-4 text-lg text-gray-400">
            Hello, I'm {profile.name}
          </p>

          <h1 className="text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-7xl lg:text-8xl">
            Building
            <br />
            <span className="text-[#a3ff5f]">Digital</span>
            <br />
            Experiences.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
            I'm a computer applications student passionate about software
            development, modern web technologies and creating useful digital
            experiences.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-[#a3ff5f] px-7 py-4 font-bold text-black transition hover:scale-105 hover:bg-white"
            >
              Explore My Work <ArrowUpRight className="ml-2 inline" size={18} />
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:border-[#a3ff5f] hover:text-[#a3ff5f]"
            >
              Contact Me
            </a>

            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#a3ff5f]/40 px-7 py-4 font-semibold text-[#a3ff5f] transition hover:bg-[#a3ff5f] hover:text-black"
            >
              View Resume <ArrowUpRight className="ml-1 inline" size={18} />
            </a>

            <a
              href={profile.resume}
              download="Rakshith_Resume.pdf"
              className="rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:border-[#a3ff5f] hover:text-[#a3ff5f]"
            >
              Download Resume <Download className="ml-1 inline" size={18} />
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <MapPin size={16} className="text-[#a3ff5f]" />
              {profile.location}
            </span>
            <span className="flex items-center gap-2">
              <Code2 size={16} className="text-[#a3ff5f]" />
              {profile.role}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto flex w-full max-w-sm items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full bg-[#a3ff5f]/10 blur-3xl" />
          <div className="relative flex aspect-square w-full max-w-[380px] items-center justify-center rounded-[3rem] border border-[#a3ff5f]/20 bg-gradient-to-br from-[#172016] to-[#090c09] shadow-[0_0_80px_rgba(163,255,95,0.08)]">
            <div className="absolute inset-5 rounded-[2.5rem] border border-white/[0.06]" />
            <div className="text-center">
              <p
                className="font-black tracking-tighter text-white text-center whitespace-nowrap"
                style={{ fontSize: "56px", lineHeight: 1.1 }}
              >
                RAKSHITH<span className="text-[#a3ff5f]">.</span>
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.4em] text-gray-500">
                Developer Portfolio
              </p>
            </div>
            <div className="absolute -right-5 top-16 rounded-2xl border border-[#a3ff5f]/20 bg-[#101710] p-4 text-[#a3ff5f] shadow-xl">
              <Code2 size={27} />
            </div>
            <div className="absolute -bottom-5 -left-5 rounded-2xl border border-[#a3ff5f]/20 bg-[#101710] p-4 text-[#a3ff5f] shadow-xl">
              <Terminal size={27} />
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 transition hover:text-[#a3ff5f]"
        aria-label="Scroll to About"
      >
        <ChevronDown className="animate-bounce" size={25} />
      </a>
    </section>
  );
}

function About() {
  const highlights = [
    ["01", "Problem Solving"],
    ["02", "Continuous Learning"],
    ["03", "Building Projects"],
    ["04", "Creative Thinking"],
  ];

  return (
    <section id="about" className="px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          label="01 / About Me"
          title="A little about me"
          description="The person behind the code."
        />

        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold leading-relaxed text-white sm:text-3xl">
              I enjoy turning ideas into{" "}
              <span className="text-[#a3ff5f]">
                practical digital solutions.
              </span>
            </h3>
            <p className="mt-7 leading-8 text-gray-400">
              I'm Rakshith Kumar, a BCA student specializing in Computer Science
              and Information Technology. My interests include full-stack
              development, backend systems, databases and user interface design.
            </p>
            <p className="mt-5 leading-8 text-gray-400">
              I enjoy learning by building projects, experimenting with
              technologies and understanding how complete applications work from
              frontend to backend.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-[#a3ff5f] hover:gap-4"
            >
              Get in touch <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.map(([number, title]) => (
              <div
                key={number}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-7 transition hover:border-[#a3ff5f]/40"
              >
                <p className="text-sm text-[#a3ff5f]">{number}</p>
                <h4 className="mt-8 text-lg font-bold text-white">{title}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section
      id="skills"
      className="border-y border-white/[0.06] bg-[#0b0f0b] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          label="02 / Technical Skills"
          title="My tech stack"
          description="Technologies and tools I am learning and using in my development journey."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {skills.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-3xl border border-white/10 bg-[#101510] p-8 transition hover:border-[#a3ff5f]/30"
              >
                <div className="mb-7 flex items-center gap-4">
                  <div className="rounded-xl bg-[#a3ff5f]/10 p-3 text-[#a3ff5f]">
                    <Icon size={23} />
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-gray-300 transition hover:border-[#a3ff5f]/40 hover:text-[#a3ff5f]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          label="03 / Selected Work"
          title="Projects I've built"
          description="A look at the applications and systems I'm currently developing."
        />

        <div className="space-y-5">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group grid gap-8 rounded-3xl border border-white/10 bg-[#0d110d] p-7 transition hover:border-[#a3ff5f]/40 sm:p-10 lg:grid-cols-[100px_1fr_auto]"
              >
                <div className="flex items-start justify-between lg:block">
                  <span className="text-3xl font-black text-[#a3ff5f]/40">
                    {project.number}
                  </span>
                  <div className="rounded-2xl bg-[#a3ff5f]/10 p-4 text-[#a3ff5f] lg:mt-8 lg:inline-block">
                    <Icon size={28} />
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#a3ff5f]">
                    {project.type}
                  </p>
                  <h3 className="mt-3 text-3xl font-bold text-white">
                    {project.name}
                  </h3>
                  <p className="mt-4 max-w-2xl leading-7 text-gray-400">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-start lg:justify-end">
                  <span className="rounded-full border border-[#a3ff5f]/20 bg-[#a3ff5f]/[0.06] px-4 py-2 text-xs text-[#a3ff5f]">
                    {project.status}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Education() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!selectedCertificate) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedCertificate]);

  const openCertificate = (certificate) => {
    setSelectedCertificate(certificate);
    setToast("Certificate opened successfully");
  };

  return (
    <section
      id="education"
      className="border-y border-white/[0.06] bg-[#0b0f0b] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          label="04 / Education"
          title="Academic journey"
          description="My education and continuous learning."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {education.map((item) => (
            <div
              key={item.degree}
              className="rounded-3xl border border-white/10 bg-[#101510] p-8"
            >
              <div className="mb-6 inline-flex rounded-xl bg-[#a3ff5f]/10 p-4 text-[#a3ff5f]">
                <GraduationCap size={28} />
              </div>

              <p className="text-sm font-semibold text-[#a3ff5f]">
                {item.period}
              </p>

              <h3 className="mt-3 text-2xl font-bold text-white">
                {item.degree}
              </h3>

              <p className="mt-3 text-gray-300">{item.institution}</p>

              <p className="mt-4 leading-7 text-gray-500">{item.description}</p>
            </div>
          ))}

          {certifications.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => openCertificate(item)}
              className="group rounded-3xl border border-white/10 bg-[#101510] p-8 text-left transition hover:border-[#a3ff5f]/40"
            >
              <div className="mb-6 inline-flex rounded-xl bg-[#a3ff5f]/10 p-4 text-[#a3ff5f]">
                <Sparkles size={27} />
              </div>

              <p className="text-sm font-semibold text-[#a3ff5f]">
                Certification
              </p>

              <h3 className="mt-3 text-2xl font-bold text-white">
                {item.name}
              </h3>

              <p className="mt-3 text-gray-300">{item.provider}</p>

              <p className="mt-4 text-gray-500">{item.detail}</p>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#a3ff5f]">
                View Certificate
                <ArrowUpRight size={17} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 25 }}
          className="fixed bottom-8 right-6 z-[120] flex items-center gap-3 rounded-2xl border border-[#a3ff5f]/30 bg-[#101710] px-6 py-4 text-white shadow-2xl"
          role="status"
        >
          <CheckCircle2 size={22} className="text-[#a3ff5f]" />
          <span className="text-sm font-medium">{toast}</span>
        </motion.div>
      )}

      {/* Certificate Preview Modal */}
      {selectedCertificate && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setSelectedCertificate(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#a3ff5f]/20 bg-[#101510] shadow-[0_0_60px_rgba(163,255,95,0.08)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 p-5">
              <div>
                <h3 className="font-bold text-white">
                  {selectedCertificate.name}
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedCertificate.provider}
                </p>
              </div>

              <button
                onClick={() => setSelectedCertificate(null)}
                className="rounded-xl border border-white/10 p-2 text-gray-400 transition hover:border-red-400 hover:text-red-400"
                aria-label="Close certificate"
              >
                <X size={22} />
              </button>
            </div>

            <div className="min-h-[350px] flex-1 bg-white">
              <iframe
                src={selectedCertificate.file}
                title={selectedCertificate.name}
                className="h-[65vh] w-full"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 p-5">
              <span className="text-sm text-[#a3ff5f]">
                Certificate preview
              </span>

              <div className="flex flex-wrap gap-3">
                <a
                  href={selectedCertificate.file}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#a3ff5f] hover:text-[#a3ff5f]"
                >
                  Open PDF ↗
                </a>

                <a
                  href={selectedCertificate.file}
                  download
                  className="rounded-full bg-[#a3ff5f] px-5 py-3 text-sm font-bold text-black transition hover:bg-white"
                >
                  Download Certificate ↓
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          label="05 / Journey"
          title="Learning by doing"
          description="My current focus is on developing practical skills through academic and personal projects."
        />

        <div className="rounded-3xl border border-white/10 bg-[#0d110d] p-8 sm:p-10">
          <div className="flex items-start gap-5">
            <div className="rounded-2xl bg-[#a3ff5f]/10 p-4 text-[#a3ff5f]">
              <BriefcaseBusiness size={28} />
            </div>
            <div>
              <p className="text-sm text-[#a3ff5f]">2024 – Present</p>
              <h3 className="mt-2 text-2xl font-bold text-white">
                Student Developer
              </h3>
              <p className="mt-2 text-gray-400">
                Academic learning, independent practice and project development.
              </p>
              <p className="mt-5 max-w-3xl leading-7 text-gray-500">
                Exploring frontend and backend development, working with
                databases, building full-stack applications and improving
                software development fundamentals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-white/[0.06] bg-[#0b0f0b] px-6 py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          label="06 / Contact"
          title="Let's build something"
          description="Have an opportunity, idea or project in mind? I'd be happy to connect."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="text-4xl font-black leading-tight text-white sm:text-5xl">
              Have an idea?
              <br />
              <span className="text-[#a3ff5f]">Let's talk.</span>
            </h3>
            <p className="mt-6 max-w-md leading-8 text-gray-400">
              I'm interested in connecting with developers, exploring
              opportunities and collaborating on meaningful projects.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#a3ff5f] px-7 py-4 font-bold text-black transition hover:scale-105"
            >
              <Mail size={18} /> Send an Email <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition hover:border-[#a3ff5f]/40"
            >
              <Mail className="text-[#a3ff5f]" size={23} />
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="mt-1 text-white">{profile.email}</p>
              </div>
              <ArrowUpRight className="ml-auto text-gray-500" size={19} />
            </a>

            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition hover:border-[#a3ff5f]/40"
            >
              <Phone className="text-[#a3ff5f]" size={23} />
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="mt-1 text-white">{profile.phone}</p>
              </div>
              <ArrowUpRight className="ml-auto text-gray-500" size={19} />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition hover:border-[#a3ff5f]/40"
            >
              <Code2 className="text-[#a3ff5f]" size={23} />
              <div>
                <p className="text-sm text-gray-500">GitHub</p>
                <p className="mt-1 text-white">Explore my repositories</p>
              </div>
              <ExternalLink className="ml-auto text-gray-500" size={19} />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition hover:border-[#a3ff5f]/40"
            >
              <Linkedin className="text-[#a3ff5f]" size={23} />
              <div>
                <p className="text-sm text-gray-500">LinkedIn</p>
                <p className="mt-1 text-white">Connect professionally</p>
              </div>
              <ExternalLink className="ml-auto text-gray-500" size={19} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/[0.07] px-6 py-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <a
          href="#home"
          className="text-xl font-black tracking-tighter text-white"
        >
          RAKSHITH<span className="text-[#a3ff5f]">.</span>DEV
        </a>
        <p className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Rakshith Kumar. Built with passion.
        </p>
        <a
          href="#home"
          className="text-sm text-gray-400 transition hover:text-[#a3ff5f]"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b08] font-sans text-white selection:bg-[#a3ff5f] selection:text-black">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}
