"use client";

import { motion } from "framer-motion";
import { FiCode, FiUsers, FiTrendingUp, FiTarget } from "react-icons/fi";
import { useInView } from "../hooks/useInView";
import SectionBadge, { SectionHeader } from "./ui/SectionBadge";

const stats = [
  { icon: FiCode, number: "4+", label: "Years Experience", color: "text-purple-400" },
  { icon: FiUsers, number: "10+", label: "Projects Delivered", color: "text-blue-400" },
  { icon: FiTrendingUp, number: "40%", label: "Engagement Boost", color: "text-cyan-400" },
  { icon: FiTarget, number: "275K+", label: "Users (Edutor)", color: "text-pink-400" },
];

export default function About() {
  const { ref, isInView } = useInView();

  return (
    <section id="about" ref={ref} className="section-pad relative px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          isInView={isInView}
          badge={<SectionBadge icon={FiCode} label="About Me" color="purple" />}
          title="Who I"
          highlight="Am"
          description="Full stack developer passionate about clean code and great UX"
        />

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10"
          >
            <p className="text-white/70 leading-relaxed mb-4 text-sm sm:text-base">
              I&apos;m <strong className="text-white">Harsh Prajapati</strong>, a full stack
              developer currently at{" "}
              <strong className="text-purple-300">Geminex Technologies</strong>, building
              products like PrintLab X. Previously I spent 3+ years at{" "}
              <strong className="text-purple-300">Edutor App</strong>, helping scale an EdTech
              platform for hundreds of thousands of teachers and students.
            </p>
            <p className="text-white/70 leading-relaxed text-sm sm:text-base">
              I specialize in React, Next.js, and React Native — turning ideas into fast,
              accessible, production-ready experiences. I care about performance, responsive
              design, and maintainable architecture.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-2 gap-3 sm:gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="glass-card rounded-2xl p-4 sm:p-5 border border-white/10 text-center"
              >
                <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                  {stat.number}
                </div>
                <div className="text-xs sm:text-sm text-white/50">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
