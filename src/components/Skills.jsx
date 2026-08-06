import { motion } from "framer-motion";
import { useState } from "react";
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiJavascript,
  SiGit,
  SiPostman,
  SiAmazonwebservices,
  SiRedux,
} from "react-icons/si";
import { playClickSound } from "../utils/sound";

const skillCategories = [
  {
    category: "All Skills",
    skills: [
      { name: "React.js", icon: SiReact, color: "text-cyan-600 dark:text-cyan-400", level: "Advanced", desc: "Hooks, Context, State & SPA Arch" },
      { name: "Node.js", icon: SiNodedotjs, color: "text-emerald-600 dark:text-green-400", level: "Advanced", desc: "Event loop, Async I/O, REST APIs" },
      { name: "Express.js", icon: SiExpress, color: "text-slate-800 dark:text-gray-200", level: "Advanced", desc: "Middleware, Auth & Controllers" },
      { name: "MongoDB", icon: SiMongodb, color: "text-emerald-700 dark:text-emerald-400", level: "Advanced", desc: "Aggregation, Mongoose Schemas" },
      { name: "JavaScript (ES6+)", icon: SiJavascript, color: "text-amber-600 dark:text-yellow-400", level: "Advanced", desc: "Promises, Async/Await, Prototypes" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-sky-600 dark:text-sky-400", level: "Advanced", desc: "Responsive UX & Frosted UI" },
      { name: "REST APIs & JWT", icon: SiPostman, color: "text-orange-600 dark:text-orange-400", level: "Advanced", desc: "Secure token authentication" },
      { name: "Git & GitHub", icon: SiGit, color: "text-red-600 dark:text-red-400", level: "Advanced", desc: "Branching, Pull Requests & CI/CD" },
      { name: "AWS Cloud", icon: SiAmazonwebservices, color: "text-amber-600 dark:text-amber-400", level: "Intermediate", desc: "EC2, S3 & Cloud deployment" },
      { name: "Redux Toolkit", icon: SiRedux, color: "text-purple-600 dark:text-purple-400", level: "Intermediate", desc: "Global store & Async Thunks" },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React.js", icon: SiReact, color: "text-cyan-600 dark:text-cyan-400", level: "Advanced", desc: "Hooks, Context, State & SPA Arch" },
      { name: "JavaScript (ES6+)", icon: SiJavascript, color: "text-amber-600 dark:text-yellow-400", level: "Advanced", desc: "Promises, Async/Await, Prototypes" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-sky-600 dark:text-sky-400", level: "Advanced", desc: "Responsive UX & Frosted UI" },
      { name: "Redux Toolkit", icon: SiRedux, color: "text-purple-600 dark:text-purple-400", level: "Intermediate", desc: "Global store & Async Thunks" },
    ],
  },
  {
    category: "Backend & DB",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "text-emerald-600 dark:text-green-400", level: "Advanced", desc: "Event loop, Async I/O, REST APIs" },
      { name: "Express.js", icon: SiExpress, color: "text-slate-800 dark:text-gray-200", level: "Advanced", desc: "Middleware, Auth & Controllers" },
      { name: "MongoDB", icon: SiMongodb, color: "text-emerald-700 dark:text-emerald-400", level: "Advanced", desc: "Aggregation, Mongoose Schemas" },
      { name: "REST APIs & JWT", icon: SiPostman, color: "text-orange-600 dark:text-orange-400", level: "Advanced", desc: "Secure token authentication" },
    ],
  },
  {
    category: "Cloud & DevTools",
    skills: [
      { name: "AWS Cloud", icon: SiAmazonwebservices, color: "text-amber-600 dark:text-amber-400", level: "Intermediate", desc: "EC2, S3 & Cloud deployment" },
      { name: "Git & GitHub", icon: SiGit, color: "text-red-600 dark:text-red-400", level: "Advanced", desc: "Branching, Pull Requests & CI/CD" },
    ],
  },
];

const Skills = () => {
  const [activeTab, setActiveTab] = useState("All Skills");

  const currentCategory =
    skillCategories.find((cat) => cat.category === activeTab) || skillCategories[0];

  return (
    <section id="skills" className="relative px-6 py-32 md:py-44 max-w-7xl mx-auto overflow-hidden">

      {/* Chapter Marker Header */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-cyan-600 dark:text-cyan-400 font-mono text-xs tracking-[0.3em] uppercase mb-4 font-bold"
        >
          02 // THE ARSENAL
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white"
        >
          Skills <span className="bg-gradient-to-r from-cyan-600 via-sky-500 to-violet-600 dark:from-cyan-400 dark:via-sky-300 dark:to-violet-400 bg-clip-text text-transparent">& Tech Stack</span>
        </motion.h2>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
        {skillCategories.map((cat) => (
          <button
            key={cat.category}
            onClick={() => {
              playClickSound();
              setActiveTab(cat.category);
            }}
            className={`px-6 py-2.5 rounded-full text-sm font-black transition-all border ${
              activeTab === cat.category
                ? "bg-cyan-600 dark:bg-cyan-500 !text-white border-cyan-400 shadow-md scale-105"
                : "bg-white dark:bg-white/[0.04] text-slate-700 dark:text-gray-300 border-slate-200 dark:border-white/10 hover:border-cyan-400/50 hover:text-cyan-600"
            }`}
          >
            <span className={activeTab === cat.category ? "!text-white font-black" : ""}>
              {cat.category}
            </span>
          </button>
        ))}
      </div>

      {/* Frosted Glass Skills Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {currentCategory.skills.map((skill, i) => {
          const IconComponent = skill.icon;
          return (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              whileHover={{ y: -6 }}
              onClick={playClickSound}
              className="glass-panel p-6 rounded-3xl cursor-pointer flex items-start gap-5 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 flex items-center justify-center text-3xl flex-shrink-0 group-hover:scale-110 group-hover:border-cyan-400/40 transition-transform">
                <IconComponent className={skill.color} />
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                    {skill.name}
                  </h3>
                  <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30">
                    {skill.level}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-gray-400 font-medium leading-relaxed">
                  {skill.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

    </section>
  );
};

export default Skills;
