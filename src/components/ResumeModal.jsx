import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiDownload, FiExternalLink, FiFileText } from "react-icons/fi";
import { playClickSound, playPopSound } from "../utils/sound";
import resumePdf from "../assets/resume.pdf";

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleClose = () => {
    playPopSound();
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 sm:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-5xl h-[85vh] bg-white dark:bg-[#090d16] border border-slate-200 dark:border-cyan-500/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col z-10"
        >
          {/* Modal Header */}
          <div className="px-6 py-4 bg-slate-100 dark:bg-[#030712] border-b border-slate-200 dark:border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                <FiFileText size={22} />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                  Zaidkhan Pathan — Resume / CV
                </h3>
                <p className="text-xs text-slate-500 dark:text-gray-400 font-medium">
                  MERN Stack Software Engineer
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Direct Open in New Tab Button */}
              <a
                href={resumePdf}
                target="_blank"
                rel="noreferrer"
                onClick={playClickSound}
                className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white text-xs font-bold hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
              >
                <FiExternalLink size={14} />
                <span>Open in Tab</span>
              </a>

              {/* Download Button */}
              <a
                href={resumePdf}
                download="Zaidkhan_Pathan_Resume.pdf"
                onClick={playClickSound}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md transition-all hover:scale-105"
              >
                <FiDownload size={14} />
                <span>Download PDF</span>
              </a>

              {/* Close Button */}
              <button
                onClick={handleClose}
                className="p-2 rounded-full bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-gray-300 hover:text-cyan-500 dark:hover:text-white transition-colors ml-1"
                aria-label="Close modal"
              >
                <FiX size={20} />
              </button>
            </div>
          </div>

          {/* Modal Body / PDF Viewer Frame */}
          <div className="flex-1 bg-slate-100 dark:bg-[#02050b] relative w-full h-full">
            <iframe
              src={`${resumePdf}#toolbar=1&navpanes=0`}
              title="Zaidkhan Pathan Resume PDF"
              className="w-full h-full border-none"
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ResumeModal;
