import React, { useState, useRef, useEffect } from "react";
import { FiTerminal, FiCornerDownLeft } from "react-icons/fi";
import { playClickSound, playPopSound } from "../utils/sound";

const COMMANDS = {
  help: `Available commands:
  - about       : Learn about Zaidkhan Pathan
  - skills      : List technical stack & tools
  - experience  : Show career history & roles
  - projects    : View featured live applications
  - contact     : Get email & social links
  - resume      : Download / View PDF resume
  - clear       : Clear terminal screen
  - sudo hire   : Unlock special message`,

  about: `Zaidkhan Pathan — MERN Stack Software Engineer.
Building scalable web apps, robust APIs, and modern 60fps user experiences.`,

  skills: `Frontend : React.js, JavaScript (ES6+), Tailwind CSS, Redux Toolkit
Backend  : Node.js, Express.js, REST APIs, JWT Auth
Database : MongoDB, Mongoose ORM
Cloud    : AWS, Git/GitHub`,

  experience: `1. Tryangle Tech — Software Engineer (June 2024 – June 2026) | MERN, AWS, DMS
2. Sparks to Ideas — MERN Stack Intern (Jan 2024 – May 2024) | React, Node`,

  projects: `1. Innovex Crop (Live Production) — https://www.innovexcrop.com
2. Scholar Binder (MERN Student App) — https://scholar-binder.vercel.app
3. E-Shop Platform (Full Stack) — GitHub
4. Reminder App (React Utility) — https://todo-01-henna.vercel.app`,

  contact: `Email    : pathanzaidkhan99@gmail.com
Location : Ahmedabad, Gujarat, India
GitHub   : https://github.com/zaidkhan16
LinkedIn : https://www.linkedin.com/in/zaidkhan16`,

  resume: `📄 Opening Zaidkhan Pathan Resume...
Direct link: /resume.pdf`,

  cv: `📄 Opening Zaidkhan Pathan Resume...
Direct link: /resume.pdf`,

  "sudo hire": `🎉 Excellent choice! Let's build something awesome together.
Send an email to pathanzaidkhan99@gmail.com to get started!`,
};

const InteractiveTerminal = () => {
  const [history, setHistory] = useState([
    { text: "Welcome to Zaidkhan's Interactive Cyber Terminal v2.0!", type: "info" },
    { text: "Type 'help' to see available commands.", type: "system" },
  ]);
  const [inputVal, setInputVal] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    playClickSound();

    const newHistory = [...history, { text: `> ${inputVal}`, type: "user" }];

    if (cmd === "clear") {
      setHistory([]);
      setInputVal("");
      return;
    }

    if (cmd === "resume" || cmd === "cv") {
      window.open("/resume.pdf", "_blank");
    }

    if (COMMANDS[cmd]) {
      newHistory.push({ text: COMMANDS[cmd], type: "response" });
    } else {
      newHistory.push({
        text: `Command not recognized: '${cmd}'. Type 'help' for options.`,
        type: "error",
      });
    }

    setHistory(newHistory);
    setInputVal("");
  };

  return (
    <div className="my-14 max-w-4xl mx-auto px-6">
      {/* Terminal Container */}
      <div className="rounded-3xl bg-[#030712] border border-cyan-500/30 shadow-2xl overflow-hidden font-mono text-sm">
        {/* Terminal Header */}
        <div className="px-4 py-3 bg-[#0a0f1d] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
            <span className="text-xs text-gray-400 font-semibold ml-2 flex items-center gap-1.5">
              <FiTerminal className="text-cyan-400" /> zaidkhan@terminal:~
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                playPopSound();
                setHistory([{ text: "Terminal reset.", type: "info" }]);
              }}
              className="px-2.5 py-0.5 rounded text-[11px] bg-white/5 hover:bg-white/10 text-gray-400 border border-white/10"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Output Body */}
        <div className="p-5 h-64 sm:h-72 overflow-y-auto space-y-3 bg-[#030712] text-gray-300">
          {history.map((item, idx) => (
            <div key={idx} className="whitespace-pre-wrap leading-relaxed">
              {item.type === "user" ? (
                <span className="text-cyan-400 font-bold">{item.text}</span>
              ) : item.type === "error" ? (
                <span className="text-red-400">{item.text}</span>
              ) : item.type === "info" ? (
                <span className="text-violet-400 font-semibold">{item.text}</span>
              ) : (
                <span className="text-emerald-300 font-mono">{item.text}</span>
              )}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input Line */}
        <form onSubmit={handleCommand} className="p-3.5 bg-[#0a0f1d] border-t border-white/10 flex items-center gap-2">
          <span className="text-cyan-400 font-bold">zaidkhan$</span>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type 'help', 'skills', 'projects'..."
            className="flex-1 bg-transparent border-none outline-none text-cyan-300 placeholder-gray-600 font-mono text-sm"
          />
          <button type="submit" className="p-1.5 text-cyan-400 hover:text-white transition-colors">
            <FiCornerDownLeft size={16} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default InteractiveTerminal;
