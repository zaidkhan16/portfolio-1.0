import { motion } from "framer-motion";

const skills = [
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "Tailwind CSS",
  "JWT",
  "REST API",
  "Git",
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Skills = () => {
  return (
    <section id="skills" className="relative section overflow-hidden">
      {/* ===== Background glow ===== */}
      <motion.div
        className="absolute -top-24 -right-24 w-[400px] h-[400px]
                   bg-cyan-400/20 rounded-full blur-3xl"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ===== Heading ===== */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="section-title text-center mb-16"
      >
        Skills & <span className="highlight">Tools</span>
      </motion.h2>

      {/* ===== Skill Grid ===== */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 max-w-6xl mx-auto"
      >
        {skills.map((skill, i) => (
          <motion.div
            key={skill}
            variants={item}
            whileHover={{
              y: -10,
              rotate: -1.5,
            }}
            whileTap={{ scale: 0.95 }}
            className="
              relative group cursor-pointer
              rounded-2xl p-6 text-center font-semibold
              bg-white/5 dark:bg-white/5
              border border-white/10
              backdrop-blur-xl
              transition-all duration-300
            "
          >
            {/* Glow layer */}
            <span
              className="
                absolute inset-0 rounded-2xl opacity-0
                bg-gradient-to-br from-cyan-400/30 to-transparent
                blur-xl
                group-hover:opacity-100
                transition duration-300
              "
            />

            {/* Animated border */}
            <span
              className="
                absolute inset-0 rounded-2xl
                border border-cyan-400/0
                group-hover:border-cyan-400/40
                transition duration-300
              "
            />

            {/* Content */}
            <span className="relative z-10 text-lg">{skill}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
