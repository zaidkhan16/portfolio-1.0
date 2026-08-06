import React from "react";
import { Link } from "react-scroll";
import { FiArrowUp, FiHeart } from "react-icons/fi";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="relative bg-[#02050e] border-t border-white/10 py-12 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-violet-600 flex items-center justify-center text-white font-black text-sm">
            ZK
          </div>
          <span className="text-gray-300 text-sm font-medium">
            Designed & Built by <strong className="text-cyan-400">Zaidkhan Pathan</strong>
          </span>
        </div>

        {/* Quick Nav Links */}
        <div className="flex flex-wrap gap-6 text-xs text-gray-400 font-mono">
          {["home", "about", "experience", "skills", "projects", "contact"].map((link) => (
            <Link
              key={link}
              to={link}
              smooth={true}
              duration={500}
              offset={-80}
              className="hover:text-cyan-400 transition-colors cursor-pointer capitalize"
            >
              {link}
            </Link>
          ))}
        </div>

        {/* Back to Top */}
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Link
            to="home"
            smooth={true}
            duration={600}
            className="p-3 rounded-full bg-white/5 border border-white/10 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all flex items-center justify-center cursor-pointer shadow-lg"
            aria-label="Back to top"
          >
            <FiArrowUp size={18} />
          </Link>
        </motion.div>

      </div>
    </footer>
  );
};

export default Footer;
