import React from "react";
import { motion } from "framer-motion";

const profileEmail = "muhammaddimasrusdarianto@gmail.com";
const profilePhoto = "/profile-photo.png";
const cvDownloadFile = "/CV-Muhammad-Dimas-Rusdarianto.pdf";
const cvPreviewImage = "/CV-Muhammad-Dimas-Rusdarianto-preview.svg";

const skills = ["HTML", "CSS", "JavaScript", "React", "Tailwind", "GitHub"];

const iconSource = {
  java: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  kotlin:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
  cpp: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  python:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  javascript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  html: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  css: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  react:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  vue: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
  postman:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
  r: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg",
  git: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  figma:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
  mysql:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  mongodb:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  postgresql:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  fastapi:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  django:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
  laravel:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
  php: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  docker:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  github:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  tensorflow:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
  canva: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/canva.svg",
  owasp: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/owasp.svg",
  sparql: "/tech-icons/sparql.svg",
  googlecolab:
    "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/googlecolab.svg",
  excel: "/tech-icons/excel.svg",
  word: "/tech-icons/word.svg",
  powerpoint: "/tech-icons/powerpoint.svg",
  opencl: "/tech-icons/opencl.svg",
};

const techCategories = [
  {
    field: "Programming Language",
    items: ["Java", "Kotlin", "C++", "Python", "PHP", "R", "JavaScript"],
  },
  {
    field: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Vue"],
  },
  {
    field: "Backend & API",
    items: ["FastAPI", "Django", "Laravel", "Postman"],
  },
  {
    field: "Database & Query",
    items: ["MySQL", "MongoDB", "PostgreSQL", "SPARQL"],
  },
  {
    field: "Tools & Design",
    items: ["Git", "GitHub", "Docker", "Canva", "Figma"],
  },
  {
    field: "Data, AI & Productivity",
    items: ["Google Colab", "TensorFlow", "Excel", "Word", "PowerPoint"],
  },
  {
    field: "Security & Other",
    items: ["OWASP ZAP", "OpenCL"],
  },
];

const projects = [
  {
    title: "Secure RESTful API Kepegawaian UHO",
    description:
      "Implementasi RESTful API aman untuk integrasi data kepegawaian UHO berbasis FastAPI dengan algoritma otentikasi OAuth2/JWT.",
    image: "/1_9xsOnmz5hC4IVOLixlvMLg.webp",
  },
  {
    title: "Analisis Prediktif Angka Harapan Hidup",
    description:
      "Model machine learning untuk rekomendasi kebijakan kesehatan global menggunakan ensemble learning: Random Forest, Extra Trees, Gradient Boosting, dan XGBoost Regressor.",
    image: "/Picture1yeye.png",
  },
  {
    title: "SecureProductApp Penetration Testing",
    description:
      "Pembuatan SecureProductApp beserta pengujian penetration testing menggunakan OWASP ZAP untuk mengidentifikasi potensi celah keamanan.",
    image: "/2450.1523863706.jpg",
  },
];

const heroBubbles = [
  { label: "UI", className: "left-[6%] top-[18%]", delay: 0 },
  { label: "React", className: "right-[8%] top-[12%]", delay: 0.4 },
  { label: "CSS", className: "left-[12%] bottom-[18%]", delay: 0.8 },
  { label: "Web", className: "right-[14%] bottom-[24%]", delay: 1.2 },
];

const techSkills = [
  { name: "Java", logo: iconSource.java },
  { name: "Kotlin", logo: iconSource.kotlin },
  { name: "C++", logo: iconSource.cpp },
  { name: "Python", logo: iconSource.python },
  { name: "JavaScript", logo: iconSource.javascript },
  { name: "HTML", logo: iconSource.html },
  { name: "CSS", logo: iconSource.css },
  { name: "React", logo: iconSource.react },
  { name: "Vue", logo: iconSource.vue },
  { name: "Postman", logo: iconSource.postman },
  { name: "R", logo: iconSource.r },
  { name: "Git", logo: iconSource.git },
  { name: "Canva", logo: iconSource.canva },
  { name: "Figma", logo: iconSource.figma },
  { name: "MySQL", logo: iconSource.mysql },
  { name: "MongoDB", logo: iconSource.mongodb },
  { name: "PostgreSQL", logo: iconSource.postgresql },
  { name: "FastAPI", logo: iconSource.fastapi },
  { name: "Django", logo: iconSource.django },
  { name: "Laravel", logo: iconSource.laravel },
  { name: "PHP", logo: iconSource.php },
  { name: "OWASP ZAP", logo: iconSource.owasp },
  { name: "SPARQL", logo: iconSource.sparql },
  { name: "Docker", logo: iconSource.docker },
  { name: "GitHub", logo: iconSource.github },
  { name: "Google Colab", logo: iconSource.googlecolab },
  { name: "TensorFlow", logo: iconSource.tensorflow },
  { name: "Excel", logo: iconSource.excel },
  { name: "Word", logo: iconSource.word },
  { name: "PowerPoint", logo: iconSource.powerpoint },
  { name: "OpenCL", logo: iconSource.opencl },
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/username-kamu",
    icon: "linkedin",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/username_kamu",
    icon: "instagram",
  },
  {
    name: "GitHub",
    href: "https://github.com/username-kamu",
    icon: "github",
  },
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

function SkillLogoMarquee({ direction = "left" }) {
  const marqueeSkills = [...techSkills, ...techSkills];
  const movement = direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"];

  return (
    <div className="relative overflow-hidden border-y border-blue-100 bg-white/60 py-4 backdrop-blur">
      <motion.div
        className="flex w-max items-center"
        animate={{ x: movement }}
        transition={{ repeat: Infinity, duration: 36, ease: "linear" }}
      >
        {[0, 1].map((group) => (
          <div
            key={`${direction}-group-${group}`}
            className="flex shrink-0 items-center gap-4 pr-4"
          >
            {marqueeSkills.map((skill, index) => (
              <div
                key={`${direction}-${group}-${skill.name}-${index}`}
                title={skill.name}
                aria-label={skill.name}
                className="grid h-14 w-14 place-items-center rounded-2xl border border-blue-100 bg-white p-3 text-blue-700 shadow-sm sm:h-16 sm:w-16"
              >
                <img
                  src={skill.logo}
                  alt={`${skill.name} logo`}
                  className="h-8 w-8 object-contain sm:h-9 sm:w-9"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function SocialIcon({ icon }) {
  const iconClass = "h-5 w-5";

  if (icon === "linkedin") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={iconClass}
        fill="currentColor"
      >
        <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.68H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.53V9H7.1v11.45ZM22.23 0H1.76C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.76 24h20.47c.97 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0Z" />
      </svg>
    );
  }

  if (icon === "instagram") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={iconClass}
        fill="currentColor"
      >
        <path d="M7.5 2h9A5.51 5.51 0 0 1 22 7.5v9a5.51 5.51 0 0 1-5.5 5.5h-9A5.51 5.51 0 0 1 2 16.5v-9A5.51 5.51 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9Zm4.5 3.75A4.25 4.25 0 1 1 7.75 12 4.25 4.25 0 0 1 12 7.75Zm0 2A2.25 2.25 0 1 0 14.25 12 2.25 2.25 0 0 0 12 9.75Zm4.5-3.15a.9.9 0 1 1-.9.9.9.9 0 0 1 .9-.9Z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={iconClass}
      fill="currentColor"
    >
      <path d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.11.79-.25.79-.56v-2.02c-3.22.7-3.9-1.38-3.9-1.38-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.57-.29-5.27-1.29-5.27-5.73 0-1.27.45-2.3 1.19-3.11-.12-.29-.52-1.48.11-3.07 0 0 .98-.31 3.18 1.19A11.03 11.03 0 0 1 12 6.04c.98 0 1.96.13 2.88.39 2.2-1.5 3.17-1.19 3.17-1.19.64 1.59.24 2.78.12 3.07.74.81 1.19 1.84 1.19 3.11 0 4.46-2.71 5.43-5.29 5.72.42.36.79 1.07.79 2.16v3.04c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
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

  testResults.push({
    name: "tech skill logos are available",
    pass:
      Array.isArray(techSkills) &&
      techSkills.length >= 20 &&
      techSkills.every((skill) => skill.name && skill.logo),
  });

  testResults.push({
    name: "tech skill categories are available",
    pass:
      Array.isArray(techCategories) &&
      techCategories.length >= 5 &&
      techCategories.every(
        (category) =>
          category.field &&
          Array.isArray(category.items) &&
          category.items.length > 0,
      ),
  });

  testResults.push({
    name: "social footer has exactly 3 links",
    pass:
      Array.isArray(socialLinks) &&
      socialLinks.length === 3 &&
      socialLinks.every((link) => link.name && link.href && link.icon),
  });

  testResults.push({
    name: "cv contact data is available",
    pass: Boolean(profileEmail) && Boolean(cvDownloadFile),
  });

  testResults.push({
    name: "profile photo slot is configured",
    pass: Boolean(profilePhoto),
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

      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
        <a href="#" className="text-lg font-bold tracking-tight text-blue-700">
          Dimas<span className="text-slate-900">.</span>
        </a>
        <a
          href="#cv"
          className="shrink-0 rounded-full border border-blue-200 bg-white/70 px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-600 hover:text-white hover:shadow-lg sm:px-5"
        >
          View CV
        </a>
      </nav>

      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pb-28 lg:pt-20">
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
          className="space-y-7 sm:space-y-8"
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
              className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl md:text-7xl"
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
              className="text-xl font-semibold text-blue-700 sm:text-2xl md:text-3xl"
            >
              Adaptive Technology Learner & Problem Solver
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.5 }}
              className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8"
            >
              Saya tidak ingin membatasi diri pada satu spesialisasi yang
              sempit, karena teknologi terus berkembang dan menuntut proses
              belajar yang berkelanjutan. Saya berfokus pada pemanfaatan
              teknologi untuk menyelesaikan masalah nyata, membangun sistem yang
              mudah dipahami, dan menciptakan solusi yang membantu manusia.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.65 }}
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700 sm:w-auto"
            >
              View Projects
              <Icon className="transition group-hover:translate-x-1">?</Icon>
            </a>
            <a
              href="#cv"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-6 py-3 font-semibold text-blue-700 shadow-sm transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg sm:w-auto"
            >
              View CV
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
          className="relative mx-auto h-[340px] w-full max-w-sm sm:h-[420px] sm:max-w-md"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
            className="absolute -inset-3 rounded-[2rem] border border-dashed border-blue-200 sm:-inset-6 sm:rounded-[2.5rem]"
          />

          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-blue-500 to-sky-300 p-1 shadow-2xl shadow-blue-400/30">
            <div className="relative h-full overflow-hidden rounded-[1.8rem] bg-white/90 p-5 backdrop-blur sm:p-6">
              <motion.div
                animate={{ y: [0, -10, 0], opacity: [0.55, 0.85, 0.55] }}
                transition={{
                  repeat: Infinity,
                  duration: 4.5,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute right-8 top-12 h-24 w-24 rounded-full bg-sky-200/70 blur-2xl"
              />
              <motion.div
                animate={{ x: [0, 14, 0], opacity: [0.45, 0.75, 0.45] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                  ease: "easeInOut",
                  delay: 0.4,
                }}
                className="pointer-events-none absolute bottom-16 left-6 h-28 w-28 rounded-full bg-blue-200/60 blur-2xl"
              />

              <div className="relative z-10 flex justify-between">
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.08 }}
                  className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-100 text-xl font-extrabold text-blue-700 sm:h-14 sm:w-14"
                >
                  MD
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

              <div className="relative z-10 mt-5 flex justify-center sm:mt-4">
                <motion.div
                  animate={{ rotate: [0, -2, 2, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 6,
                    ease: "easeInOut",
                  }}
                  className="relative h-48 w-40 overflow-hidden rounded-[2rem] border border-blue-100 bg-gradient-to-b from-sky-50 to-blue-100 shadow-xl shadow-blue-200/60 sm:h-64 sm:w-52"
                >
                  <div className="absolute inset-0 grid place-items-center text-5xl font-extrabold text-blue-200">
                    MD
                  </div>
                  <img
                    src={profilePhoto}
                    alt="Muhammad Dimas Rusdarianto"
                    className="relative z-10 h-full w-full object-cover object-[center_24%]"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-white/95 via-white/45 to-transparent" />
                </motion.div>
              </div>

              <div className="relative z-10 mt-4 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-500">
                  Human-centered tech
                </p>
                <h3 className="mt-2 text-2xl font-extrabold leading-tight text-slate-950 sm:text-3xl">
                  Adaptive, curious, useful.
                </h3>
              </div>

              <div className="relative z-10 mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                {skills.slice(0, 3).map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 + index * 0.12 }}
                    whileHover={{ y: -6, scale: 1.05 }}
                    className="rounded-2xl bg-blue-50/90 px-2 py-2.5 text-center text-xs font-bold text-blue-700 shadow-sm sm:px-3 sm:py-3 sm:text-sm"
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
        className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="rounded-3xl border border-blue-100 bg-white/75 p-6 shadow-xl shadow-blue-100/60 backdrop-blur sm:rounded-[2rem] md:p-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
            About Me
          </p>
          <div className="max-w-4xl space-y-6 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            <div>
              <h2 className="mb-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                Cara menyelesaikan masalah
              </h2>
              <p>
                Dalam menyelesaikan masalah, saya berusaha memahami kebutuhan
                utama terlebih dahulu, memecah persoalan menjadi bagian yang
                lebih kecil, lalu mencari solusi yang praktis, terukur, dan
                mudah digunakan oleh pengguna.
              </p>
            </div>
            <div>
              <h2 className="mb-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                Kerja sama dan komunikasi
              </h2>
              <p>
                Saya terbiasa bekerja dengan komunikasi yang jelas, terbuka
                terhadap masukan, dan menghargai alur kerja tim. Bagi saya,
                hasil yang baik lahir dari koordinasi yang rapi, tanggung jawab
                yang jelas, dan kemauan untuk saling membantu.
              </p>
            </div>
            <div>
              <h2 className="mb-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                Integritas dan kejujuran
              </h2>
              <p>
                Saya menjunjung integritas dan kejujuran dalam proses kerja,
                baik saat belajar, mengerjakan project, maupun menerima
                feedback. Saya percaya sikap profesional dibangun dari
                konsistensi, ketelitian, dan keberanian untuk bertanggung jawab
                atas setiap hasil kerja.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-3 text-center text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
            Tech Skill
          </p>
          <h2 className="mx-auto max-w-3xl text-center text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            Skill saya berdasarkan bidang teknologi.
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {techCategories.map((category) => (
              <div
                key={category.field}
                className="rounded-2xl border border-blue-100 bg-white/75 p-5 shadow-lg shadow-blue-100/40 backdrop-blur"
              >
                <h3 className="text-base font-extrabold text-slate-950">
                  {category.field}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {category.items.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 space-y-3">
          <SkillLogoMarquee direction="left" />
          <SkillLogoMarquee direction="right" />
        </div>
      </section>

      <section
        id="projects"
        className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-blue-600 sm:text-sm">
              Projects
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            Beberapa project pilihan yang menunjukkan kemampuan saya dalam
            membangun API aman, menganalisis data dengan machine learning, dan
            menguji keamanan aplikasi web.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-lg shadow-blue-100/40 transition hover:shadow-xl hover:shadow-blue-200/60"
            >
              <div className="relative h-40 overflow-hidden sm:h-44">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/55 to-transparent opacity-80" />
                <div className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-base text-blue-700 shadow-md backdrop-blur transition group-hover:rotate-12 group-hover:scale-110">
                  ↗
                </div>
              </div>
              <div className="space-y-3 p-5">
                <h3 className="text-lg font-extrabold text-slate-950 sm:text-xl">
                  {project.title}
                </h3>
                <p className="text-sm leading-6 text-slate-600">
                  {project.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section
        id="cv"
        className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
              Contact & CV
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
              Email dan CV singkat saya.
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={`mailto:${profileEmail}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-3 font-bold text-blue-700 shadow-sm transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg sm:w-auto"
            >
              Email Saya
            </a>
            <a
              href={cvDownloadFile}
              download
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700 sm:w-auto"
            >
              Download CV
            </a>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="rounded-2xl border border-blue-100 bg-white/80 p-5 shadow-xl shadow-blue-100/50 backdrop-blur sm:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-600 sm:text-sm sm:tracking-[0.25em]">
              Email
            </p>
            <a
              href={`mailto:${profileEmail}`}
              className="mt-4 block break-all text-lg font-extrabold leading-snug text-slate-950 transition hover:text-blue-700 min-[420px]:break-words sm:text-2xl"
            >
              {profileEmail}
            </a>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Gunakan halaman ini untuk melihat ringkasan CV saya atau mengunduh
              file CV dalam format PDF.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto w-full max-w-[794px] overflow-hidden rounded-2xl bg-white shadow-2xl shadow-blue-200/60 ring-1 ring-blue-100 sm:rounded-sm"
          >
            <div className="aspect-[210/297] w-full bg-slate-100">
              <img
                src={cvPreviewImage}
                alt="Preview CV Muhammad Dimas Rusdarianto"
                className="h-full w-full object-contain"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <footer
        id="contact"
        className="relative z-10 border-t border-blue-100 bg-white/70 px-6 py-8 backdrop-blur"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-5">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              aria-label={link.name}
              title={link.name}
              className="grid h-11 w-11 place-items-center rounded-full border border-blue-100 bg-white text-blue-700 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-600 hover:text-white hover:shadow-lg hover:shadow-blue-200/70"
            >
              <SocialIcon icon={link.icon} />
            </a>
          ))}
        </div>
      </footer>
    </main>
  );
}
