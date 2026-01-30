import { motion } from "framer-motion";

const facts = [
  "Turns coffee ☕ into production-ready code",
  "Loves clean UI more than dark mode debates",
  "Optimizes backend logic for fun (yes, really)",
  "Deploys… then refreshes 5 times just to be sure",
];

const About = () => {
  return (
    // Added responsive padding (px-6) and vertical spacing (py-20)
    <section
      id="about"
      className="relative section overflow-hidden px-6 py-20 md:py-32"
    >
      {/* ===== Decorative background shapes ===== */}
      {/* Reduced sizes for mobile (w-64) and scaled up for desktop (md:w-[420px]) */}
      <motion.div
        className="absolute -top-20 -left-20 w-64 h-64 md:w-[420px] md:h-[420px]
                   bg-cyan-400/20 rounded-full blur-3xl -z-10"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute -bottom-20 -right-20 w-64 h-64 md:w-[360px] md:h-[360px]
                   bg-cyan-400/10 rounded-full blur-3xl -z-10"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ===== Content Grid ===== */}
      {/* Changed gap-16 to gap-10 for mobile, scaling up on md screens */}
      <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        {/* ===== LEFT: BIG STATEMENT ===== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} // Changed x to y for smoother mobile entrance
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-left"
        >
          <p className="text-gray-400 tracking-widest mb-3 text-sm md:text-base">
            … / About Me …
          </p>

          {/* Adjusted text sizes: 3xl for mobile, 5xl for desktop */}
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
            I build things for the web —
            <br className="hidden md:block" />
            <span className="highlight">
              {" "}
              and I enjoy every bug along the way.
            </span>
          </h2>

          <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-md">
            I’m Zaid, a MERN Stack Developer who cares about performance,
            usability, and writing code that future-me won’t hate.
          </p>
        </motion.div>

        {/* ===== RIGHT: FUN FACT PANEL ===== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="
            relative rounded-3xl p-6 md:p-10
            bg-white/5 dark:bg-black/20
            border border-white/10
            backdrop-blur-xl
          "
        >
          {/* Accent line */}
          <span className="absolute left-0 top-0 h-full w-1 bg-cyan-400 rounded-l-3xl" />

          <p className="mb-6 text-lg">
            Some <span className="highlight font-semibold">fun facts</span>{" "}
            about me:
          </p>

          <ul className="space-y-4">
            {facts.map((fact, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 items-start"
              >
                <span className="text-cyan-400 text-lg mt-1">▹</span>
                <span className="text-sm md:text-base text-gray-700 dark:text-gray-300">
                  {fact}
                </span>
              </motion.li>
            ))}
          </ul>

          {/* Tags */}
          <div className="mt-8 flex flex-wrap gap-2 md:gap-3">
            {[
              "⚡ MERN Stack",
              "🎨 UI Focused",
              "🧠 Problem Solver",
              "🚀 Performance Driven",
            ].map((tag, i) => (
              <motion.span
                key={i}
                whileHover={{ scale: 1.05 }}
                className="
                  px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm
                  bg-cyan-400/10 text-cyan-400
                  border border-cyan-400/30
                "
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
