"use client";
import { motion } from "framer-motion";

const players = [
  { rank: 1, initials: "SR", name: "Sneha R.", xp: "2,410 XP", bg: "rgba(251,191,36,0.12)", color: "#fbbf24", isYou: false },
  { rank: 2, initials: "VK", name: "Vikram K.", xp: "2,190 XP", bg: "rgba(6,214,160,0.1)", color: "var(--teal)", isYou: false },
  { rank: 3, initials: "AK", name: "You", xp: "1,840 XP", bg: "rgba(124,106,255,0.15)", color: "var(--accent2)", isYou: true },
  { rank: 4, initials: "PM", name: "Priya M.", xp: "1,720 XP", bg: "rgba(244,113,181,0.1)", color: "var(--pink)", isYou: false },
  { rank: 5, initials: "RD", name: "Rohan D.", xp: "1,580 XP", bg: "rgba(255,255,255,0.05)", color: "var(--text2)", isYou: false },
];

export default function LeaderboardTile() {
  return (
    <motion.article
      className="tile col-span-12 md:col-span-4 lg:col-span-3"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.015, y: -3, transition: { type: "spring", stiffness: 300, damping: 20 } }}
    >
      <p className="section-label">Weekly ranking</p>
      <p className="section-title">Leaderboard</p>

      <div>
        {players.map((p, i) => (
          <div
            key={p.rank}
            className="flex items-center gap-2 py-2 rounded-xl px-2"
            style={{
              background: p.isYou ? "var(--bg3)" : "transparent",
              borderBottom: !p.isYou && i < players.length - 1 ? "1px solid var(--border)" : "none",
              marginLeft: p.isYou ? -8 : 0,
              marginRight: p.isYou ? -8 : 0,
            }}
          >
            <span
              style={{
                fontSize: 12, fontWeight: 700, width: 18, color: p.rank <= 2 ? "#fbbf24" : "var(--text3)",
              }}
            >
              {p.rank}
            </span>
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0"
              style={{ background: p.bg, color: p.color }}
            >
              {p.initials}
            </div>
            <span style={{ flex: 1, fontSize: 13, color: p.isYou ? "var(--text)" : "var(--text2)", fontWeight: p.isYou ? 600 : 400 }}>
              {p.name}
            </span>
            <span style={{ fontSize: 12, color: "var(--accent2)", fontWeight: 600 }}>{p.xp}</span>
          </div>
        ))}
      </div>
    </motion.article>
  );
}
