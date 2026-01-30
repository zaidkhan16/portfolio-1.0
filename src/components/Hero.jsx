import { motion } from "framer-motion";
import { SiMongodb, SiExpress, SiReact, SiNodedotjs } from "react-icons/si";

import profile1 from "../assets/Profile1.webp";
import profile2 from "../assets/Profile2.webp";
import profile3 from "../assets/Profile3.webp";

import useMagnetic from "../hooks/useMagnetic";

const rollingText =
  "MERN STACK DEVELOPER • REACT • NODE • EXPRESS • MONGODB • FULL STACK • ";

/* Floating animations */
const floatSlow = {
  animate: { y: [0, -14, 0], rotate: [-3, 3, -3] },
  transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
};

const floatFast = {
  animate: { y: [0, 18, 0], rotate: [4, -4, 4] },
  transition: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
};

const Hero = () => {
  const magnet = useMagnetic(0.18);

  return (
    <section
      id="home"
      className="relative min-h-screen px-6 md:px-16 pt-32 pb-20 md:py-0
                 overflow-hidden flex items-center"
    >
      {/* ================= ROLLING BACKGROUND TEXT ================= */}
      <div className="absolute top-10 md:top-5 left-0 w-full overflow-hidden pointer-events-none">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 14, ease: "linear" }}
        >
          <span className="text-[20vw] md:text-[12vw] font-black opacity-[0.05] mr-32">
            {rollingText.repeat(4)}
          </span>
        </motion.div>
      </div>

      {/* ================= MAIN GRID ================= */}
      <div
        className="relative z-10 w-full max-w-7xl mx-auto
                   grid grid-cols-1 md:grid-cols-2
                   items-center gap-16 md:gap-24"
      >
        {/* ================= LEFT CONTENT ================= */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="order-2 md:order-1
                     text-center md:text-left
                     flex flex-col items-center md:items-start"
        >
          <span
            className="inline-block mb-4 px-4 py-2 rounded-full
                       bg-cyan-400/10 text-cyan-400
                       border border-cyan-400/30
                       text-sm md:text-base"
          >
            👋 I build fun & scalable Web apps
          </span>

          <h1 className="text-5xl md:text-7xl font-black leading-tight">
            I’m <span className="highlight">Zaidkhan</span>
          </h1>

          <h2 className="text-xl md:text-2xl mt-4 text-gray-600 dark:text-gray-300">
            Full Stack MERN Developer
          </h2>

          {/* TECH ICONS */}
          <div className="mt-10 flex gap-6 md:gap-8 justify-center md:justify-start">
            <motion.div {...floatSlow}>
              <SiMongodb className="text-3xl md:text-4xl text-green-500" />
            </motion.div>

            <motion.div {...floatFast}>
              <SiExpress className="text-3xl md:text-4xl text-gray-800 dark:text-gray-200" />
            </motion.div>

            <motion.div {...floatSlow}>
              <SiReact className="text-3xl md:text-4xl text-cyan-400" />
            </motion.div>

            <motion.div {...floatFast}>
              <SiNodedotjs className="text-3xl md:text-4xl text-green-400" />
            </motion.div>
          </div>

          {/* CTA */}
          <div className="mt-12 flex gap-4 md:gap-6 w-full justify-center md:justify-start">
            <a href="#projects" className="btn-primary px-8 py-3">
              Work
            </a>
            <a href="#contact" className="btn-outline px-8 py-3">
              👋 Say Hello
            </a>
          </div>
        </motion.div>

        {/* ================= RIGHT — PLAYFUL IMAGE ZONE ================= */}
        <div
          className="relative w-full h-[400px] md:h-[520px]
                     flex items-center justify-center
                     order-1 md:order-2
                     scale-[0.85] sm:scale-90 md:scale-100"
        >
          {/* GLOW */}
          <motion.div
            className="absolute w-[300px] h-[300px] md:w-[480px] md:h-[480px]
                       bg-gradient-to-br from-cyan-400/40 via-sky-300/20 to-transparent
                       rounded-full blur-3xl"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 10, repeat: Infinity }}
          />

          {/* STICKERS */}
          <motion.span
            className="absolute top-8 left-10 text-3xl"
            {...floatFast}
          >
            🔥
          </motion.span>
          <motion.span
            className="absolute bottom-12 left-24 text-3xl"
            {...floatSlow}
          >
            ⚡
          </motion.span>
          <motion.span
            className="absolute top-20 right-16 text-3xl"
            {...floatFast}
          >
            🚀
          </motion.span>
          <motion.span
            className="absolute bottom-24 right-10 text-2xl"
            {...floatSlow}
          >
            💻
          </motion.span>

          {/* PHOTO STACK */}
          <div className="relative w-[280px] h-[340px] md:w-[360px] md:h-[420px]">
            {/* LEFT IMAGE — LAZY */}
            <motion.div
              {...floatSlow}
              whileHover={{ rotate: 0, scale: 1.08 }}
              className="absolute -left-10 md:-left-16 top-16 md:top-20
                         w-32 h-44 md:w-44 md:h-56
                         rounded-xl overflow-hidden shadow-xl
                         rotate-[-12deg] bg-white"
            >
              <img
                src={profile2}
                alt="Zaid portrait side"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* RIGHT IMAGE — LAZY */}
            <motion.div
              {...floatFast}
              whileHover={{ rotate: 0, scale: 1.08 }}
              className="absolute -right-10 md:-right-16 bottom-16 md:bottom-20
                         w-32 h-44 md:w-44 md:h-56
                         rounded-xl overflow-hidden shadow-xl
                         rotate-[10deg] bg-white"
            >
              <img
                src={profile3}
                alt="Zaid portrait creative"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* CENTER IMAGE — LCP (EAGER) */}
            <motion.div
              ref={magnet.ref}
              onMouseMove={magnet.onMouseMove}
              onMouseLeave={magnet.onMouseLeave}
              whileHover={{ scale: 1.12, rotate: 0 }}
              className="relative z-20 w-full h-full
                         rounded-2xl overflow-hidden shadow-2xl
                         rotate-[2deg] bg-white cursor-pointer"
            >
              <img
                src={profile1}
                alt="Zaid Khan main portrait"
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover"
              />

              <span
                className="absolute top-3 left-3
                           bg-cyan-400 text-black
                           text-[10px] md:text-xs
                           font-bold px-3 py-1 rounded-full"
              >
                👋 That’s Me
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
