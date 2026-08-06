import { motion } from "framer-motion";
import { FiCheckCircle, FiCode, FiZap, FiServer, FiDatabase, FiCpu, FiShield, FiSliders } from "react-icons/fi";
import { playClickSound } from "../utils/sound";

const stats = [
  { number: "2 +", label: "Years Engineering Experience", icon: FiZap, color: "text-cyan-600 dark:text-cyan-400" },
  { number: "4+", label: "Live Full Stack Applications", icon: FiCode, color: "text-sky-600 dark:text-sky-400" },
  { number: "100%", label: "Client & Production Satisfaction", icon: FiCheckCircle, color: "text-emerald-600 dark:text-emerald-400" },
];

const principles = [
  "Writing clean, maintainable modular code",
  "Optimizing MongoDB database query speed",
  "Designing high-responsiveness 60fps React UIs",
  "Deploying reliable cloud & backend microservices",
];

const About = () => {
  return (
    <section id="about" className="relative px-6 py-32 md:py-44 max-w-7xl mx-auto overflow-hidden">

      {/* Chapter Marker Header */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-cyan-600 dark:text-cyan-400 font-mono text-xs tracking-[0.3em] uppercase mb-4 font-bold"
        >
          01 // THE ARCHITECT
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white"
        >
          Engineering solutions with <br />
          <span className="bg-gradient-to-r from-cyan-600 via-sky-500 to-violet-600 dark:from-cyan-400 dark:via-sky-300 dark:to-violet-400 bg-clip-text text-transparent">
            clean architecture & precision
          </span>
        </motion.h2>
      </div>

      {/* ===== STORYTELLING CARDS ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

        {/* ================= CARD 1: STORY & COMPETENCY (7 cols) ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 glass-panel rounded-3xl p-8 sm:p-12 flex flex-col justify-between"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-xs font-mono font-bold mb-6">
              <FiCpu /> Full Stack Engineering Mindset
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-4 leading-snug">
              Solving real-world business challenges through modern software.
            </h3>

            <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-normal mb-6">
              I’m Zaidkhan Pathan, a dedicated MERN Stack Software Engineer building enterprise systems at <strong className="text-cyan-600 dark:text-cyan-400 font-extrabold">Tryangle Tech</strong>. My core expertise lies in designing modular JavaScript/TypeScript applications, building RESTful microservices, and crafting pixel-perfect, responsive React interfaces.
            </p>

            <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-normal">
              From delivering live production client systems like **Innovex Crop** to building full-stack student portals like **Scholar Binder**, I thrive on writing clean code that future-me (and my engineering team) will love.
            </p>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-wrap gap-3">
            {[
              { label: "Frontend Systems", icon: FiCode },
              { label: "REST APIs & Microservices", icon: FiServer },
              { label: "Database Architecture", icon: FiDatabase },
            ].map((tag, idx) => (
              <div key={idx} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-xs font-semibold">
                <tag.icon className="text-cyan-600 dark:text-cyan-400" />
                <span>{tag.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ================= CARD 2: METRICS COUNTER (5 cols) ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-5 glass-panel rounded-3xl p-8 sm:p-10 flex flex-col justify-between"
        >
          <div className="mb-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Key Metrics</h3>
            <p className="text-xs text-slate-500 dark:text-gray-400 font-mono">Quantifiable Engineering Highlights</p>
          </div>

          <div className="space-y-4">
            {stats.map((st, i) => (
              <div
                key={i}
                onClick={playClickSound}
                className="p-5 rounded-2xl bg-white/60 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 hover:border-cyan-400/50 transition-all flex items-center gap-4 cursor-pointer shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-xl">
                  <st.icon className={st.color} />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-slate-900 dark:text-white">{st.number}</h4>
                  <p className="text-xs text-slate-600 dark:text-gray-400 font-semibold">{st.label}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ================= CARD 3: PRINCIPLES (6 cols) ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:col-span-6 glass-panel rounded-3xl p-8 sm:p-10"
        >
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <FiShield className="text-cyan-600 dark:text-cyan-400" /> Engineering Principles
          </h3>

          <div className="space-y-4">
            {principles.map((pr, idx) => (
              <div key={idx} className="flex items-center gap-3 p-4 rounded-xl bg-white/60 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-sm text-slate-700 dark:text-gray-300 font-medium shadow-sm">
                <FiCheckCircle className="text-cyan-600 dark:text-cyan-400 text-base flex-shrink-0" />
                <span>{pr}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ================= CARD 4: WORK DISCIPLINE (6 cols) ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-6 glass-panel rounded-3xl p-8 sm:p-10 flex flex-col justify-between"
        >
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <FiSliders className="text-cyan-600 dark:text-cyan-400" /> Production Standards
            </h3>
            <p className="text-slate-700 dark:text-gray-300 text-sm leading-relaxed font-normal mb-6">
              Adhering to modern software engineering best practices — strict Git branching workflows, semantic modular architecture, asset optimization, and robust error handling.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200 dark:border-white/10">
            {["⚡ Modern React", "🔒 JWT Auth", "🍃 MongoDB Aggregate", "☁️ AWS Services"].map((tag, i) => (
              <span key={i} className="px-3 py-1.5 rounded-full text-xs font-mono font-bold bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
