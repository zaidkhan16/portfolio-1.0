import { useState } from "react";
import { motion } from "framer-motion";
import { SiMongodb, SiExpress, SiReact, SiNodedotjs, SiTailwindcss, SiAmazonwebservices, SiGit } from "react-icons/si";
import { FiArrowDown, FiDownload, FiBriefcase, FiZap, FiAward, FiEye } from "react-icons/fi";
import { Link } from "react-scroll";

import profile1 from "../assets/Profile1.webp";
import profile2 from "../assets/Profile2.webp";
import profile3 from "../assets/Profile3.webp";
import resumePdf from "../assets/resume.pdf";

import useMagnetic from "../hooks/useMagnetic";
import { playClickSound, playPopSound } from "../utils/sound";

const rollingText =
  "MERN STACK DEVELOPER • REACT.JS • NODE.JS • EXPRESS • MONGODB • AWS CLOUD • FULL STACK ARCHITECTURE • ";

const floatSlow = {
  animate: { y: [0, -12, 0], rotate: [-2, 2, -2] },
  transition: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
};

const floatFast = {
  animate: { y: [0, 14, 0], rotate: [3, -3, 3] },
  transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
};

const Hero = ({ onOpenResume }) => {
  const magnet = useMagnetic(0.18);
  const [activePhoto, setActivePhoto] = useState(1); // 1 = Center, 0 = Left, 2 = Right

  return (
    <section
      id="home"
      className="relative min-h-screen px-6 md:px-16 pt-36 pb-24 flex items-center justify-center overflow-hidden"
    >
      {/* ===== BACKGROUND MARQUEE TICKER ===== */}
      <div className="absolute top-20 left-0 w-full overflow-hidden pointer-events-none opacity-5 dark:opacity-10">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
        >
          <span className="text-[16vw] font-black text-slate-900 dark:text-white uppercase tracking-tighter mr-16">
            {rollingText.repeat(3)}
          </span>
        </motion.div>
      </div>

      {/* Ambient Radial Backdrops */}
      <div className="absolute top-1/4 left-10 w-[550px] h-[550px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto">

        {/* ===== CINEMATIC AGENCY GRID ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* ================= LEFT CONTENT (7 cols) ================= */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Status Pill */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-xs font-mono font-bold mb-6 backdrop-blur-2xl shadow-sm"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span>Available for Full-Time Roles & Freelance Work</span>
            </motion.div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-[1.05] text-slate-900 dark:text-white">
              CRAFTING <br />
              <span className="bg-gradient-to-r from-cyan-600 via-sky-500 to-violet-600 dark:from-cyan-400 dark:via-sky-300 dark:to-violet-400 bg-clip-text text-transparent drop-shadow-sm">
                DIGITAL MASTERY
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 text-lg sm:text-xl text-slate-700 dark:text-gray-300 max-w-2xl font-medium leading-relaxed">
              I’m <strong className="text-slate-900 dark:text-white font-extrabold">Zaidkhan Pathan</strong>, a MERN Stack Software Engineer. Weaving scalable architecture, robust REST backends, and responsive 60fps web applications.
            </p>

            {/* TECH BADGES STRIP */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              {[
                { icon: SiReact, name: "React.js", color: "text-cyan-600 dark:text-cyan-400" },
                { icon: SiNodedotjs, name: "Node.js", color: "text-emerald-600 dark:text-green-400" },
                { icon: SiExpress, name: "Express", color: "text-slate-800 dark:text-gray-200" },
                { icon: SiMongodb, name: "MongoDB", color: "text-emerald-700 dark:text-emerald-400" },
                { icon: SiTailwindcss, name: "Tailwind", color: "text-sky-600 dark:text-sky-400" },
                { icon: SiAmazonwebservices, name: "AWS", color: "text-amber-600 dark:text-amber-400" },
                { icon: SiGit, name: "Git", color: "text-red-600 dark:text-red-400" },
              ].map((tech, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.12, y: -4 }}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-800 dark:text-gray-200 backdrop-blur-2xl hover:border-cyan-500 shadow-sm transition-all cursor-pointer"
                >
                  <tech.icon className={`text-base ${tech.color}`} />
                  <span>{tech.name}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA BUTTONS */}
            <div className="mt-10 flex flex-wrap gap-4 justify-center lg:justify-start w-full">
              <Link
                to="projects"
                smooth={true}
                duration={500}
                offset={-80}
                onClick={playClickSound}
                className="px-8 py-4 rounded-full bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 !text-white font-black text-sm shadow-md hover:shadow-cyan-500/50 hover:scale-105 active:scale-95 transition-all flex items-center gap-3 cursor-pointer group"
              >
                <FiBriefcase className="text-base !text-white font-bold group-hover:rotate-12 transition-transform" />
                <span className="!text-white font-black">Selected Works</span>
              </Link>

              <button
                onClick={() => {
                  playClickSound();
                  if (onOpenResume) onOpenResume();
                }}
                className="px-7 py-4 rounded-full bg-slate-900 dark:bg-slate-800 text-white font-black text-sm hover:bg-slate-800 dark:hover:bg-slate-700 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 shadow-md group cursor-pointer border border-slate-700/50"
              >
                <FiEye className="text-cyan-400 text-base group-hover:scale-110 transition-transform" />
                <span className="text-white font-black">View Resume</span>
              </button>

              <a
                href={resumePdf}
                download="Zaidkhan_Pathan_Resume.pdf"
                onClick={playClickSound}
                className="px-7 py-4 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-cyan-500 text-slate-900 dark:text-white font-black text-sm backdrop-blur-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 shadow-md group"
              >
                <FiDownload className="text-cyan-600 dark:text-cyan-400 text-base group-hover:-translate-y-1 transition-transform" />
                <span className="text-slate-900 dark:text-white font-black">Download CV</span>
              </a>
            </div>
          </motion.div>

          {/* ================= RIGHT CONTENT: UNIQUE 3D PHOTO PRISM FAN SHOWCASE (5 cols) ================= */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[460px]">

            {/* Glowing Ambient Backdrop Halo */}
            <div className="absolute w-[360px] h-[360px] sm:w-[440px] sm:h-[440px] bg-gradient-to-tr from-cyan-500/30 via-violet-500/30 to-amber-500/20 rounded-full blur-3xl pointer-events-none" />

            {/* Floating Sticker Badge 1 */}
            <motion.div
              {...floatSlow}
              className="absolute -top-6 left-2 z-30 px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-cyan-400/50 text-cyan-300 text-xs font-bold shadow-2xl flex items-center gap-1.5 backdrop-blur-md cursor-pointer hover:scale-110 transition-transform"
            >
              <FiZap className="text-amber-400" />
              <span>Full Stack MERN</span>
            </motion.div>

            {/* Floating Sticker Badge 2 */}
            <motion.div
              {...floatFast}
              className="absolute -bottom-6 right-2 z-30 px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-emerald-400/50 text-emerald-300 text-xs font-bold shadow-2xl flex items-center gap-1.5 backdrop-blur-md cursor-pointer hover:scale-110 transition-transform"
            >
              <FiAward className="text-cyan-400" />
              <span>UI/UX Architecture</span>
            </motion.div>

            {/* ===== UNIQUE PHOTO FAN CONTAINER ===== */}
            <div className="relative w-[300px] h-[360px] sm:w-[340px] sm:h-[400px] flex items-center justify-center">

              {/* PHOTO 1: LEFT CARD (Profile 2) */}
              <motion.div
                onClick={() => {
                  playPopSound();
                  setActivePhoto(0);
                }}
                onMouseEnter={() => setActivePhoto(0)}
                animate={{
                  rotate: activePhoto === 0 ? 0 : -18,
                  scale: activePhoto === 0 ? 1.12 : 0.92,
                  x: activePhoto === 0 ? 0 : -55,
                  zIndex: activePhoto === 0 ? 30 : 10,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="absolute w-[210px] h-[270px] sm:w-[240px] sm:h-[310px] rounded-3xl overflow-hidden p-3 bg-slate-900 border-2 border-cyan-400/60 shadow-[0_20px_40px_rgba(0,0,0,0.7)] cursor-pointer group"
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden">
                  <img
                    src={profile2}
                    alt="Zaidkhan Pathan"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                  <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-cyan-400/20 backdrop-blur-md border border-cyan-400/40 text-cyan-300 text-[10px] font-bold">
                    ✨ Visionary
                  </div>
                </div>
              </motion.div>

              {/* PHOTO 2: RIGHT CARD (Profile 3) */}
              <motion.div
                onClick={() => {
                  playPopSound();
                  setActivePhoto(2);
                }}
                onMouseEnter={() => setActivePhoto(2)}
                animate={{
                  rotate: activePhoto === 2 ? 0 : 16,
                  scale: activePhoto === 2 ? 1.12 : 0.92,
                  x: activePhoto === 2 ? 0 : 55,
                  zIndex: activePhoto === 2 ? 30 : 10,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="absolute w-[210px] h-[270px] sm:w-[240px] sm:h-[310px] rounded-3xl overflow-hidden p-3 bg-slate-900 border-2 border-violet-500/60 shadow-[0_20px_40px_rgba(0,0,0,0.7)] cursor-pointer group"
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden">
                  <img
                    src={profile3}
                    alt="Zaidkhan Pathan"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                  <div className="absolute top-2 right-2 px-2.5 py-0.5 rounded-full bg-violet-400/20 backdrop-blur-md border border-violet-400/40 text-violet-300 text-[10px] font-bold">
                    🚀 Production
                  </div>
                </div>
              </motion.div>

              {/* PHOTO 3: CENTER MAGNETIC CARD (Profile 1) */}
              <motion.div
                ref={magnet.ref}
                onMouseMove={magnet.onMouseMove}
                onMouseLeave={magnet.onMouseLeave}
                onClick={() => {
                  playPopSound();
                  setActivePhoto(1);
                }}
                onMouseEnter={() => setActivePhoto(1)}
                animate={{
                  rotate: activePhoto === 1 ? 0 : 2,
                  scale: activePhoto === 1 ? 1.08 : 0.95,
                  x: 0,
                  zIndex: activePhoto === 1 ? 30 : 20,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="absolute w-[220px] h-[280px] sm:w-[250px] sm:h-[320px] rounded-3xl overflow-hidden p-3 bg-slate-950 border-2 border-cyan-400 shadow-[0_25px_60px_rgba(6,182,212,0.3)] cursor-pointer group"
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden">
                  <img
                    src={profile1}
                    alt="Zaidkhan Pathan"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-85" />

                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 border border-cyan-400/60 text-cyan-300 text-xs font-bold shadow-md">
                    👋 Zaidkhan Pathan
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-[11px] text-gray-200 font-mono font-bold">Software Eng.</span>
                    <span className="text-[11px] text-cyan-400 font-mono font-bold">2 + Yrs</span>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>

        </div>

      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-70 hover:opacity-100 transition-opacity cursor-pointer">
        <span className="text-[11px] font-mono tracking-widest text-cyan-600 dark:text-cyan-400 uppercase font-extrabold">Explore Story</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <FiArrowDown className="text-cyan-600 dark:text-cyan-400" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
