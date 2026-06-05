"use client";
import { motion } from "framer-motion";

function SkeletonCard({ delay }: { delay: number }) {
  return (
    <motion.div
      className="col-span-6 md:col-span-4 lg:col-span-3 rounded-2xl p-5"
      style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}
      animate={{ opacity: [0.4, 0.7, 0.4] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <div className="w-10 h-10 rounded-xl mb-3" style={{ background: "var(--bg4)" }} />
      <div className="h-4 rounded-md mb-2 w-3/4" style={{ background: "var(--bg4)" }} />
      <div className="h-3 rounded-md mb-4 w-1/2" style={{ background: "var(--bg3)" }} />
      <div className="h-1.5 rounded-full" style={{ background: "var(--bg4)" }} />
    </motion.div>
  );
}

export default function CourseSkeleton() {
  return (
    <>
      <SkeletonCard delay={0} />
      <SkeletonCard delay={0.1} />
      <SkeletonCard delay={0.2} />
      <SkeletonCard delay={0.3} />
    </>
  );
}
