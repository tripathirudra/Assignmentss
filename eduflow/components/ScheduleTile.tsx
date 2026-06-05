"use client";
import { motion } from "framer-motion";

const sessions = [
  { time: "9:00 AM", name: "React Hooks Deep Dive", meta: "Live session · 45 min", dot: "var(--accent)", tag: "Live", tagColor: "rgba(124,106,255,0.12)", tagText: "#c4b5fd" },
  { time: "11:30 AM", name: "System Design Quiz", meta: "Self-paced · 20 min", dot: "var(--teal)", tag: "Quiz", tagColor: "rgba(6,214,160,0.12)", tagText: "#6ee7b7" },
  { time: "3:00 PM", name: "ML Workshop — Regression", meta: "Group session · 90 min", dot: "var(--pink)", tag: "Group", tagColor: "rgba(244,113,181,0.12)", tagText: "#f9a8d4" },
  { time: "6:00 PM", name: "Review & Flashcards", meta: "Daily ritual · 15 min", dot: "var(--amber)", tag: "Review", tagColor: "rgba(251,191,36,0.12)", tagText: "#fde68a" },
];

export default function ScheduleTile() {
  return (
    <motion.article
      className="tile col-span-12 md:col-span-5"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.015, y: -3, transition: { type: "spring", stiffness: 300, damping: 20 } }}
    >
      <p className="section-label">Today</p>
      <p className="section-title">Schedule</p>

      <div>
        {sessions.map((s, i) => (
          <div
            key={s.time}
            className="flex items-center gap-3 py-2.5"
            style={{ borderBottom: i < sessions.length - 1 ? "1px solid var(--border)" : "none" }}
          >
            <span style={{ fontSize: 11, color: "var(--text3)", minWidth: 52 }}>{s.time}</span>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: s.dot, flexShrink: 0 }} />
            <div className="flex-1">
              <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>{s.name}</p>
              <p style={{ fontSize: 11, color: "var(--text2)" }}>{s.meta}</p>
            </div>
            <span
              className="tag"
              style={{ background: s.tagColor, color: s.tagText, fontSize: 10, padding: "2px 7px" }}
            >
              {s.tag}
            </span>
          </div>
        ))}
      </div>
    </motion.article>
  );
}
