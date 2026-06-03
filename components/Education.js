"use client";

import { motion } from "framer-motion";
import { FiBook, FiAward, FiCode } from "react-icons/fi";
import { useInView } from "../hooks/useInView";
import SectionBadge, { SectionHeader } from "./ui/SectionBadge";

const education = [
  {
    degree: "B.Sc. Mathematics",
    institution: "Hemchandracharya North Gujarat University (HNGU)",
    year: "2021",
    description: "Strong analytical and problem-solving foundation",
  },
  {
    degree: "Diploma in Computer Applications & Web Design",
    institution: "NICE (National Institution of Career Education)",
    year: "2021–2022",
    description: "Web development, design principles, and modern technologies",
  },
];

const certifications = [
  { title: "Full Stack Development", skills: "React, Next.js, Node.js", icon: FiCode },
  { title: "Mobile Development", skills: "React Native", icon: FiAward },
  { title: "Web Design", skills: "Tailwind, Responsive UI", icon: FiBook },
];

export default function Education() {
  const { ref, isInView } = useInView();

  return (
    <section id="education" ref={ref} className="section-pad relative px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          isInView={isInView}
          badge={<SectionBadge icon={FiBook} label="Education" color="cyan" />}
          title="Learning"
          highlight="Path"
          description="Academic background and continuous upskilling"
        />

        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 mb-8">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-5 sm:p-6 border border-white/10"
            >
              <span className="text-xs text-purple-400 font-medium">{edu.year}</span>
              <h3 className="text-lg sm:text-xl font-bold text-white mt-1 mb-1">
                {edu.degree}
              </h3>
              <p className="text-sm text-purple-300/90 mb-2">{edu.institution}</p>
              <p className="text-sm text-white/55">{edu.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-3 sm:gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="glass-card rounded-2xl p-4 sm:p-5 border border-white/10 text-center"
            >
              <cert.icon className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
              <h4 className="font-semibold text-white text-sm sm:text-base mb-1">
                {cert.title}
              </h4>
              <p className="text-xs text-white/50">{cert.skills}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
