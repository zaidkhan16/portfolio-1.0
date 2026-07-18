import { useEffect, useState } from "react";
import "./eid.css";

export default function Eid3D() {
  const [celebrate, setCelebrate] = useState(false);

  useEffect(() => {
    // Create falling stars
    for (let i = 0; i < 120; i++) {
      const star = document.createElement("div");
      star.className = "star";
      star.style.left = Math.random() * 100 + "vw";
      star.style.top = "-10px";
      star.style.animationDuration = 4 + Math.random() * 6 + "s";
      star.style.opacity = Math.random();
      document.body.appendChild(star);
    }
  }, []);

  return (
    <div className={`container ${celebrate ? "glow-bg" : ""}`}>
      <div className="card">
        <div className="moon"></div>

        <h1>
          🌙 Eid Mubarak <br />
          <span>2026</span>
        </h1>

        <h2>Peace • Happiness • Success</h2>

        <p>
          May this Eid bring joy, prosperity, and endless blessings to everyone.
        </p>

        <button className="btn" onClick={() => setCelebrate(true)}>
          Celebrate ✨
        </button>
      </div>
    </div>
  );
}
