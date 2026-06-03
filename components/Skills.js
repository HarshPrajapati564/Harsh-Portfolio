"use client";

import { motion } from "framer-motion";
import {
  FiCode,
  FiSmartphone,
  FiLayers,
  FiZap,
  FiDatabase,
  FiGlobe,
} from "react-icons/fi";
import { useInView } from "../hooks/useInView";
import SectionBadge, { SectionHeader } from "./ui/SectionBadge";

const MARQUEE_SKILLS = [
  "React.js",
  "Next.js",
  "JavaScript",
  "Tailwind CSS",
  "React Native",
  "Node.js",
  "MongoDB",
  "Framer Motion",
  "Git",
  "REST APIs",
  "TypeScript",
  "Figma",
  "SEO",
  "Webpack",
  "Responsive UI",
];

const CATEGORIES = [
  {
    id: "frontend",
    label: "Frontend",
    icon: FiCode,
    accent: "from-purple-500/30 to-violet-600/10",
    border: "hover:border-purple-500/35",
    iconBg: "from-purple-500 to-violet-600",
    glow: "group-hover:shadow-purple-500/20",
    blurb: "Fast, accessible, animated interfaces.",
    skills: ["React.js", "Next.js", "JavaScript", "HTML5", "CSS3", "Framer Motion"],
  },
  {
    id: "mobile",
    label: "Mobile",
    icon: FiSmartphone,
    accent: "from-blue-500/30 to-cyan-500/10",
    border: "hover:border-blue-500/35",
    iconBg: "from-blue-500 to-cyan-500",
    glow: "group-hover:shadow-blue-500/20",
    blurb: "Cross-platform apps with native feel.",
    skills: ["React Native", "Mobile UI/UX", "State Management", "Expo"],
  },
  {
    id: "styling",
    label: "Design Systems",
    icon: FiLayers,
    accent: "from-cyan-500/30 to-teal-500/10",
    border: "hover:border-cyan-500/35",
    iconBg: "from-cyan-500 to-teal-500",
    glow: "group-hover:shadow-cyan-500/20",
    blurb: "Responsive, motion-rich visual craft.",
    skills: ["Tailwind CSS", "Responsive Design", "CSS Animations", "Bootstrap"],
  },
  {
    id: "backend",
    label: "Backend",
    icon: FiDatabase,
    accent: "from-pink-500/30 to-rose-500/10",
    border: "hover:border-pink-500/35",
    iconBg: "from-pink-500 to-rose-500",
    glow: "group-hover:shadow-pink-500/20",
    blurb: "APIs, auth, and scalable data layers.",
    skills: ["Node.js", "REST APIs", "MongoDB", "Authentication"],
  },
  {
    id: "tools",
    label: "Tooling",
    icon: FiZap,
    accent: "from-emerald-500/30 to-green-500/10",
    border: "hover:border-emerald-500/35",
    iconBg: "from-emerald-500 to-green-500",
    glow: "group-hover:shadow-emerald-500/20",
    blurb: "Modern workflows from dev to deploy.",
    skills: ["Git & GitHub", "Webpack", "Performance", "CI/CD", "SEO"],
  },
  {
    id: "practices",
    label: "Practices",
    icon: FiGlobe,
    accent: "from-indigo-500/30 to-purple-500/10",
    border: "hover:border-indigo-500/35",
    iconBg: "from-indigo-500 to-purple-500",
    glow: "group-hover:shadow-indigo-500/20",
    blurb: "Quality, collaboration, inclusive UX.",
    skills: ["Agile", "Code Review", "A11Y", "PWA", "Design Systems"],
  },
];

const CARD_MIN_H = "min-h-[300px] sm:min-h-[320px]";

function SkillMarquee({ reverse = false }) {
  const items = [...MARQUEE_SKILLS, ...MARQUEE_SKILLS];

  return (
    <div className="relative overflow-hidden py-3">
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />
      <motion.div
        className="flex gap-3 sm:gap-4 w-max"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{
          x: { repeat: Infinity, repeatType: "loop", duration: reverse ? 35 : 28, ease: "linear" },
        }}
      >
        {items.map((skill, i) => (
          <span
            key={`${skill}-${i}`}
            className="flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium text-white/70 border border-white/10 bg-white/[0.03] whitespace-nowrap"
          >
            {skill}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function CategoryCard({ category, index, isInView }) {
  const Icon = category.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className={`group relative h-full ${CARD_MIN_H}`}
    >
      <div
        className={`absolute -inset-px rounded-2xl bg-gradient-to-br ${category.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm`}
      />
      <div
        className={`relative h-full ${CARD_MIN_H} glass-card rounded-2xl p-6 border border-white/10 ${category.border} transition-all duration-300 flex flex-col items-center text-center shadow-lg ${category.glow} group-hover:-translate-y-1`}
      >
        {/* Icon */}
        <div
          className={`mb-4 p-3.5 rounded-2xl bg-gradient-to-br ${category.iconBg} shadow-lg ring-1 ring-white/10`}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>

        {/* Title & blurb — fixed block height */}
        <div className="mb-5 min-h-[72px] flex flex-col justify-center">
          <h3 className="text-lg font-bold text-white mb-1.5">{category.label}</h3>
          <p className="text-sm text-white/50 leading-relaxed line-clamp-2 px-1">
            {category.blurb}
          </p>
        </div>

        {/* Skills — equal area on every card */}
        <div className="mt-auto w-full min-h-[120px] flex flex-wrap justify-center content-start gap-2">
          {category.skills.map((skill, i) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.15 + index * 0.05 + i * 0.025 }}
              className="px-3 py-1.5 text-xs rounded-lg bg-white/[0.06] border border-white/10 text-white/70 group-hover:text-white/90 group-hover:border-white/20 transition-colors"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Skills() {
  const { ref, isInView } = useInView();

  return (
    <section id="skills" ref={ref} className="section-pad relative px-4 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(600px,90vw)] h-[400px] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          isInView={isInView}
          badge={<SectionBadge icon={FiCode} label="Tech Stack" color="purple" />}
          title="Technical"
          highlight="Skills"
          description="Tools and disciplines I use daily to build and ship real products"
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.15 }}
          className="mb-8 sm:mb-10 rounded-2xl border border-white/5 bg-white/[0.02] overflow-hidden"
        >
          <SkillMarquee />
          <div className="h-px bg-white/5" />
          <SkillMarquee reverse />
        </motion.div>

        {/* Uniform 3-column grid — equal card sizes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
          {CATEGORIES.map((cat, i) => (
            <CategoryCard key={cat.id} category={cat} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
