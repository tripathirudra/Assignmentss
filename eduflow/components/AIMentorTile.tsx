"use client";
import { motion } from "framer-motion";
import { Sparkles, Send, BrainCircuit } from "lucide-react";
import { useState } from "react";

export default function AIMentorTile() {
  const [query, setSend] = useState("");

  return (
    <motion.article
      className="tile col-span-12 lg:col-span-4 flex flex-col gap-4 overflow-hidden relative"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      whileHover={{ scale: 1.01, y: -2 }}
    >
      {/* Background Decorative Element */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
            <BrainCircuit size={18} />
          </div>
          <div>
            <p className="section-label !mb-0">AI Assistant</p>
            <p className="text-sm font-bold text-[var(--text)]">Learning Mentor</p>
          </div>
        </div>
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" 
        />
      </div>

      <div className="flex-1 bg-[var(--bg3)] rounded-xl p-3 border border-[var(--border)]">
        <div className="flex gap-2 mb-3">
          <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
            <Sparkles size={12} color="#fff" />
          </div>
          <div className="bg-[var(--bg2)] p-2 rounded-2xl rounded-tl-none border border-[var(--border)]">
            <p className="text-[11px] text-[var(--text2)] leading-relaxed">
              Based on your progress in <span className="text-accent font-medium">React Patterns</span>, I recommend practicing 
              <span className="text-[var(--text)] font-semibold"> Custom Hooks</span> today. You're 75% there!
            </p>
          </div>
        </div>
        
        <div className="flex flex-col gap-1 items-end">
            <div className="bg-accent/10 p-2 rounded-2xl rounded-tr-none border border-accent/20">
                <p className="text-[11px] text-[var(--text2)]">How do I optimize performance?</p>
            </div>
        </div>
      </div>

      <form className="relative" onSubmit={(e) => { e.preventDefault(); setSend(""); }}>
        <input
          type="text"
          value={query}
          onChange={(e) => setSend(e.target.value)}
          placeholder="Ask a question..."
          className="w-full bg-[var(--bg2)] border border-[var(--border)] rounded-xl py-3 px-4 text-xs outline-none focus:ring-1 focus:ring-accent transition-all pr-10"
        />
        <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-accent">
          <Send size={16} />
        </button>
      </form>
    </motion.article>
  );
}