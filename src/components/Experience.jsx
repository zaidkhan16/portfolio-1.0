import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar, FiMapPin, FiCheckCircle } from "react-icons/fi";
import { playClickSound } from "../utils/sound";

const experiences = [
  {
    year: "June 2024 – June 2026",
    duration: "2 years",
    company: "Tryangle Tech",
    role: "Software Engineer",
    location: "On-site / Hybrid",
    description: "Architecting full-stack enterprise web applications, data management systems (DMS), cloud backend services (AWS), and high-responsiveness React frontends.",
    responsibilities: [
      "Building scalable REST APIs in Node.js & Express with MongoDB aggregate pipelines",
      "Integrating AWS Cloud services for file storage and server management",
      "Collaborating on Data Management Systems (DMS) for client operations",
    ],
    stack: ["MERN Stack", "React.js", "Node.js", "Express", "MongoDB", "AWS", "DMS"],
    featured: true,
  },
  {
    year: "Jan 2024 - May 2024",
    duration: "6 months",
    company: "Sparks to Ideas",
    role: "MERN Stack Intern",
    location: "Ahmedabad, India",
    description: "Developed frontend UI components & RESTful backend modules. Implemented JWT authentication and clean state management.",
    responsibilities: [
      "Designed responsive UI layouts using React.js and Tailwind CSS",
      "Built user authentication modules with JWT & password hashing",
      "Created database schemas and API endpoints for web applications",
    ],
    stack: ["React.js", "Node.js", "MongoDB", "Express", "REST APIs", "Tailwind CSS"],
    featured: false,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="relative px-6 py-32 md:py-44 max-w-7xl mx-auto overflow-hidden">
      
      {/* Chapter Marker Header */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-cyan-600 dark:text-cyan-400 font-mono text-xs tracking-[0.3em] uppercase mb-4 font-bold"
        >
          04 // THE JOURNEY
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white"
        >
          Career <span className="bg-gradient-to-r from-cyan-600 via-sky-500 to-violet-600 dark:from-cyan-400 dark:via-sky-300 dark:to-violet-400 bg-clip-text text-transparent">Progression</span>
        </motion.h2>
      </div>

      {/* Frosted Glass Experience Cards */}
      <div className="space-y-8">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            onClick={playClickSound}
            className="glass-panel p-8 sm:p-12 rounded-3xl cursor-pointer"
          >
            {/* Header info */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <span className="px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-xs font-mono font-bold flex items-center gap-2">
                <FiCalendar /> {exp.year} ({exp.duration})
              </span>
              <span className="text-xs text-slate-500 dark:text-gray-400 font-medium flex items-center gap-1">
                <FiMapPin /> {exp.location}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <h3 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                <FiBriefcase className="text-cyan-600 dark:text-cyan-400" /> {exp.company}
              </h3>
              <span className="text-cyan-600 dark:text-cyan-400 font-extrabold text-xl">{exp.role}</span>
            </div>

            <p className="text-slate-700 dark:text-gray-300 text-base leading-relaxed font-normal mb-6">
              {exp.description}
            </p>

            {/* Responsibilities */}
            <div className="space-y-3 mb-8">
              {exp.responsibilities.map((resp, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm text-slate-700 dark:text-gray-300 font-medium">
                  <FiCheckCircle className="text-cyan-600 dark:text-cyan-400 flex-shrink-0" />
                  <span>{resp}</span>
                </div>
              ))}
            </div>

            {/* Tech Badges */}
            <div className="pt-6 border-t border-slate-200 dark:border-white/10 flex flex-wrap gap-2">
              {exp.stack.map((t, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-700 dark:text-gray-300 font-bold"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
};

export default Experience;
