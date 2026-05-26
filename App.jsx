import React from "react";
import { motion } from "framer-motion";

const skills = ["HTML", "CSS", "JavaScript", "React", "Tailwind", "GitHub"];

const projects = [
  {
    title: "Library Information System",
    description:
      "Sistem informasi perpustakaan berbasis web untuk pencarian data penelitian dan pengelolaan data oleh admin.",
    image:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Secure Product App",
    description:
      "Aplikasi web sederhana dengan fokus pada keamanan, autentikasi, dan pengujian menggunakan OWASP ZAP.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Data Mining Dashboard",
    description:
      "Dashboard analisis data untuk menampilkan insight, visualisasi, dan hasil pemodelan secara interaktif.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
];

const heroBubbles = [
  { label: "UI", className: "left-[6%] top-[18%]", delay: 0 },
  { label: "React", className: "right-[8%] top-[12%]", delay: 0.4 },
  { label: "CSS", className: "left-[12%] bottom-[18%]", delay: 0.8 },
  { label: "Web", className: "right-[14%] bottom-[24%]", delay: 1.2 },
];

function FloatingBubble({ label, className, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{
        opacity: 1,
        y: [0, -14, 0],
        scale: [1, 1.05, 1],
      }}
      transition={{
        opacity: { duration: 0.5, delay },
        y: {
          repeat: Infinity,
          duration: 4,
          delay,
          ease: "easeInOut",
        },
        scale: {
          repeat: Infinity,
          duration: 4,
          delay,
          ease: "easeInOut",
        },
      }}
      className={`pointer-events-none absolute hidden rounded-2xl border border-blue-100 bg-white/80 px-4 py-2 text-sm font-bold text-blue-700 shadow-lg shadow-blue-100/70 backdrop-blur md:block ${className}`}
    >
      {label}
    </motion.div>
  );
}

function Icon({ children, className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-5 w-5 items-center justify-center leading-none ${className}`}
    >
      {children}
    </span>
  );
}

function validatePortfolioData() {
  const testResults = [];

  testResults.push({
    name: "skills list is not empty",
    pass: Array.isArray(skills) && skills.length >= 6,
  });

  testResults.push({
    name: "projects contain exactly 3 cards",
    pass: Array.isArray(projects) && projects.length === 3,
  });

  testResults.push({
    name: "each project has title, description, and image",
    pass: projects.every(
      (project) => project.title && project.description && project.image,
    ),
  });

  testResults.push({
    name: "hero floating bubbles are available",
    pass: Array.isArray(heroBubbles) && heroBubbles.length >= 4,
  });

  return testResults;
}

const portfolioTests = validatePortfolioData();

if (typeof console !== "undefined") {
  portfolioTests.forEach((test) => {
    console.assert(test.pass, `Portfolio test failed: ${test.name}`);
  });
}

export default function PortfolioMuhammadDimas() {
  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-br from-sky-50 via-white to-blue-100 text-slate-900">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-120px] top-[-120px] h-80 w-80 rounded-full bg-sky-300/30 blur-3xl" />
        <div className="absolute bottom-[-140px] right-[-120px] h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />
      </div>

      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <a href="#" className="text-lg font-bold tracking-tight text-blue-700">
          Dimas<span className="text-slate-900">.</span>
        </a>
        <a
          href="#contact"
          className="rounded-full border border-blue-200 bg-white/70 px-5 py-2.5 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-600 hover:text-white hover:shadow-lg"
        >
          Contact Me
        </a>
      </nav>

      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pb-28 lg:pt-20">
        {heroBubbles.map((bubble) => (
          <FloatingBubble
            key={bubble.label}
            label={bubble.label}
            className={bubble.className}
            delay={bubble.delay}
          />
        ))}

        <motion.div
          animate={{
            x: [0, 24, 0],
            y: [0, -18, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 9,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute left-[45%] top-20 hidden h-40 w-40 rounded-full bg-sky-300/30 blur-3xl lg:block"
        />

        <motion.div
          animate={{
            x: [0, -20, 0],
            y: [0, 18, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 10,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute bottom-24 right-10 hidden h-52 w-52 rounded-full bg-blue-400/20 blur-3xl lg:block"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-4 py-2 text-sm font-medium text-blue-700 shadow-sm backdrop-blur"
          >
            <motion.span
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{
                repeat: Infinity,
                duration: 2.5,
                ease: "easeInOut",
              }}
            >
              ?
            </motion.span>
            Personal Portfolio
          </motion.div>

          <div className="space-y-5">
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="max-w-4xl text-5xl font-extrabold leading-tight tracking-tight text-slate-950 md:text-7xl"
            >
              Muhammad Dimas{" "}
              <span className="relative inline-block">
                Rusdarianto
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                  className="absolute -bottom-2 left-0 h-2 w-full origin-left rounded-full bg-blue-300/70"
                />
              </span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35 }}
              className="text-2xl font-semibold text-blue-700 md:text-3xl"
            >
              Web Developer & UI Enthusiast
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.5 }}
              className="max-w-2xl text-lg leading-8 text-slate-600"
            >
              Saya membangun tampilan website yang simpel, bersih, responsif,
              dan nyaman digunakan. Fokus saya berada pada pengembangan web,
              desain antarmuka, serta sistem informasi yang mudah dipahami
              pengguna.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.65 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
            >
              View Projects
              <Icon className="transition group-hover:translate-x-1">?</Icon>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-6 py-3 font-semibold text-blue-700 shadow-sm transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg"
            >
              Contact Me
              <Icon>?</Icon>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="flex items-center gap-3 text-sm font-medium text-slate-500"
          >
            <motion.span
              animate={{ y: [0, 8, 0] }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: "easeInOut",
              }}
              className="grid h-9 w-6 place-items-start rounded-full border border-blue-200 p-1"
            >
              <span className="h-2 w-2 rounded-full bg-blue-500" />
            </motion.span>
            Scroll to explore
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: 0,
            y: [0, -12, 0],
          }}
          transition={{
            opacity: { duration: 0.8, delay: 0.15 },
            scale: { duration: 0.8, delay: 0.15 },
            rotate: { duration: 0.8, delay: 0.15 },
            y: {
              repeat: Infinity,
              duration: 5,
              ease: "easeInOut",
              delay: 1,
            },
          }}
          className="relative mx-auto h-[420px] w-full max-w-md"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
            className="absolute -inset-6 rounded-[2.5rem] border border-dashed border-blue-200"
          />

          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-blue-500 to-sky-300 p-1 shadow-2xl shadow-blue-400/30">
            <div className="flex h-full flex-col justify-between rounded-[1.8rem] bg-white/90 p-8 backdrop-blur">
              <div className="flex justify-between">
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.08 }}
                  className="grid h-14 w-14 place-items-center rounded-2xl bg-blue-100 text-2xl text-blue-700"
                >
                  ?
                </motion.div>
                <motion.div
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.4,
                    ease: "easeInOut",
                  }}
                  className="rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700"
                >
                  Available
                </motion.div>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-500">
                  Clean Design
                </p>
                <h3 className="text-4xl font-extrabold text-slate-950">
                  Simple UI, smooth experience.
                </h3>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {skills.slice(0, 3).map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 + index * 0.12 }}
                    whileHover={{ y: -6, scale: 1.05 }}
                    className="rounded-2xl bg-blue-50 px-3 py-4 text-center text-sm font-bold text-blue-700"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section
        id="about"
        className="relative z-10 mx-auto max-w-7xl px-6 py-20 lg:px-8"
      >
        <div className="rounded-[2rem] border border-blue-100 bg-white/75 p-8 shadow-xl shadow-blue-100/60 backdrop-blur md:p-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
            About Me
          </p>
          <h2 className="mb-5 text-3xl font-extrabold tracking-tight text-slate-950 md:text-4xl">
            Saya tertarik pada web development, UI/UX, dan sistem informasi.
          </h2>
          <p className="max-w-4xl text-lg leading-8 text-slate-600">
            Saya adalah mahasiswa Ilmu Komputer yang memiliki ketertarikan pada
            pengembangan website, perancangan antarmuka pengguna, dan
            pengembangan sistem informasi. Saya menyukai desain yang rapi,
            sederhana, dan fungsional, sehingga website tidak hanya terlihat
            menarik tetapi juga mudah digunakan oleh pengguna.
          </p>
        </div>
      </section>

      <section className="relative z-10 py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="mb-6 text-center text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
            Tech Skill
          </p>
        </div>
        <div className="relative flex overflow-hidden border-y border-blue-100 bg-white/60 py-6 backdrop-blur">
          <motion.div
            className="flex min-w-full shrink-0 items-center justify-around gap-6"
            animate={{ x: ["0%", "-100%"] }}
            transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          >
            {[...skills, ...skills].map((skill, index) => (
              <div
                key={`${skill}-${index}`}
                className="flex min-w-40 items-center justify-center rounded-2xl border border-blue-100 bg-white px-6 py-4 text-lg font-extrabold text-blue-700 shadow-sm"
              >
                {skill}
              </div>
            ))}
          </motion.div>
          <motion.div
            className="flex min-w-full shrink-0 items-center justify-around gap-6"
            animate={{ x: ["0%", "-100%"] }}
            transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          >
            {[...skills, ...skills].map((skill, index) => (
              <div
                key={`${skill}-copy-${index}`}
                className="flex min-w-40 items-center justify-center rounded-2xl border border-blue-100 bg-white px-6 py-4 text-lg font-extrabold text-blue-700 shadow-sm"
              >
                {skill}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section
        id="projects"
        className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-8"
      >
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
              Projects
            </p>
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-950 md:text-5xl">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-xl text-slate-600">
            Beberapa project pilihan yang menampilkan kemampuan dalam membangun
            website, sistem informasi, dan visualisasi data.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              whileHover={{ y: -10 }}
              className="group overflow-hidden rounded-[1.75rem] border border-blue-100 bg-white shadow-xl shadow-blue-100/50 transition hover:shadow-2xl hover:shadow-blue-200/70"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/55 to-transparent opacity-80" />
                <div className="absolute right-5 top-5 rounded-full bg-white/90 p-3 text-xl text-blue-700 shadow-lg backdrop-blur transition group-hover:rotate-12 group-hover:scale-110">
                  ↗
                </div>
              </div>
              <div className="space-y-4 p-6">
                <h3 className="text-2xl font-extrabold text-slate-950">
                  {project.title}
                </h3>
                <p className="leading-7 text-slate-600">
                  {project.description}
                </p>
                <button className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-5 py-2.5 font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white">
                  Detail
                  <Icon>→</Icon>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="relative z-10 mx-auto max-w-7xl px-6 pb-24 lg:px-8"
      >
        <div className="rounded-[2rem] bg-blue-600 p-8 text-center text-white shadow-2xl shadow-blue-500/25 md:p-14">
          <h2 className="mb-4 text-3xl font-extrabold md:text-5xl">
            Let&apos;s build something clean.
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-blue-50">
            Tertarik untuk bekerja sama atau ingin melihat project saya lebih
            lanjut? Silakan hubungi saya melalui email atau GitHub.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:muhammaddimasrusdarianto@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-blue-700 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Icon>✉</Icon> Email Me
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-bold text-white transition hover:-translate-y-1 hover:bg-white/10"
            >
              <Icon>⌂</Icon> GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
