"use client";

import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from "react-icons/fi";
import AnimatedGrid from "./ui/AnimatedGrid";
import { GlowingButton, SecondaryButton } from "./ui/GlowingButton";

const headlineVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.25, 0.4, 0.25, 1] },
  }),
};

export default function Hero() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      <AnimatedGrid />

      <div className="relative z-10 max-w-5xl mx-auto text-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm mb-6 sm:mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500" />
          </span>
          <span className="text-xs sm:text-sm font-medium text-purple-300">
            Available for opportunities
          </span>
        </motion.div>

        <motion.h1
          custom={0}
          variants={headlineVariants}
          initial="hidden"
          animate="visible"
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-3 sm:mb-4 text-balance"
        >
          Hi, I&apos;m Harsh Prajapati
        </motion.h1>

        <motion.h2
          custom={1}
          variants={headlineVariants}
          initial="hidden"
          animate="visible"
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 sm:mb-6"
        >
          <span className="gradient-text">Full Stack</span>{" "}
          <span className="text-white">Developer</span>
        </motion.h2>

        <motion.p
          custom={2}
          variants={headlineVariants}
          initial="hidden"
          animate="visible"
          className="text-base sm:text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-2 text-pretty"
        >
          Building beautiful, performant web experiences with React, Next.js,
          and modern tooling. Currently at{" "}
          <span className="text-purple-300 font-medium">
            Geminex Technologies
          </span>
          .
        </motion.p>

        <motion.div
          custom={3}
          variants={headlineVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 mb-10 sm:mb-12 px-2"
        >
          <GlowingButton onClick={() => scrollTo("#contact")}>
            Get In Touch
          </GlowingButton>
          <SecondaryButton onClick={() => scrollTo("#projects")}>
            <FiArrowDown className="w-4 h-4" />
            View Projects
          </SecondaryButton>
        </motion.div>

        <motion.div
          custom={4}
          variants={headlineVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap justify-center gap-3 sm:gap-4"
        >
          {[
            {
              icon: FiGithub,
              href: "https://github.com/HarshPrajapati564",
              label: "GitHub",
            },
            {
              icon: FiLinkedin,
              href: "https://www.linkedin.com/in/harsh-prajapati-21981723b/",
              label: "LinkedIn",
            },
            {
              icon: FiMail,
              href: "mailto:prajapatiharsh564@gmail.com",
              label: "Email",
            },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="p-3 rounded-xl glass-card border border-white/10 text-white/70 hover:text-white hover:border-purple-500/40 transition-colors"
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </motion.div>

        <motion.div
          custom={5}
          variants={headlineVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap justify-center gap-2 mt-8 text-xs sm:text-sm text-white/40"
        >
          {[
            "React.js",
            "Next.js",
            "React Native",
            "Tailwind CSS",
            "Node.js",
            "MongoDB",
            "Express.js",
          ].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10"
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
