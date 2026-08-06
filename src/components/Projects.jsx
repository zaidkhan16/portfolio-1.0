import { motion } from "framer-motion";
import { FiExternalLink, FiGithub, FiStar, FiCheckCircle } from "react-icons/fi";
import confetti from "canvas-confetti";
import { playClickSound } from "../utils/sound";

const projects = [
  {
    title: "Innovex Crop (Live Client)",
    category: "Live Production Enterprise Site",
    desc: "Official company website built in React for Innovex Crop. High-performance live production platform featuring modern UI architecture, mobile optimization, and SEO enhancements.",
    live: "https://www.innovexcrop.com",
    github: null,
    tag: "React • Live Client • Production",
    featured: true,
    highlights: ["Live Production System", "SEO & Performance Optimized", "Custom UI Architecture"],
    colSpan: "lg:col-span-12",
  },
  {
    title: "Scholar Binder",
    category: "Full Stack MERN Platform",
    desc: "A full-featured digital textbook & book trading platform for students. Includes user authentication, inventory dashboards, search algorithms, and checkout flow.",
    live: "https://scholar-binder.vercel.app",
    github: "https://github.com/zaidkhan16/Scholar-Binder",
    tag: "MERN Stack • Live Demo • Auth",
    featured: true,
    highlights: ["MERN Stack Core", "Student Dashboard", "Deployed on Vercel"],
    colSpan: "lg:col-span-6",
  },
  {
    title: "E-Shop Platform",
    category: "Full Stack E-Commerce",
    desc: "Comprehensive MERN e-commerce application with JWT user authentication, Stripe API payment processing, product catalogs, and an admin dashboard.",
    live: null,
    github: "https://github.com/zaidkhan16/eshop-Final",
    tag: "MERN • Stripe API • JWT Auth",
    featured: false,
    highlights: ["Stripe Payment Gateway", "Role-based Admin Panel", "JWT Security"],
    colSpan: "lg:col-span-6",
  },
  {
    title: "Reminder - To Do App",
    category: "React Productivity Tool",
    desc: "A fast, clean task management application built in React. Designed for daily task tracking with local storage persistence and dynamic category filters.",
    live: "https://todo-01-henna.vercel.app",
    github: "https://github.com/zaidkhan16/Remainder",
    tag: "React • Vercel • Utility",
    featured: false,
    highlights: ["Real-time Task Tracking", "Clean UX Architecture", "Instant Vercel Deployment"],
    colSpan: "lg:col-span-12",
  },
];

const Projects = () => {
  const triggerConfetti = () => {
    playClickSound();
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.8 },
      colors: ["#06b6d4", "#38bdf8", "#8b5cf6"],
    });
  };

  return (
    <section id="projects" className="relative px-6 py-32 md:py-44 max-w-7xl mx-auto overflow-hidden">
      
      {/* Chapter Marker Header */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-cyan-600 dark:text-cyan-400 font-mono text-xs tracking-[0.3em] uppercase mb-4 font-bold"
        >
          03 // SELECTED WORKS
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white"
        >
          Featured <span className="bg-gradient-to-r from-cyan-600 via-sky-500 to-violet-600 dark:from-cyan-400 dark:via-sky-300 dark:to-violet-400 bg-clip-text text-transparent">Masterpieces</span>
        </motion.h2>
      </div>

      {/* Asymmetric Frosted Glass Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className={`${p.colSpan} glass-panel p-8 sm:p-12 rounded-3xl flex flex-col justify-between group`}
          >
            <div>
              {/* Category & Badge */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <span className="px-4 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-500/40 text-cyan-700 dark:text-cyan-300 text-xs font-mono font-bold">
                  {p.category}
                </span>

                {p.featured && (
                  <span className="flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-600 dark:bg-cyan-500 !text-white text-xs font-black shadow-md border border-cyan-400">
                    <FiStar className="fill-white !text-white text-xs" /> 
                    <span className="!text-white font-black">FEATURED</span>
                  </span>
                )}
              </div>

              {/* Title */}
              <h3 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors mb-4">
                {p.title}
              </h3>

              {/* Description */}
              <p className="text-slate-700 dark:text-gray-300 text-base leading-relaxed font-normal mb-8 max-w-3xl">
                {p.desc}
              </p>

              {/* Highlights */}
              <div className="flex flex-wrap gap-4 mb-8">
                {p.highlights.map((hl, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 dark:text-gray-300 font-semibold">
                    <FiCheckCircle className="text-cyan-600 dark:text-cyan-400" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-6 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    onClick={triggerConfetti}
                    className="px-6 py-3 rounded-full bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 !text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg hover:shadow-cyan-500/50 hover:scale-105 active:scale-95 transition-all border border-cyan-400 group/btn cursor-pointer"
                  >
                    <span className="!text-white font-black">Live Website</span>
                    <FiExternalLink className="!text-white font-bold group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                )}

                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={playClickSound}
                    className="px-6 py-3 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-400 text-xs sm:text-sm font-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-md group/btn cursor-pointer"
                  >
                    <FiGithub className="text-base group-hover/btn:rotate-12 transition-transform" />
                    <span className="text-slate-900 dark:text-white font-bold">Source Code</span>
                  </a>
                )}
              </div>

              <span className="text-xs font-mono font-bold text-slate-500 dark:text-gray-400">
                {p.tag}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
};

export default Projects;
