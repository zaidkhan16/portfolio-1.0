import React from "react";
import { motion } from "framer-motion";
import { FiStar, FiGithub, FiCode } from "react-icons/fi";
import { playClickSound } from "../utils/sound";

const testimonials = [
  {
    name: "Innovex Crop Team",
    role: "Client & Business Partner",
    text: "Zaidkhan delivered an outstanding, highly responsive official website for Innovex Crop. His attention to modern UI aesthetics, fast performance, and code quality exceeded our expectations!",
    rating: 5,
    tag: "Live Client Website",
  },
  {
    name: "Tryangle Tech Engineering",
    role: "Senior Engineering Team",
    text: "Zaidkhan quickly grasps complex system architecture. He handles both frontend React state management and backend MongoDB/Node API integration with great efficiency.",
    rating: 5,
    tag: "Software Engineering",
  },
  {
    name: "Sparks to Ideas Leadership",
    role: "Internship Lead",
    text: "During his internship, Zaid showed exceptional passion for MERN stack development. He reliably delivered feature modules and maintained clean, well-documented code.",
    rating: 5,
    tag: "MERN Stack Intern",
  },
];

const TestimonialsAndStats = () => {
  return (
    <section className="relative px-6 py-20 max-w-7xl mx-auto overflow-hidden">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-cyan-600 dark:text-cyan-400 font-mono text-xs tracking-[0.3em] uppercase mb-4 font-bold"
        >
          // Recommendations & Stats
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white"
        >
          Trusted by <span className="bg-gradient-to-r from-cyan-600 via-sky-500 to-violet-600 dark:from-cyan-400 dark:via-sky-300 dark:to-violet-400 bg-clip-text text-transparent">Teams & Clients</span>
        </motion.h2>
      </div>

      {/* Frosted Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {testimonials.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -6 }}
            onClick={playClickSound}
            className="glass-panel p-8 rounded-3xl flex flex-col justify-between cursor-pointer"
          >
            <div>
              {/* Rating Stars */}
              <div className="flex items-center gap-1 text-amber-500 dark:text-amber-400 mb-4">
                {[...Array(item.rating)].map((_, i) => (
                  <FiStar key={i} className="fill-amber-500 dark:fill-amber-400 text-sm" />
                ))}
              </div>

              <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base italic leading-relaxed mb-6 font-normal">
                "{item.text}"
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">{item.name}</h4>
                <p className="text-xs text-slate-500 dark:text-gray-400 font-medium">{item.role}</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30 text-xs font-mono font-semibold">
                {item.tag}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* GitHub Activity & Code Stats Visualizer */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-panel p-8 sm:p-10 rounded-3xl shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8"
      >
        <div className="space-y-4 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-xs font-mono font-bold">
            <FiGithub /> @zaidkhan16
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Open Source & Code Contributions
          </h3>
          <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed font-normal">
            Constantly pushing production code, maintaining repositories, and adhering to modern Git workflows. Check out my latest repositories on GitHub!
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 w-full lg:w-auto">
          <a
            href="https://github.com/zaidkhan16"
            target="_blank"
            rel="noreferrer"
            onClick={playClickSound}
            className="px-6 py-4 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-cyan-500 text-slate-900 dark:text-white font-bold text-sm flex items-center gap-3 hover:scale-105 transition-all shadow-sm"
          >
            <FiGithub className="text-xl text-cyan-600 dark:text-cyan-400" />
            <span className="text-slate-900 dark:text-white font-bold">GitHub Profile</span>
          </a>

          <a
            href="https://github.com/zaidkhan16?tab=repositories"
            target="_blank"
            rel="noreferrer"
            onClick={playClickSound}
            className="px-6 py-4 rounded-full bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 !text-white font-black text-sm flex items-center gap-2 shadow-md hover:scale-105 transition-all"
          >
            <FiCode className="text-lg !text-white" />
            <span className="!text-white font-black">Browse Repositories</span>
          </a>
        </div>
      </motion.div>

    </section>
  );
};

export default TestimonialsAndStats;
