"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FiCode,
  FiSmartphone,
  FiLayers,
  FiZap,
  FiGlobe,
  FiDatabase,
} from "react-icons/fi";

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState(null);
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

  const skillCategories = [
    {
      icon: FiCode,
      title: "Frontend Development",
      description: "Building modern, responsive user interfaces",
      skills: [
        { name: "HTML5", level: 95, color: "from-orange-500 to-red-500" },
        { name: "CSS3", level: 95, color: "from-blue-500 to-cyan-500" },
        {
          name: "JavaScript (ES6+)",
          level: 90,
          color: "from-yellow-500 to-orange-500",
        },
        { name: "React.js", level: 90, color: "from-cyan-500 to-blue-500" },
        { name: "Next.js", level: 85, color: "from-gray-700 to-gray-900" },
        { name: "JavaScript", level: 80, color: "from-blue-600 to-blue-800" },
      ],
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: FiSmartphone,
      title: "Mobile Development",
      description: "Cross-platform mobile applications",
      skills: [
        { name: "React Native", level: 85, color: "from-cyan-500 to-blue-500" },
        {
          name: "Mobile UI/UX",
          level: 80,
          color: "from-purple-500 to-pink-500",
        },
        {
          name: "State Management",
          level: 85,
          color: "from-indigo-500 to-purple-500",
        },
      ],
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: FiLayers,
      title: "Styling & Design",
      description: "Beautiful, responsive designs",
      skills: [
        { name: "Tailwind CSS", level: 95, color: "from-cyan-500 to-teal-500" },
        { name: "Bootstrap", level: 90, color: "from-purple-500 to-pink-500" },
        {
          name: "CSS Animations",
          level: 85,
          color: "from-pink-500 to-rose-500",
        },
        {
          name: "Responsive Design",
          level: 95,
          color: "from-green-500 to-emerald-500",
        },
        {
          name: "Framer Motion",
          level: 85,
          color: "from-purple-600 to-pink-600",
        },
      ],
      gradient: "from-pink-500 to-rose-500",
    },
    {
      icon: FiZap,
      title: "Tools & Technologies",
      description: "Modern development workflow",
      skills: [
        { name: "Git & GitHub", level: 90, color: "from-gray-700 to-gray-900" },
        { name: "Webpack", level: 75, color: "from-blue-500 to-cyan-500" },
        {
          name: "Performance Optimization",
          level: 85,
          color: "from-green-500 to-emerald-500",
        },
        { name: "SEO", level: 80, color: "from-blue-600 to-indigo-600" },
        { name: "Testing", level: 75, color: "from-purple-500 to-pink-500" },
      ],
      gradient: "from-indigo-500 to-purple-500",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
      id="skills"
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
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              My Expertise
            </motion.span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 text-gray-900 dark:text-white">
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              A comprehensive toolkit for building modern web and mobile
              applications
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                variants={itemVariants}
                className="modern-card group relative bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 shadow-xl hover:shadow-2xl"
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                onMouseEnter={() => setHoveredSkill(categoryIndex)}
                onMouseLeave={() => setHoveredSkill(null)}
              >
                {/* Gradient Overlay on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}
                />

                <div className="relative z-10">
                  {/* Category Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-4 rounded-xl bg-gradient-to-r ${category.gradient} shadow-lg`}
                      >
                        <category.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                          {category.title}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {category.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-5">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 dark:text-gray-300 font-semibold text-sm">
                            {skill.name}
                          </span>
                          <motion.span
                            className="text-sm font-bold text-primary-600 dark:text-primary-400"
                            initial={{ opacity: 0 }}
                            animate={
                              isVisible && hoveredSkill === categoryIndex
                                ? { opacity: 1 }
                                : isVisible
                                ? { opacity: 1 }
                                : { opacity: 0 }
                            }
                            transition={{ delay: skillIndex * 0.05 }}
                          >
                            {skill.level}%
                          </motion.span>
                        </div>
                        <div className="relative w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={
                              isVisible
                                ? { width: `${skill.level}%` }
                                : { width: 0 }
                            }
                            transition={{
                              duration: 1.2,
                              delay:
                                0.5 + categoryIndex * 0.1 + skillIndex * 0.08,
                              ease: [0.6, -0.05, 0.01, 0.99],
                            }}
                            className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative skill-bar-modern`}
                          >
                            {/* Shimmer Effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                          </motion.div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Skills Tags */}
          <motion.div variants={itemVariants} className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
              Additional Expertise
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "RESTful APIs",
                "State Management",
                "Component Architecture",
                "Code Review",
                "Agile Methodology",
                "Cross-browser Compatibility",
                "Progressive Web Apps",
                "Version Control",
                "CI/CD",
                "Accessibility (A11Y)",
                "Performance Monitoring",
                "Design Systems",
              ].map((skill, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                  className="px-5 py-2.5 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium hover:border-primary-500 dark:hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-200 cursor-default"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{
                    duration: 0.3,
                    delay: 1 + index * 0.03,
                    type: "spring",
                    stiffness: 400,
                    damping: 17,
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
