"use client";
import { motion } from "framer-motion";

const skills = [
  { name: "JavaScript", val: 88, color: "linear-gradient(90deg,#fbbf24,#fde68a)" },
  { name: "React", val: 75, color: "linear-gradient(90deg,#7c6aff,#a78bfa)" },
  { name: "Python", val: 60, color: "linear-gradient(90deg,#06d6a0,#5eead4)" },
  { name: "System Design", val: 50, color: "linear-gradient(90deg,#f471b5,#e879f9)" },
  { name: "ML / AI", val: 30, color: "linear-gradient(90deg,#a78bfa,#c4b5fd)" },
];

export default function SkillsTile() {
  return (
    <motion.article
      className="tile col-span-12 md:col-span-4"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.015, y: -3, transition: { type: "spring", stiffness: 300, damping: 20 } }}
    >
      <p className="section-label">Proficiency</p>
      <p className="section-title">Skill levels</p>

      <div className="flex flex-col gap-3">
        {skills.map((s, i) => (
          <div key={s.name} className="flex items-center gap-3">
            <span style={{ fontSize: 12, color: "var(--text2)", width: 90, flexShrink: 0 }}>
              {s.name}
            </span>
            <div className="flex-1" style={{ background: "rgba(255,255,255,0.05)", borderRadius: 3, height: 4, overflow: "hidden" }}>
              <motion.div
                style={{ height: "100%", borderRadius: 3, background: s.color }}
                initial={{ width: "0%" }}
                animate={{ width: `${s.val}%` }}
                transition={{ duration: 1.4, delay: 0.5 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <span style={{ fontSize: 11, color: "var(--text3)", width: 28, textAlign: "right" }}>
              {s.val}%
            </span>
          </div>
        ))}
      </div>
    </motion.article>
  );
}
