"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FiExternalLink,
  FiGithub,
  FiCode,
  FiZap,
  FiUsers,
  FiTrendingUp,
  FiArrowRight,
} from "react-icons/fi";

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredProject, setHoveredProject] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const projects = [
    {
      title: "SaaS Landing Page with Advanced Animations",
      category: "Web Development",
      description:
        "A modern, conversion-optimized landing page for a SaaS product with smooth scroll animations, interactive elements, and A/B tested CTAs.",
      problem:
        "Client needed a high-converting landing page that could stand out in a competitive market and reduce bounce rates.",
      solution:
        "Built a pixel-perfect, animated landing page using Next.js with Framer Motion, implementing scroll-triggered animations, micro-interactions, and optimized performance.",
      techStack: [
        "Next.js",
        "React.js",
        "Framer Motion",
        "Tailwind CSS",
        "GSAP",
      ],
      outcome: [
        "40% increase in conversion rate",
        "60% reduction in bounce rate",
        "95+ Lighthouse performance score",
        "Fully responsive across all devices",
      ],
      gradient: "from-blue-600 to-cyan-600",
      icon: FiCode,
      featured: true,
    },
    {
      title: "EdTech Learning Dashboard",
      category: "Web Application",
      description:
        "A comprehensive learning management dashboard for an EdTech startup with real-time progress tracking, analytics, and interactive course modules.",
      problem:
        "Educational platform needed an intuitive dashboard to help students track progress, access courses, and view analytics in one place.",
      solution:
        "Developed a full-featured dashboard with React.js, implementing real-time data updates, interactive charts, and a clean, user-friendly interface.",
      techStack: [
        "React.js",
        "Chart.js",
        "Tailwind CSS",
        "REST APIs",
        "Context API",
      ],
      outcome: [
        "50% improvement in user engagement",
        "Streamlined course access and navigation",
        "Real-time progress tracking",
        "Mobile-responsive design",
      ],
      gradient: "from-purple-600 to-pink-600",
      icon: FiUsers,
      featured: true,
    },
    {
      title: "E-Commerce Mobile App (React Native)",
      category: "Mobile Development",
      description:
        "A cross-platform mobile e-commerce application with smooth animations, offline support, and seamless payment integration.",
      problem:
        "Startup required a native-feeling mobile app that works on both iOS and Android with fast performance and offline capabilities.",
      solution:
        "Built a React Native application with optimized navigation, state management, and offline-first architecture using AsyncStorage and Redux.",
      techStack: [
        "React Native",
        "Redux",
        "React Navigation",
        "Stripe API",
        "Firebase",
      ],
      outcome: [
        "Single codebase for iOS and Android",
        "4.8/5 app store rating",
        "Fast load times and smooth animations",
        "Offline shopping cart functionality",
      ],
      gradient: "from-pink-600 to-rose-600",
      icon: FiZap,
      featured: true,
    },
    {
      title: "Startup Website with Performance Optimization",
      category: "Web Development",
      description:
        "A blazing-fast, SEO-optimized website for a tech startup with server-side rendering, image optimization, and advanced caching strategies.",
      problem:
        "Startup website had slow load times (5+ seconds) and poor SEO, affecting user experience and search rankings.",
      solution:
        "Rebuilt the website using Next.js with SSR, implemented image optimization, code splitting, and CDN integration for maximum performance.",
      techStack: ["Next.js", "SSR/SSG", "Image Optimization", "Vercel", "SEO"],
      outcome: [
        "85% reduction in load time (5s → 0.7s)",
        "98 Lighthouse performance score",
        "40% improvement in SEO rankings",
        "Zero layout shift (CLS score: 0)",
      ],
      gradient: "from-indigo-600 to-purple-600",
      icon: FiTrendingUp,
      featured: false,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 py-24 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-20">
            <motion.span
              className="inline-block px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-semibold mb-6"
              whileHover={{ scale: 1.05 }}
            >
              Portfolio
            </motion.span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 text-gray-900 dark:text-white">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Real-world solutions built with modern technologies and best
              practices
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="modern-card group relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-xl hover:shadow-2xl"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                onMouseEnter={() => setHoveredProject(index)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                {/* Project Header with Gradient */}
                <div
                  className={`relative h-48 bg-gradient-to-br ${project.gradient} overflow-hidden`}
                >
                  {/* Animated Background Pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-30" />
                  </div>

                  {/* Icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      className="p-6 bg-white/20 backdrop-blur-md rounded-2xl"
                      animate={
                        hoveredProject === index
                          ? { rotate: 360, scale: 1.1 }
                          : { rotate: 0, scale: 1 }
                      }
                      transition={{ duration: 0.5 }}
                    >
                      <project.icon className="w-16 h-16 text-white" />
                    </motion.div>
                  </div>

                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 right-4 px-4 py-2 bg-yellow-400 text-gray-900 rounded-full text-xs font-bold shadow-lg flex items-center gap-2">
                      <FiZap className="w-3 h-3" />
                      Featured
                    </div>
                  )}

                  {/* Category Badge */}
                  <div className="absolute bottom-4 left-4 px-4 py-2 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md rounded-lg text-sm font-semibold text-gray-900 dark:text-white">
                    {project.category}
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Problem & Solution */}
                  <div className="mb-6 space-y-4">
                    <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                      <h4 className="text-sm font-semibold text-red-700 dark:text-red-400 mb-2 flex items-center gap-2">
                        <FiZap className="w-4 h-4" />
                        Challenge
                      </h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        {project.problem}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                      <h4 className="text-sm font-semibold text-green-700 dark:text-green-400 mb-2 flex items-center gap-2">
                        <FiCode className="w-4 h-4" />
                        Solution
                      </h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, techIndex) => (
                        <motion.span
                          key={techIndex}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                          transition={{
                            delay: 0.5 + index * 0.1 + techIndex * 0.05,
                            type: "spring",
                            stiffness: 400,
                            damping: 17,
                          }}
                          className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-xs font-medium border border-gray-200 dark:border-gray-700"
                          whileHover={{ scale: 1.05 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Outcomes */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                      <FiTrendingUp className="w-4 h-4 text-primary-500" />
                      Key Results
                    </h4>
                    <ul className="space-y-2">
                      {project.outcome.map((outcome, outcomeIndex) => (
                        <motion.li
                          key={outcomeIndex}
                          initial={{ opacity: 0, x: -10 }}
                          animate={isVisible ? { opacity: 1, x: 0 } : {}}
                          transition={{
                            delay: 0.6 + index * 0.1 + outcomeIndex * 0.05,
                          }}
                          className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2"
                        >
                          <span className="text-primary-500 mt-1">▸</span>
                          <span>{outcome}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
