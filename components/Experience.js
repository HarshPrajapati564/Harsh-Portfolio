"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  FiBriefcase,
  FiCalendar,
  FiExternalLink,
  FiCheck,
} from "react-icons/fi";
import { useInView } from "../hooks/useInView";
import SectionBadge, { SectionHeader } from "./ui/SectionBadge";

const experiences = [
  {
    title: "Full Stack Developer",
    company: "Geminex Technologies",
    period: "Present",
    website: "https://printlabx.com/",
    present: true,
    gradient: "from-purple-500 to-blue-500",
    highlights: [
      "Building and maintaining PrintLab X — seller hub & auto-print workflows",
      "Full-stack features with React, Next.js, and scalable API integrations",
      "Performance-focused UI with responsive layouts across devices",
    ],
  },
  {
    title: "Frontend Developer",
    company: "Edutor App (NIB Edusoft Pvt. Ltd.)",
    period: "3+ years",
    website: "https://edutorapp.com/",
    present: false,
    gradient: "from-blue-500 to-cyan-500",
    highlights: [
      "Scaled platform serving 275K+ students and 146K+ teachers",
      "React & Next.js apps — improved load times and engagement",
      "User growth design, calling workflows, and React Native mobile work",
      "Mentored juniors and led code reviews in agile sprints",
    ],
  },
];

function TimelineStep({ exp, index, isEven, isInView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -20 : 20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.15 + index * 0.12 }}
      className={`relative flex flex-col md:flex-row items-start gap-4 md:gap-8 ${
        isEven ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      <div
        className={`flex-1 w-full pl-14 md:pl-0 ${
          isEven ? "md:text-right md:pr-12" : "md:text-left md:pl-12"
        }`}
      >
        <div
          className={`glass-card rounded-2xl p-5 sm:p-6 border border-white/10 inline-block w-full max-w-xl ${
            isEven ? "md:ml-auto" : "md:mr-auto"
          }`}
        >
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {exp.present && (
              <span className="px-2 py-0.5 text-xs rounded-full bg-green-500/20 text-green-400 border border-green-500/30">
                Current
              </span>
            )}
            <span className="text-xs text-white/50 flex items-center gap-1">
              <FiCalendar className="w-3 h-3" />
              {exp.period}
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">{exp.title}</h3>
          <p className="text-purple-300 font-medium mb-3">{exp.company}</p>
          <ul className={`space-y-2 mb-4 ${isEven ? "md:text-right" : ""}`}>
            {exp.highlights.map((h) => (
              <li
                key={h}
                className={`text-sm text-white/60 flex gap-2 ${
                  isEven ? "md:flex-row-reverse md:justify-end" : ""
                }`}
              >
                <FiCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <a
            href={exp.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300 transition-colors"
          >
            Visit company site
            <FiExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-6 md:top-8">
        <div
          className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0a0a0a] border border-white/20 flex items-center justify-center bg-gradient-to-br ${exp.gradient} bg-opacity-20`}
        >
          <FiBriefcase className="w-6 h-6 text-white relative z-10" />
          <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-purple-500 text-[10px] font-bold flex items-center justify-center text-white">
            {index + 1}
          </span>
        </div>
      </div>

      <div className="hidden md:block flex-1" />
    </motion.div>
  );
}

export default function Experience() {
  const containerRef = useRef(null);
  const { ref: headerRef, isInView } = useInView();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="section-pad relative px-4 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto" ref={headerRef}>
        <SectionHeader
          isInView={isInView}
          badge={<SectionBadge icon={FiBriefcase} label="Career" color="blue" />}
          title="Work"
          highlight="Experience"
          description="Scroll through my professional journey — current role first"
        />

        <div className="relative mt-8 sm:mt-12">
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2 md:translate-x-0" />
          <motion.div
            className="absolute left-5 md:left-1/2 top-0 w-0.5 -translate-x-1/2 md:translate-x-0 bg-gradient-to-b from-purple-500 via-blue-500 to-cyan-500"
            style={{ height: lineHeight }}
          />

          <div className="space-y-12 sm:space-y-16">
            {experiences.map((exp, i) => (
              <TimelineStep
                key={exp.company}
                exp={exp}
                index={i}
                isEven={i % 2 === 0}
                isInView={isInView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
