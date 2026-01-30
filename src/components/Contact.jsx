import { motion } from "framer-motion";
import { FiMail, FiDownload } from "react-icons/fi";
import {
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
  FaGithub,
} from "react-icons/fa6";

const floatSlow = {
  animate: { y: [0, -20, 0] },
  transition: { duration: 10, repeat: Infinity, ease: "easeInOut" },
};

const floatFast = {
  animate: { y: [0, -30, 0] },
  transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
};

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative overflow-hidden pt-32 md:pt-44 pb-40 md:pb-56 px-6 md:px-16"
    >
      {/* ================= BACKGROUND TEXTURE ================= */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* ================= CYAN GLOW BASE ================= */}
      <motion.div
        className="absolute -top-40 left-1/2 -translate-x-1/2
                   w-[300px] h-[300px] md:w-[620px] md:h-[620px]
                   bg-cyan-400/25 dark:bg-cyan-400/20
                   rounded-full blur-[100px] md:blur-[150px]"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 16, repeat: Infinity }}
      />

      {/* ================= STICKER BLOBS ================= */}
      <motion.div
        {...floatSlow}
        className="absolute top-24 left-16
                   w-24 h-24 md:w-32 md:h-32
                   bg-gradient-to-br from-cyan-400/40 to-transparent
                   rounded-full blur-2xl opacity-50 md:opacity-100"
      />

      <motion.div
        {...floatFast}
        className="absolute bottom-32 right-20
                   w-32 h-32 md:w-40 md:h-40
                   bg-gradient-to-tr from-cyan-400/30 to-transparent
                   rounded-[40%] blur-3xl opacity-50 md:opacity-100"
      />

      {/* ================= FLOATING DEV STICKERS ================= */}
      <motion.span
        {...floatFast}
        className="absolute top-1/3 right-10 md:right-24
                   text-cyan-400/40 text-4xl md:text-6xl font-mono"
      >
        {"</>"}
      </motion.span>

      <motion.span
        {...floatSlow}
        className="absolute bottom-1/4 left-10 md:left-24
                   text-cyan-400/30 text-3xl md:text-5xl font-mono"
      >
        {"{ }"}
      </motion.span>

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Overline */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="tracking-widest text-sm md:text-base text-gray-400 mb-6"
        >
          … / LET’S CONNECT / …
        </motion.p>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold leading-tight mb-8 md:mb-10"
        >
          Got an idea?
          <br />
          <span className="highlight">Let’s build it together.</span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-base md:text-xl
                     text-gray-600 dark:text-gray-300
                     max-w-2xl mx-auto mb-12 md:mb-16"
        >
          Whether it’s a project, collaboration, startup idea, or just a tech
          conversation — I’m always open.
        </motion.p>

        {/* ================= CTA BUTTONS ================= */}
        <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center mb-16 md:mb-20">
          <motion.a
            href="mailto:pathanzaidkhan002@gmail.com"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="
              inline-flex items-center gap-4
              px-8 py-4 md:px-10 md:py-5 rounded-full
              bg-gradient-to-r from-cyan-400 to-cyan-300
              text-black font-semibold text-base md:text-lg
              dark:text-cyan font-semibold text-base md:text-lg
              ring-2 ring-cyan-400/60
              shadow-xl shadow-cyan-400/40
              dark:shadow-cyan-400/50
            "
          >
            <FiMail className="text-xl" />
            Say Hello
          </motion.a>

          <motion.a
            href="/resume.pdf"
            target="_blank"
            whileHover={{ scale: 1.05 }}
            className="
              inline-flex items-center gap-3
              px-8 py-4 rounded-full
              border border-cyan-400/40
              text-cyan-400 font-medium text-base
              hover:bg-cyan-400/10
              transition
            "
          >
            <FiDownload />
            Resume
          </motion.a>
        </div>

        {/* ================= SOCIALS ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex justify-center gap-8 md:gap-12 text-2xl md:text-3xl mb-20 md:mb-28"
        >
          <a
            href="https://github.com/zaidkhan16"
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-cyan-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/zaidkhan16"
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-cyan-400 transition"
          >
            <FaLinkedinIn />
          </a>

          <a
            href="https://www.instagram.com/xtron.zk/"
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-cyan-400 transition"
          >
            <FaInstagram />
          </a>

          <a
            href="https://x.com/xtronzk"
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-cyan-400 transition"
          >
            <FaXTwitter />
          </a>
        </motion.div>

        {/* ================= FOOTER ================= */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-xs md:text-sm text-gray-500 pb-10"
        >
          <p>
            Built with <span className="highlight">React</span> & ☕ by{" "}
            <span className="highlight">Zaidkhan</span>
          </p>

          <p className="mt-2 flex justify-center items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Currently open to opportunities
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
