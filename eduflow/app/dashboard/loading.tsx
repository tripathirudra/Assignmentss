"use client";
import { motion } from "framer-motion";

function SkeletonBox({ className }: { className?: string }) {
  return (
    <motion.div
      className={`rounded-2xl ${className}`}
      style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}
      animate={{ opacity: [0.4, 0.7, 0.4] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export default function Loading() {
  return (
    <div className="flex min-h-screen" style={{ background: "var(--bg)" }}>
      <div
        className="hidden lg:block fixed left-0 top-0 h-full w-[220px]"
        style={{ background: "var(--bg2)", borderRight: "1px solid var(--border)" }}
      />
      <main className="flex-1 p-7 lg:ml-[220px]">
        <div
          className="grid gap-4"
          style={{ gridTemplateColumns: "repeat(12, minmax(0, 1fr))" }}
        >
          <SkeletonBox className="col-span-7 h-44" />
          <SkeletonBox className="col-span-5 h-44" />
          <SkeletonBox className="col-span-3 h-48" />
          <SkeletonBox className="col-span-3 h-48" />
          <SkeletonBox className="col-span-3 h-48" />
          <SkeletonBox className="col-span-3 h-48" />
          <SkeletonBox className="col-span-8 h-44" />
          <SkeletonBox className="col-span-4 h-44" />
        </div>
      </main>
    </div>
  );
}
