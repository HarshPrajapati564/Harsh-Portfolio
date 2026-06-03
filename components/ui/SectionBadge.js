"use client";

import { motion } from "framer-motion";

export default function SectionBadge({ icon: Icon, label, color = "purple" }) {
  const colors = {
    purple: "border-purple-500/30 bg-purple-500/10 text-purple-300",
    blue: "border-blue-500/30 bg-blue-500/10 text-blue-300",
    cyan: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
  };

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border mb-6 ${colors[color] || colors.purple}`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      <span className="text-sm">{label}</span>
    </div>
  );
}

export function SectionHeader({ badge, title, highlight, description, isInView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="text-center mb-12 sm:mb-16 px-2"
    >
      {badge}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
        {title}{" "}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {description && (
        <p className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto text-pretty">
          {description}
        </p>
      )}
    </motion.div>
  );
}
