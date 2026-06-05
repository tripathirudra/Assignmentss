"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function generateActivity() {
  const levels = ["", "l1", "l2", "l3", "l4"];
  return Array.from({ length: 26 * 7 }, (_, i) => {
    const r = Math.random();
    if (r < 0.35) return "";
    if (r < 0.55) return "l1";
    if (r < 0.72) return "l2";
    if (r < 0.88) return "l3";
    return "l4";
  });
}

const cellColors: Record<string, string> = {
  "": "rgba(255,255,255,0.05)",
  l1: "rgba(124,106,255,0.2)",
  l2: "rgba(124,106,255,0.4)",
  l3: "rgba(124,106,255,0.7)",
  l4: "#a78bfa",
};

const months = ["Jun", "May", "Apr", "Mar", "Feb", "Jan"];

export default function ActivityTile() {
  const [activity, setActivity] = useState<string[]>(() => Array.from({ length: 26 * 7 }, () => ""));

  useEffect(() => {
    setActivity(generateActivity());
  }, []);

  return (
    <motion.article
      className="tile col-span-12 md:col-span-8"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.015, y: -3, transition: { type: "spring", stiffness: 300, damping: 20 } }}
    >
      <p className="section-label">Activity</p>
      <p className="section-title">Learning contributions</p>

      <div style={{ overflowX: "auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(26, minmax(0, 1fr))",
            gap: 3,
            minWidth: 300,
          }}
        >
          {activity.slice(0, 26 * 7).map((level, i) => (
            <div
              key={i}
              style={{
                aspectRatio: "1",
                borderRadius: 3,
                background: cellColors[level] || cellColors[""],
              }}
            />
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, minWidth: 300 }}>
          {months.slice().reverse().map((m) => (
            <span key={m} style={{ fontSize: 10, color: "var(--text3)" }}>{m}</span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 mt-3">
        <span style={{ fontSize: 11, color: "var(--text3)" }}>Less</span>
        {["", "l1", "l2", "l3", "l4"].map((l) => (
          <div
            key={l}
            style={{ width: 10, height: 10, borderRadius: 2, background: cellColors[l] || cellColors[""] }}
          />
        ))}
        <span style={{ fontSize: 11, color: "var(--text3)" }}>More</span>
      </div>
    </motion.article>
  );
}
