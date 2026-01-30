import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiSun, FiMoon } from "react-icons/fi";

const menuItems = ["home", "skills", "experience", "projects", "contact"];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);

  /* Load theme */
  useEffect(() => {
    const theme = localStorage.getItem("theme");
    if (theme === "light") {
      setDark(false);
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  }, []);

  /* Toggle theme */
  const toggleTheme = () => {
    if (dark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDark(!dark);
  };

  return (
    <>
      {/* ================= FLOATING ACTION BUTTONS ================= */}
      <div className="fixed top-6 right-6 z-50 flex gap-4">
        {/* Theme Toggle */}
        <motion.button
          whileHover={{ scale: 1.15, rotate: 10 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleTheme}
          className="
            p-3 rounded-full
            bg-white/90 dark:bg-black/70
            text-black dark:text-white
            ring-2 ring-cyan-400/70
            backdrop-blur-xl
            border border-black/10 dark:border-white/10
            shadow-lg
          "
        >
          {dark ? <FiSun size={20} /> : <FiMoon size={20} />}
        </motion.button>

        {/* Menu Button (FIXED VISIBILITY) */}
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setOpen(true)}
          className="
            p-3 rounded-full
            bg-gradient-to-br from-cyan-400 to-cyan-300
           bg-white/90 dark:bg-black/70
            text-black dark:text-white
            ring-2 ring-cyan-400/70
            shadow-xl shadow-cyan-400/50
          "
        >
          <FiMenu size={22} />
        </motion.button>
      </div>

      {/* ================= FULLSCREEN MENU ================= */}
      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            {/* Slide-in Panel */}
            <motion.nav
              className="
                fixed top-0 right-0 h-full w-80
                bg-white dark:bg-[#0A0F1E]
                text-black dark:text-white
                z-50 px-10 py-12
                flex flex-col
                border-l border-black/10 dark:border-white/10
              "
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              {/* Close Button */}
              <motion.button
                whileHover={{ rotate: 90, scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setOpen(false)}
                className="self-end mb-12 text-gray-500 hover:text-cyan-400"
              >
                <FiX size={28} />
              </motion.button>

              {/* Menu Items */}
              <div className="flex flex-col gap-10 mt-10">
                {menuItems.map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.12 }}
                  >
                    <Link
                      to={item}
                      smooth={true}
                      duration={600}
                      offset={-80}
                      onClick={() => setOpen(false)}
                      className="
                        text-3xl font-bold tracking-wide
                        cursor-pointer
                        text-gray-700 dark:text-gray-300
                        hover:text-cyan-400
                        transition
                      "
                    >
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Footer */}
              <div className="mt-auto text-sm opacity-50">© 2024 Zaid Khan</div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
