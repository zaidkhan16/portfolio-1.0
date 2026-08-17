import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiSun, FiMoon, FiSend, FiVolume2, FiVolumeX, FiFileText } from "react-icons/fi";
import { playClickSound, playPopSound, setSoundEnabled } from "../utils/sound";

const menuItems = ["home", "about", "experience", "skills", "projects", "contact"];

const Navbar = ({ onOpenResume }) => {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [audioOn, setAudioOn] = useState(true);

  /* Load theme & scroll handler */
  useEffect(() => {
    const theme = localStorage.getItem("theme");
    if (theme === "light") {
      setDark(false);
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Toggle theme */
  const toggleTheme = () => {
    playPopSound();
    if (dark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDark(!dark);
  };

  /* Toggle sound */
  const toggleAudio = () => {
    const nextState = !audioOn;
    setAudioOn(nextState);
    setSoundEnabled(nextState);
    if (nextState) {
      playPopSound();
    }
  };

  return (
    <>
      {/* ================= MINIMALIST FLOATING GLASS NAVBAR ================= */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled
            ? "py-3 bg-white/95 dark:bg-[#030712]/95 backdrop-blur-2xl border-b border-slate-200 dark:border-white/10 shadow-lg"
            : "py-6 bg-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="home"
            smooth={true}
            duration={500}
            onClick={playClickSound}
            className="cursor-pointer group flex items-center gap-2.5"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-900 dark:bg-gradient-to-tr dark:from-cyan-500 dark:to-violet-600 flex items-center justify-center !text-white font-black text-xl shadow-md group-hover:scale-110 transition-transform border border-slate-800 dark:border-cyan-400/50">
              ZK
            </div>
            <span className="font-black text-xl tracking-tight text-slate-950 dark:text-white hidden sm:inline-block">
              Zaid<span className="text-cyan-600 dark:text-cyan-400">khan</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-white/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-800 backdrop-blur-2xl rounded-full px-6 py-2 shadow-md">
            {menuItems.map((item) => (
              <Link
                key={item}
                to={item}
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                onClick={playClickSound}
                activeClass="!text-cyan-600 dark:!text-cyan-400 font-bold bg-cyan-500/15 rounded-full"
                className="px-4 py-1.5 text-sm font-bold text-slate-800 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors cursor-pointer capitalize hover:scale-105"
              >
                {item}
              </Link>
            ))}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-3">
            {/* Audio Toggle Button */}
            <motion.button
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleAudio}
              className={`p-2.5 rounded-full border backdrop-blur-2xl transition-all shadow-sm ${audioOn
                  ? "bg-cyan-500/15 border-cyan-500/50 text-cyan-600 dark:text-cyan-400"
                  : "bg-slate-200 dark:bg-slate-900 border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-400"
                }`}
              title={audioOn ? "Audio Sound FX: Enabled" : "Audio Sound FX: Muted"}
            >
              {audioOn ? <FiVolume2 size={18} /> : <FiVolumeX size={18} />}
            </motion.button>

            {/* Theme Toggle Button */}
            <motion.button
              whileHover={{ scale: 1.15, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2.5 rounded-full bg-slate-200 dark:bg-slate-900 text-amber-500 dark:text-amber-400 border border-slate-300 dark:border-slate-800 hover:border-cyan-500 backdrop-blur-2xl transition-all shadow-sm"
              aria-label="Toggle Theme"
            >
              {dark ? <FiSun size={18} className="text-amber-400" /> : <FiMoon size={18} className="text-cyan-600" />}
            </motion.button>

            {/* Resume / CV Action Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                playClickSound();
                if (onOpenResume) onOpenResume();
              }}
              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-200/80 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs hover:border-cyan-500 transition-all cursor-pointer shadow-sm"
            >
              <FiFileText className="text-cyan-600 dark:text-cyan-400" size={14} />
              <span>Resume / CV</span>
            </motion.button>

            {/* Let's Talk CTA */}
            <Link
              to="contact"
              smooth={true}
              duration={500}
              onClick={playClickSound}
              className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 !text-white font-black text-sm shadow-md hover:shadow-cyan-500/50 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <span className="!text-white font-black">Let's Talk</span>
              <FiSend size={14} className="!text-white" />
            </Link>

            {/* Mobile Menu Hamburger Button (100% Visible in Light & Dark mode) */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                playClickSound();
                setOpen(true);
              }}
              className="md:hidden p-2.5 rounded-full bg-slate-900 dark:bg-cyan-500 !text-white shadow-md font-bold hover:bg-slate-800 dark:hover:bg-cyan-400 transition-colors border border-slate-800 dark:border-cyan-400"
              aria-label="Open Navigation"
            >
              <FiMenu size={20} className="!text-white" />
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* ================= FULLSCREEN MOBILE MENU ================= */}
      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-xl z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            {/* Slide-in Drawer */}
            <motion.nav
              className="fixed top-0 right-0 h-full w-80 bg-white dark:bg-[#030712] border-l border-slate-200 dark:border-white/10 text-slate-900 dark:text-white z-50 px-8 py-10 flex flex-col justify-between shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <div>
                <div className="flex items-center justify-between pb-8 border-b border-slate-200 dark:border-white/10">
                  <span className="font-extrabold text-2xl tracking-wide text-slate-900 dark:text-white">
                    Navigation
                  </span>
                  <motion.button
                    whileHover={{ rotate: 90, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                      playClickSound();
                      setOpen(false);
                    }}
                    className="p-2 rounded-full bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-gray-400 hover:text-cyan-500"
                  >
                    <FiX size={24} />
                  </motion.button>
                </div>

                <div className="flex flex-col gap-6 mt-8">
                  {menuItems.map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                    >
                      <Link
                        to={item}
                        smooth={true}
                        duration={500}
                        offset={-80}
                        onClick={() => {
                          playClickSound();
                          setOpen(false);
                        }}
                        className="text-2xl font-bold text-slate-800 dark:text-gray-200 hover:text-cyan-500 dark:hover:text-cyan-400 cursor-pointer capitalize flex items-center justify-between group"
                      >
                        <span>{item}</span>
                        <span className="text-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity">
                          →
                        </span>
                      </Link>
                    </motion.div>
                  ))}

                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: menuItems.length * 0.08 }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound();
                        setOpen(false);
                        if (onOpenResume) onOpenResume();
                      }}
                      className="w-full py-3.5 mt-2 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-base shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <FiFileText size={18} />
                      <span>View Resume / CV</span>
                    </button>
                  </motion.div>
                </div>
              </div>

              {/* Mobile Footer */}
              <div className="pt-6 border-t border-slate-200 dark:border-white/10">
                <p className="text-xs text-slate-500 dark:text-gray-400 font-medium">
                  MERN Stack Software Engineer
                </p>
                <p className="text-xs text-cyan-600 dark:text-cyan-400 mt-1 font-mono font-semibold">
                  pathanzaidkhan002@gmail.com
                </p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
