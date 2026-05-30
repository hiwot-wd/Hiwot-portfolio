import React, { useState } from "react";
import {
  Briefcase,
  Code,
  Mail,
  ExternalLink,
  Menu,
  X,
  Monitor,
  ChevronRight,
} from "lucide-react";

const CLOUD_NAME = "dhtbqmkyd";

// Auto-format + auto-quality for best performance (WebP/AVIF where supported)
const Q = "f_auto,q_auto";

function heroImage(publicId) {
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${Q},w_800/${publicId}`;
}

function cloudinaryImage(publicId) {
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${Q},w_400,h_300,c_fill,g_auto/${publicId}`;
}

function cloudinaryVideo(publicId) {
  return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/q_auto/${publicId}.mp4`;
}

function cloudinaryVideoPoster(publicId) {
  return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${Q},w_600/${publicId}.jpg`;
}

const workExperience = [
  {
    id: "samples/landscapes/nature-mountains",
    title: "Senior Designer",
    company: "Horizon Studio",
  },
  { id: "samples/two-ladies", title: "Product Lead", company: "Layers" },
  {
    id: "samples/ecommerce/leather-bag-gray",
    title: "Full Stack Developer",
    company: "Archetype",
  },
  {
    id: "samples/animals/reindeer",
    title: "Creative Director",
    company: "Monograph",
  },
  { id: "samples/food/dessert", title: "UX Researcher", company: "Fieldwork" },
  {
    id: "samples/landscapes/beach-boat",
    title: "Visual Engineer",
    company: "Construct",
  },
];

const codeProjects = [
  {
    title: "FlipMaster",
    emoji: "🃏",
    desc: "A browser-based memory game built with JavaScript, HTML, and CSS. Players flip cards to match pairs, challenging their memory and focus. Features a clean interface, responsive design, and fluid animations.",
    stack: ["JavaScript", "HTML", "CSS"],
    color: "from-fuchsia-500 to-pink-400",
    bg: "bg-fuchsia-50",
    border: "border-fuchsia-200",
    link: "#",
  },
  {
    title: "Events Startup App",
    emoji: "🎉",
    desc: "A backend platform for an events startup built with Node.js, Express, and PostgreSQL. Users can sign up, browse and reserve events, and manage bookings — with secure authentication, data validation, and error handling.",
    stack: ["Node.js", "Express", "PostgreSQL"],
    color: "from-rose-500 to-amber-400",
    bg: "bg-rose-50",
    border: "border-rose-200",
    link: "#",
  },
];

const videoProjects = [
  {
    id: "samples/elephants",
    title: "Global Retail Redesign",
    desc: "End-to-end redesign of a global retail experience, from visual direction to component architecture.",
    offset: 5,
  },
  {
    id: "samples/sea-turtle",
    title: "Mobile Banking App",
    desc: "A mobile-first product prototype focused on accessibility, clarity, and trust.",
    offset: 10,
  },
  {
    id: "samples/cld-sample-video",
    title: "Internal Analytics Platform",
    desc: "A data visualization project that reduced manual reporting work through reusable dashboards.",
    offset: 15,
  },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-rose-100">
      <nav className="fixed top-0 w-full z-50 bg-linear-to-r from-fuchsia-600 via-pink-500 to-rose-400 shadow-lg shadow-pink-200/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Animated backend logo */}
            <div className="logo-glow w-9 h-9 rounded-full bg-white/20 border-2 border-white/60 flex items-center justify-center">
              <Monitor size={18} className="logo-spin text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-widest text-white drop-shadow">
              HIWOT
            </span>
          </div>

          <div className="hidden md:flex gap-6 text-sm text-white/80 tracking-wide font-medium">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Skills
            </a>
            <a href="#education" className="hover:text-white transition-colors">
              Education
            </a>
            <a
              href="#contact"
              className="px-4 py-1.5 bg-white text-pink-600 rounded-full font-semibold hover:bg-pink-50 transition-all hover:scale-105"
            >
              Contact
            </a>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden px-6 pb-6 flex flex-col gap-4 text-white/90 bg-fuchsia-600/95 border-t border-white/20">
            <a href="#about" onClick={() => setIsMenuOpen(false)}>
              About
            </a>
            <a href="#projects" onClick={() => setIsMenuOpen(false)}>
              Projects
            </a>
            <a href="#skills" onClick={() => setIsMenuOpen(false)}>
              Skills
            </a>
            <a href="#education" onClick={() => setIsMenuOpen(false)}>
              Education
            </a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>
              Contact
            </a>
          </div>
        )}
      </nav>

      <header
        id="about"
        className="min-h-screen flex items-center pt-20 px-6 bg-linear-to-br from-amber-50/60 via-white to-rose-50/40"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center py-20">
          <div className="flex justify-center md:justify-end">
            <div className="w-72 sm:w-80 md:w-full md:max-w-sm lg:max-w-md rounded-3xl overflow-hidden shadow-xl ring-1 ring-rose-100">
              <img
                src={heroImage("Hiwot-Adane_dp4evx.jpg")}
                alt="Hiwot Adane — M&E Specialist and Back-End Developer"
                width="800"
                height="900"
                fetchpriority="high"
                decoding="async"
                className="w-full object-cover"
              />
            </div>
          </div>

          <div className="text-center md:text-left">
            <p className="text-sm md:text-base font-semibold mb-2 text-rose-400">
              Hello World 👋🏾
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-3 leading-tight bg-linear-to-r from-rose-500 to-amber-400 bg-clip-text text-transparent">
              I am Hiwot
            </h1>
            <p className="text-lg md:text-xl font-medium text-zinc-900 mb-4">
              M&amp;E Specialist &amp; Back-End Developer
            </p>

            <p className="text-sm md:text-base text-zinc-500 font-light leading-relaxed mb-8 max-w-lg">
              I am a Data and Monitoring & Evaluation (M&E) specialist with over
              ten years of experience designing data systems and delivering
              analysis for international NGOs and public health programmes. I
              work with tools such as SQL, Power BI, Excel, and DHIS2 to turn
              complex data into clear insights that support strategic decisions
              and improve programme performance. My background includes project
              design, monitoring, operational research, and impact assessment,
              and I have worked effectively with diverse teams across sectors. I
              am currently studying backend development at Hack Your Future
              Denmark to expand my technical expertise and strengthen my profile
              as both a backend developer and data specialist.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <a
                href="#contact"
                className="px-10 py-4 bg-rose-400 text-white rounded-full font-semibold hover:bg-rose-500 transition-all hover:scale-105 flex items-center gap-2"
              >
                Get in Touch <ChevronRight size={18} />
              </a>
              <a
                href="#projects"
                className="px-10 py-4 border border-zinc-200 text-zinc-600 rounded-full font-light hover:border-rose-300 hover:text-rose-500 transition-all"
              >
                Explore My Work
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ── Code Project Showcase ── */}
      <section
        id="projects"
        className="py-24 px-6 bg-linear-to-br from-fuchsia-50 via-white to-rose-50"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-14 h-14 bg-linear-to-br from-fuchsia-500 to-pink-400 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-200">
              <Code size={28} className="text-white" />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight uppercase bg-linear-to-r from-fuchsia-600 to-rose-400 bg-clip-text text-transparent">
                My Projects
              </h2>
              <p className="text-zinc-400 text-sm mt-1">
                Things I built from scratch
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {codeProjects.map((project, i) => (
              <div
                key={project.title}
                className={`project-card ${i === 0 ? "card-float" : "card-float-delay"} relative rounded-3xl border-2 ${project.border} ${project.bg} p-8 overflow-hidden shadow-xl`}
              >
                {/* gradient accent blob */}
                <div
                  className={`absolute -top-10 -right-10 w-40 h-40 rounded-full bg-linear-to-br ${project.color} opacity-20 blur-2xl`}
                />

                <div className="relative z-10">
                  <span className="text-5xl mb-4 block">{project.emoji}</span>
                  <h3
                    className={`text-2xl font-extrabold mb-3 bg-linear-to-r ${project.color} bg-clip-text text-transparent`}
                  >
                    {project.title}
                  </h3>
                  <p className="text-zinc-600 text-sm leading-relaxed mb-6">
                    {project.desc}
                  </p>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full text-xs font-bold border border-pink-200 bg-white text-pink-600 shadow-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-white font-semibold text-sm bg-linear-to-r ${project.color} shadow-md hover:scale-105 transition-transform`}
                  >
                    View Project <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Skills Section ── */}
      <section id="skills" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-14">
            <div className="w-14 h-14 bg-linear-to-br from-fuchsia-500 to-rose-400 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-200">
              <Code size={28} className="text-white" />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight uppercase bg-linear-to-r from-fuchsia-600 to-rose-400 bg-clip-text text-transparent">
                Skills
              </h2>
              <p className="text-zinc-400 text-sm mt-1">
                Tools &amp; technologies I work with
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {[
              {
                name: "HTML5",
                emoji: "🌐",
                color: "from-orange-400 to-rose-400",
                bg: "bg-orange-50",
                border: "border-orange-200",
              },
              {
                name: "CSS3",
                emoji: "🎨",
                color: "from-blue-400 to-cyan-400",
                bg: "bg-blue-50",
                border: "border-blue-200",
              },
              {
                name: "JavaScript",
                emoji: "⚡",
                color: "from-yellow-400 to-amber-400",
                bg: "bg-yellow-50",
                border: "border-yellow-200",
              },
              {
                name: "Node.js",
                emoji: "🟢",
                color: "from-green-500 to-emerald-400",
                bg: "bg-green-50",
                border: "border-green-200",
              },
              {
                name: "Git & GitHub",
                emoji: "🐙",
                color: "from-zinc-600 to-zinc-400",
                bg: "bg-zinc-50",
                border: "border-zinc-200",
              },
              {
                name: "PostgreSQL",
                emoji: "🐘",
                color: "from-indigo-500 to-blue-400",
                bg: "bg-indigo-50",
                border: "border-indigo-200",
              },
              {
                name: "Python",
                emoji: "🐍",
                color: "from-sky-500 to-teal-400",
                bg: "bg-sky-50",
                border: "border-sky-200",
              },
              {
                name: "Power BI",
                emoji: "📊",
                color: "from-yellow-500 to-orange-400",
                bg: "bg-amber-50",
                border: "border-amber-200",
              },
            ].map((skill) => (
              <div
                key={skill.name}
                className={`skill-card ${skill.bg} border-2 ${skill.border} rounded-2xl p-6 flex flex-col items-center gap-3 cursor-default`}
              >
                <span className="text-4xl">{skill.emoji}</span>
                <span
                  className={`text-sm font-extrabold tracking-wide bg-linear-to-r ${skill.color} bg-clip-text text-transparent text-center`}
                >
                  {skill.name}
                </span>
                <div
                  className={`h-1 w-12 rounded-full bg-linear-to-r ${skill.color}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Education Section ── */}
      <section
        id="education"
        className="py-24 px-6 bg-linear-to-br from-fuchsia-50 via-white to-pink-50"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-14">
            <div className="w-14 h-14 bg-linear-to-br from-fuchsia-500 to-pink-400 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-200">
              <span className="text-2xl">🎓</span>
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight uppercase bg-linear-to-r from-fuchsia-600 to-rose-400 bg-clip-text text-transparent">
                Education
              </h2>
              <p className="text-zinc-400 text-sm mt-1">
                Academic background &amp; qualifications
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-8 max-w-3xl">
            {/* Masters */}
            <div className="group relative rounded-3xl border-2 border-fuchsia-100 bg-white p-8 shadow-lg hover:-translate-y-2 hover:shadow-fuchsia-200/60 hover:shadow-2xl transition-all duration-300 overflow-hidden">
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-linear-to-br from-fuchsia-400 to-pink-300 opacity-15 blur-2xl group-hover:opacity-30 transition-opacity" />
              <div className="flex items-start gap-5 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-fuchsia-500 to-pink-400 flex items-center justify-center shadow-md shrink-0">
                  <span className="text-xl">📚</span>
                </div>
                <div>
                  <span className="text-xs font-bold tracking-widest uppercase text-fuchsia-400 mb-1 block">
                    Master's Degree
                  </span>
                  <h3 className="text-2xl font-extrabold bg-linear-to-r from-fuchsia-600 to-pink-500 bg-clip-text text-transparent mb-1">
                    Economics
                  </h3>
                  <div className="h-1 w-16 rounded-full bg-linear-to-r from-fuchsia-500 to-pink-400 mb-3" />
                  <p className="text-zinc-500 text-sm font-light">
                    Advanced studies in economic theory, research methods, and
                    data-driven policy analysis.
                  </p>
                </div>
              </div>
            </div>

            {/* Degree */}
            <div className="group relative rounded-3xl border-2 border-rose-100 bg-white p-8 shadow-lg hover:-translate-y-2 hover:shadow-rose-200/60 hover:shadow-2xl transition-all duration-300 overflow-hidden">
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-linear-to-br from-rose-400 to-amber-300 opacity-15 blur-2xl group-hover:opacity-30 transition-opacity" />
              <div className="flex items-start gap-5 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-rose-500 to-amber-400 flex items-center justify-center shadow-md shrink-0">
                  <span className="text-xl">🏫</span>
                </div>
                <div>
                  <span className="text-xs font-bold tracking-widest uppercase text-rose-400 mb-1 block">
                    Bachelor's Degree
                  </span>
                  <h3 className="text-2xl font-extrabold bg-linear-to-r from-rose-500 to-amber-400 bg-clip-text text-transparent mb-1">
                    Business Education
                  </h3>
                  <div className="h-1 w-16 rounded-full bg-linear-to-r from-rose-500 to-amber-400 mb-3" />
                  <p className="text-zinc-500 text-sm font-light">
                    Foundations in business management, education practice, and
                    organisational development.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer
        id="contact"
        className="py-12 px-6 bg-linear-to-r from-fuchsia-600 via-pink-500 to-rose-400"
      >
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-4">
          <div className="flex items-center gap-2">
            <Mail size={18} className="text-white/80" />
            <a
              href="mailto:99hiwot@gmail.com"
              className="text-white font-medium text-base hover:text-white/70 transition-colors"
            >
              99hiwot@gmail.com
            </a>
          </div>

          <p className="text-white/80 text-sm">
            Open to collaborations, opportunities, and friendly hellos.
          </p>

          <div className="flex gap-6 text-white/70 text-sm font-medium">
            <a
              href="https://www.linkedin.com/in/hiwot-adane"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/hiwot-wd"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
          </div>

          <p className="text-white/50 text-xs mt-2">© 2026 Hiwot Adane</p>
        </div>
      </footer>
    </div>
  );
}
