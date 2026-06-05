"use client";
import { motion } from "framer-motion";
import { Course } from "@/types";
import * as Icons from "lucide-react";
import { LucideProps } from "lucide-react";

const cardColors: Record<number, { bg: string; glow: string; bar: string; tag: string; tagText: string }> = {
  0: { bg: "#7c6aff20", glow: "#7c6aff15", bar: "linear-gradient(90deg,#7c6aff,#a78bfa)", tag: "rgba(124,106,255,0.12)", tagText: "#c4b5fd" },
  1: { bg: "#06d6a020", glow: "#06d6a015", bar: "linear-gradient(90deg,#06d6a0,#5eead4)", tag: "rgba(6,214,160,0.12)", tagText: "#6ee7b7" },
  2: { bg: "#f471b520", glow: "#f471b515", bar: "linear-gradient(90deg,#f471b5,#e879f9)", tag: "rgba(244,113,181,0.12)", tagText: "#f9a8d4" },
  3: { bg: "#fbbf2420", glow: "#fbbf2415", bar: "linear-gradient(90deg,#fbbf24,#fde68a)", tag: "rgba(251,191,36,0.12)", tagText: "#fde68a" },
};

interface Props {
  course: Course;
  index: number;
}

export default function CourseCard({ course, index }: Props) {
  const colors = cardColors[index % 4];

  const IconComponent = (Icons[course.icon_name as keyof typeof Icons] ||
    Icons.BookOpen) as React.ComponentType<LucideProps>;

  return (
    <motion.article
      className="tile col-span-6 md:col-span-4 lg:col-span-3 relative overflow-hidden"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.12 + index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.015, y: -3, transition: { type: "spring", stiffness: 300, damping: 20 } }}
    >
      
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 85% 15%, ${colors.glow}, transparent 60%)`,
        }}
      />

      <div className="relative z-10">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
          style={{ background: colors.bg }}
        >
          <IconComponent size={20} style={{ color: colors.tagText }} />
        </div>

        <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 4, lineHeight: 1.3, color: "var(--text)" }}>
          {course.title}
        </h3>

        <p style={{ fontSize: 12, color: "var(--text2)", marginBottom: 14 }}>
          In progress
        </p>

        <div>
          <div className="flex justify-between mb-1.5">
            <span style={{ fontSize: 11, color: "var(--text3)" }}>Progress</span>
            <span style={{ fontSize: 11, color: "var(--text2)", fontWeight: 500 }}>
              {course.progress}%
            </span>
          </div>
          <div className="progress-bg">
            <motion.div
              style={{ height: "100%", borderRadius: 3, background: colors.bar }}
              initial={{ width: "0%" }}
              animate={{ width: `${course.progress}%` }}
              transition={{ duration: 1.2, delay: 0.3 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>

        <div className="mt-3">
          <span
            className="tag"
            style={{ background: colors.tag, color: colors.tagText }}
          >
            {course.icon_name}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
