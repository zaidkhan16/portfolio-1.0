import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";

const projects = [
  {
    title: "Innovex Crop (Client Project)",
    desc: "Official company website built in React for Innovex Crop. Live production project with modern UI, performance optimization, and responsive design.",
    live: "https://www.innovexcrop.com",
    github: null,
    tag: "Live Client • React • Production",
    featured: true,
  },
  {
    title: "E-Shop",
    desc: "Full-stack MERN e-commerce application with JWT authentication, Stripe payments, and an admin dashboard.",
    github: "https://github.com/zaidkhan16/eshop-Final",
    tag: "MERN • Stripe • Auth",
  },
  {
    title: "Reminder- To Do",
    desc: "A simple and effective reminder app built with React. Helps users manage tasks and reminders with a clean, minimal UI. Deployed on Vercel.",
    live: "https://todo-01-henna.vercel.app",
    github: "https://github.com/zaidkhan16/Remainder",
    tag: "React • Utility • Live",
  },
  {
    title: "Scholar Binder",
    desc: "A full-featured book selling website for students. Includes authentication, dashboards, and clean UI. Built using the MERN stack.",
    live: "https://scholar-binder.vercel.app",
    github: "https://github.com/zaidkhan16/Scholar-Binder",
    tag: "MERN • Book Store • Live",
  },
];

const card = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Projects = () => {
  return (
    // Added px-6 and responsive padding for top/bottom
    <section
      id="projects"
      className="relative section overflow-hidden px-6 py-16 md:py-28"
    >
      {/* ===== Background Glow ===== */}
      <motion.div
        className="absolute -top-24 left-1/2 -translate-x-1/2
                   w-[300px] h-[300px] md:w-[420px] md:h-[420px]
                   bg-cyan-400/20 rounded-full blur-3xl -z-10"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ===== Heading ===== */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="section-title text-center text-3xl md:text-4xl lg:text-5xl mb-12 md:mb-16 mt-8"
      >
        Featured <span className="highlight">Projects</span>
      </motion.h2>

      {/* ===== Project Grid ===== */}
      {/* Changed to grid-cols-1 by default, md:grid-cols-2 for desktop */}
      <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            variants={card}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className={`
              relative group overflow-hidden
              rounded-3xl p-6 md:p-8
              backdrop-blur-xl
              transition-all duration-300
                    bg-white dark:bg-black/30
            border border-black/10 dark:border-white/10
              ${
                p.featured
                  ? "bg-gradient-to-br from-cyan-400/10 to-transparent border-cyan-400/40"
                  : "bg-white/5"
              }
            `}
          >
            {/* Glow overlay */}
            <span
              className="
                absolute inset-0 opacity-0
                bg-gradient-to-br from-cyan-400/25 to-transparent
                group-hover:opacity-100
                transition duration-300
              "
            />

            {/* Featured badge - slightly smaller on mobile */}
            {p.featured && (
              <span
                className="
                  absolute top-4 right-4 z-20
                  text-[10px] md:text-xs font-bold tracking-wide
                  px-3 py-1 rounded-full
                  bg-cyan-400 text-black
                  dark:bg-cyan-300 dark:text-white
                  border border-cyan-500/60
                  shadow-lg shadow-cyan-400/40
                  backdrop-blur-sm"
              >
                LIVE CLIENT
              </span>
            )}

            {/* Content */}
            <div className="relative z-10">
              {/* Tag */}
              <span
                className="inline-block mb-4 text-[10px] md:text-xs tracking-widest
                           px-3 py-1 rounded-full
                           bg-cyan-400/10 text-cyan-400
                           border border-cyan-400/30"
              >
                {p.tag}
              </span>

              <h3 className="text-xl md:text-2xl font-semibold mb-3">
                {p.title}
              </h3>

              <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 mb-8">
                {p.desc}
              </p>

              {/* Actions */}
              <div className="flex gap-4 md:gap-6 items-center">
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      inline-flex items-center gap-2
                      text-cyan-400 font-medium text-sm md:text-base
                      hover:underline
                    "
                  >
                    Live Website <FiExternalLink />
                  </a>
                )}

                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      inline-flex items-center gap-2
                      text-gray-600 dark:text-gray-300
                      hover:text-cyan-400 text-sm md:text-base
                    "
                  >
                    GitHub <FiGithub />
                  </a>
                )}
              </div>
            </div>

            {/* Bottom accent line */}
            <span
              className="
                absolute bottom-0 left-0 h-1 w-0
                bg-cyan-400
                group-hover:w-full
                transition-all duration-300
              "
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
