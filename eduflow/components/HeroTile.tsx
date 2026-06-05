"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function HeroTile() {
  const [today, setToday] = useState("Today");

  useEffect(() => {
    setToday(
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      })
    );
  }, []);

  return (
    <motion.article
      className="tile col-span-12 md:col-span-7 relative overflow-hidden min-h-[180px]"
      style={{
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
      }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.015, y: -3, transition: { type: "spring", stiffness: 300, damping: 20 } }}
    >
      <div
        className="absolute pointer-events-none"
        style={{
          top: -50, right: -50, width: 220, height: 220,
          background: "radial-gradient(circle, rgba(124,106,255,0.2) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: -60, left: 40, width: 180, height: 180,
          background: "radial-gradient(circle, rgba(244,113,181,0.15) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />

      <div className="relative z-10">
        <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent2)", marginBottom: 6 }}>
          {today}
        </p>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: "#fff", marginBottom: 6, lineHeight: 1.2 }}>
          Welcome back, Ayush 👋
        </h1>
        <p style={{ fontSize: 14, color: "var(--text2)", marginBottom: 20 }}>
          3 lessons left to complete this week. Keep it up!
        </p>

        <div className="flex flex-wrap gap-2">
          <Badge icon="🔥" value="42" label="day streak" color="rgba(255,255,255,0.08)" textColor="var(--amber)" />
          <Badge icon="⭐" value="1,840 XP" color="rgba(6,214,160,0.1)" textColor="var(--teal)" />
          <Badge icon="🎯" value="Top 5%" color="rgba(244,113,181,0.1)" textColor="var(--pink)" />
        </div>
      </div>
    </motion.article>
  );
}

function Badge({ icon, value, label, color, textColor }: {
  icon: string; value: string; label?: string; color: string; textColor: string;
}) {
  return (
    <div
      className="flex items-center gap-2 px-3 py-1.5 rounded-full"
      style={{ background: color, border: "1px solid rgba(255,255,255,0.1)", fontSize: 13, fontWeight: 600 }}
    >
      <span>{icon}</span>
      <span style={{ color: textColor }}>{value}</span>
      {label && <span style={{ color: "var(--text2)", fontWeight: 400, fontSize: 12 }}>{label}</span>}
    </div>
  );
}
