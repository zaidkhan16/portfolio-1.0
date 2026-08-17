import { motion } from "framer-motion";
import { useState } from "react";
import { FiMail, FiDownload, FiSend, FiCheck, FiMapPin, FiEye } from "react-icons/fi";
import { FaLinkedinIn, FaInstagram, FaXTwitter, FaGithub } from "react-icons/fa6";
import confetti from "canvas-confetti";
import { playClickSound } from "../utils/sound";
import resumePdf from "../assets/resume.pdf";

const Contact = ({ onOpenResume }) => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    playClickSound();
    setSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 80,
      origin: { y: 0.7 },
      colors: ["#06b6d4", "#38bdf8", "#8b5cf6"],
    });

    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 4000);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden pt-32 pb-44 px-6 md:px-16"
    >
      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Chapter Marker Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-cyan-600 dark:text-cyan-400 font-mono text-xs tracking-[0.3em] uppercase mb-4 font-bold"
          >
            05 // THE PORTAL
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white"
          >
            Let’s build something <br />
            <span className="bg-gradient-to-r from-cyan-600 via-sky-500 to-violet-600 dark:from-cyan-400 dark:via-sky-300 dark:to-violet-400 bg-clip-text text-transparent">
              extraordinary together
            </span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* LEFT: Direct Contact Cards & Socials (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass-panel p-8 rounded-3xl">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Direct Portal</h3>
              <p className="text-slate-700 dark:text-gray-300 text-sm mb-6 leading-relaxed font-normal">
                Whether you have a job opportunity, software project proposal, or tech inquiry — my inbox is always open.
              </p>

              {/* Email Button */}
              <a
                href="mailto:pathanzaidkhan99@gmail.com"
                onClick={playClickSound}
                className="flex items-center gap-4 p-4 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/25 transition-all mb-4 group shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-600 dark:text-cyan-400 text-xl group-hover:scale-110 transition-transform">
                  <FiMail />
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-500 dark:text-gray-400 uppercase font-bold">Email Address</p>
                  <p className="font-bold text-sm sm:text-base text-cyan-700 dark:text-cyan-300">pathanzaidkhan99@gmail.com</p>
                </div>
              </a>

              {/* Location Badge */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-violet-500/20 border border-violet-400/40 flex items-center justify-center text-violet-600 dark:text-violet-400 text-xl">
                  <FiMapPin />
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-500 dark:text-gray-400 uppercase font-bold">Location</p>
                  <p className="font-bold text-sm text-slate-900 dark:text-gray-200">Ahmedabad, Gujarat, India</p>
                </div>
              </div>

              {/* Resume CTA */}
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    if (onOpenResume) onOpenResume();
                  }}
                  className="flex-1 py-3.5 rounded-full bg-slate-900 dark:bg-slate-800 text-white font-black text-sm hover:bg-slate-800 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2 shadow-sm border border-slate-700/50 cursor-pointer"
                >
                  <FiEye className="text-cyan-400 text-base" />
                  <span>View Resume</span>
                </button>

                <a
                  href={resumePdf}
                  download="Zaidkhan_Pathan_Resume.pdf"
                  onClick={playClickSound}
                  className="flex-1 py-3.5 rounded-full bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-black text-sm hover:scale-[1.02] transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <FiDownload className="text-cyan-600 dark:text-cyan-400" />
                  <span className="text-slate-900 dark:text-white font-black">Download</span>
                </a>
              </div>
            </div>

            {/* Social Icons Strip */}
            <div className="glass-panel p-6 rounded-3xl flex items-center justify-around text-2xl">
              {[
                { icon: FaGithub, href: "https://github.com/zaidkhan16", label: "GitHub" },
                { icon: FaLinkedinIn, href: "https://www.linkedin.com/in/zaidkhan16", label: "LinkedIn" },
                { icon: FaInstagram, href: "https://www.instagram.com/xtron.zk/", label: "Instagram" },
                { icon: FaXTwitter, href: "https://x.com/xtronzk", label: "X" },
              ].map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={playClickSound}
                  whileHover={{ scale: 1.2, y: -4 }}
                  className="p-3 rounded-xl text-slate-600 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-white/[0.04] transition-colors"
                  aria-label={s.label}
                >
                  <s.icon />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: Frosted Message Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass-panel p-8 sm:p-12 rounded-3xl relative"
          >
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Send Me a Message</h3>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center flex flex-col items-center justify-center"
              >
                <div className="w-16 h-16 rounded-full bg-cyan-600 dark:bg-cyan-500 text-white flex items-center justify-center text-2xl mb-4 shadow-md">
                  <FiCheck className="!text-white" />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Message Sent!</h4>
                <p className="text-slate-700 dark:text-gray-300 text-sm max-w-md font-normal">
                  Thank you for reaching out! Zaidkhan will respond to your message shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-gray-300 font-bold mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-5 py-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-gray-300 font-bold mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full px-5 py-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-gray-300 font-bold mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full px-5 py-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-semibold resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 !text-white font-black text-base shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-3 cursor-pointer border border-cyan-400"
                >
                  <FiSend className="!text-white" />
                  <span className="!text-white font-black">Send Message</span>
                </button>
              </form>
            )}
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
