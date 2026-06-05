"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Trophy,
  Calendar,
  MessageSquare,
  Bookmark,
  Zap,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "#" },
  { label: "My Courses", icon: BookOpen, href: "#" },
  { label: "Progress", icon: BarChart2, href: "#" },
  { label: "Leaderboard", icon: Trophy, href: "#" },
  { label: "Schedule", icon: Calendar, href: "#" },
  { label: "Community", icon: MessageSquare, href: "#" },
  { label: "Bookmarks", icon: Bookmark, href: "#" },
];

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");

  return (
    <>
      <nav
        className="hidden lg:flex fixed left-0 top-0 h-full w-[220px] flex-col gap-1 py-6 px-3 z-50 overflow-y-auto"
        style={{
          background: "var(--bg2)",
          borderRight: "1px solid var(--border)",
        }}
      >
        <div className="flex items-center gap-3 px-3 pb-5 mb-2" style={{ borderBottom: "1px solid var(--border)" }}>
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #7c6aff, #f471b5)" }}
          >
            <Zap size={16} color="#fff" />
          </div>
          <span style={{ fontSize: 14, fontWeight: 700, color: "var(--text)" }}>
            EduFlow
          </span>
        </div>

        <p style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text3)", padding: "0 12px 4px" }}>
          Main
        </p>

        <div className="relative flex flex-col gap-1">
          {navItems.slice(0, 4).map((item) => {
            const Icon = item.icon;
            const isActive = active === item.label;
            return (
              <button
                key={item.label}
                onClick={() => setActive(item.label)}
                className="relative flex items-center gap-3 w-full text-left px-3 py-2 rounded-xl transition-colors"
                style={{
                  color: isActive ? "var(--accent3)" : "var(--text2)",
                  fontSize: 13,
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-highlight"
                    className="absolute inset-0 rounded-xl"
                    style={{ background: "rgba(124,106,255,0.1)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                {isActive && (
                  <div
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r"
                    style={{ background: "var(--accent)" }}
                  />
                )}
                <Icon size={16} className="relative z-10 flex-shrink-0" />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <p style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text3)", padding: "12px 12px 4px", marginTop: 4 }}>
          Learning
        </p>

        <div className="relative flex flex-col gap-1">
          {navItems.slice(4).map((item) => {
            const Icon = item.icon;
            const isActive = active === item.label;
            return (
              <button
                key={item.label}
                onClick={() => setActive(item.label)}
                className="relative flex items-center gap-3 w-full text-left px-3 py-2 rounded-xl transition-colors"
                style={{
                  color: isActive ? "var(--accent3)" : "var(--text2)",
                  fontSize: 13,
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-highlight"
                    className="absolute inset-0 rounded-xl"
                    style={{ background: "rgba(124,106,255,0.1)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                {isActive && (
                  <div
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r"
                    style={{ background: "var(--accent)" }}
                  />
                )}
                <Icon size={16} className="relative z-10 flex-shrink-0" />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-auto pt-4" style={{ borderTop: "1px solid var(--border)" }}>
          <div className="flex items-center gap-3 px-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #7c6aff, #f471b5)", color: "#fff" }}
            >
              AT
            </div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>Ayush Tripathi</p>
              <p style={{ fontSize: 11, color: "var(--text3)" }}>Pro Plan</p>
            </div>
          </div>
        </div>
      </nav>

      <nav
        className="hidden md:flex lg:hidden fixed left-0 top-0 h-full w-[60px] flex-col items-center gap-2 py-4 z-50"
        style={{ background: "var(--bg2)", borderRight: "1px solid var(--border)" }}
      >
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center mb-4"
          style={{ background: "linear-gradient(135deg, #7c6aff, #f471b5)" }}
        >
          <Zap size={16} color="#fff" />
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.label;
          return (
            <button
              key={item.label}
              onClick={() => setActive(item.label)}
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
              style={{
                background: isActive ? "rgba(124,106,255,0.15)" : "transparent",
                color: isActive ? "var(--accent3)" : "var(--text3)",
              }}
              title={item.label}
            >
              <Icon size={18} />
            </button>
          );
        })}
      </nav>

      <nav
        className="flex md:hidden fixed bottom-0 left-0 right-0 z-50 px-2 py-2 justify-around"
        style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)" }}
      >
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = active === item.label;
          return (
            <button
              key={item.label}
              onClick={() => setActive(item.label)}
              className="flex flex-col items-center gap-1 px-3 py-1 rounded-xl"
              style={{ color: isActive ? "var(--accent2)" : "var(--text3)" }}
            >
              <Icon size={20} />
              <span style={{ fontSize: 9 }}>{item.label.split(" ")[0]}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
