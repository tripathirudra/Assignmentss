"use client";
import { motion } from "framer-motion";

const stats = [
  { value: "14.2h", label: "Study time", change: "↑ 12% vs last week", up: true },
  { value: "9", label: "Lessons done", change: "↑ 3 more than avg", up: true },
  { value: "3", label: "Quizzes passed", change: "Avg score 88%", up: null },
  { value: "2", label: "Certs earned", change: "↑ New record!", up: true },
];

const colors = ["var(--accent2)", "var(--teal)", "var(--amber)", "var(--pink)"];

export default function StatsTile() {
  return (
    <motion.article
      className="tile col-span-12 md:col-span-5"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.015, y: -3, transition: { type: "spring", stiffness: 300, damping: 20 } }}
    >
      <p className="section-label">This week</p>
      <p className="section-title">Quick Stats</p>
      <div className="grid grid-cols-2 gap-3">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="rounded-xl p-3"
            style={{ background: "var(--bg3)", border: "1px solid var(--border)" }}
          >
            <p style={{ fontSize: 26, fontWeight: 700, color: colors[i], lineHeight: 1 }}>
              {s.value}
            </p>
            <p style={{ fontSize: 12, color: "var(--text2)", marginTop: 4 }}>{s.label}</p>
            <p style={{ fontSize: 11, marginTop: 5, color: s.up === true ? "var(--teal)" : s.up === false ? "#ff6b6b" : "var(--text3)" }}>
              {s.change}
            </p>
          </div>
        ))}
      </div>
    </motion.article>
  );
}
