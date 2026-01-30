import { motion } from "framer-motion";

const experiences = [
  {
    year: "June 2024 – Present",
    duration: "1 year 6 months",
    company: "Tryangle Tech",
    role: "Software Engineer",
    stack: "MERN / AWS / DMS",
  },
  {
    year: "Jan 2024 - May 2024",
    duration: "6 months",
    company: "Sparks to Ideas",
    role: "MERN Stack Intern",
    stack: "React / Node / MongoDB",
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative px-6 md:px-16 py-20 md:py-28 overflow-hidden"
    >
      {/* ===== Heading ===== */}
      <div className="mb-10 md:mb-14">
        <p className="text-gray-400 tracking-widest mb-2 text-sm md:text-base">
          … / Work …
        </p>
        <h2 className="text-3xl md:text-5xl font-bold">
          Experience <span className="highlight">Timeline</span>
        </h2>
      </div>

      {/* ===== Table/List Wrapper ===== */}
      <div
        className="
          relative max-w-6xl mx-auto
          rounded-2xl md:rounded-3xl overflow-hidden
          border border-white/10
          bg-white/5 backdrop-blur-xl
        "
      >
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`
              group
              flex flex-col md:grid 
              md:grid-cols-[200px_1fr_1.5fr]
              items-start md:items-center
              px-6 md:px-12
              py-8 md:py-6
      bg-white dark:bg-black/30
            border border-black/10 dark:border-white/10
              hover:bg-cyan-400/10 md:hover:bg-white
              md:hover:text-black
              transition-all duration-300
              relative
            `}
          >
            {/* Mobile Timeline Dot/Line */}
            <div className="absolute left-0 top-10 bottom-0 w-[2px] bg-cyan-400/30 md:hidden" />

            {/* ===== YEAR COLUMN ===== */}
            <div className="text-sm mb-4 md:mb-0 relative pl-4 md:pl-0">
              {/* Mobile Dot */}
              <div className="absolute left-[-5px] top-1.5 w-2 h-2 rounded-full bg-cyan-400 md:hidden" />

              <p className="font-bold md:font-medium text-cyan-400 md:text-inherit">
                {exp.year}
              </p>
              <p className="text-xs opacity-60 uppercase tracking-tight">
                {exp.duration}
              </p>
            </div>

            {/* ===== COMPANY COLUMN ===== */}
            <div className="text-xl md:text-base font-semibold md:font-medium mb-1 md:mb-0 pl-4 md:pl-0">
              {exp.company}
            </div>

            {/* ===== ROLE COLUMN ===== */}
            <div className="text-left md:text-right text-sm pl-4 md:pl-0 ">
              <span className="font-medium block md:inline">{exp.role}</span>
              <span className="hidden md:inline text-gray-500"> | </span>
              <span className="text-gray-400 md:text-inherit block md:inline mt-1 md:mt-0 italic md:not-italic ">
                {exp.stack}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ===== Footer ===== */}
      <div className="mt-8 text-sm text-gray-400 flex items-center gap-2">
        <span className="w-8 h-[1px] bg-gray-700" />
        Total experience:{" "}
        <span className="text-cyan-400 font-medium">1.5+ years</span>
      </div>
    </section>
  );
};

export default Experience;
