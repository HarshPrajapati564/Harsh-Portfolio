"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FiCode,
  FiUsers,
  FiTrendingUp,
  FiTarget,
  FiAward,
  FiZap,
} from "react-icons/fi";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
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

  const stats = [
    {
      icon: FiCode,
      number: "3+",
      label: "Years Experience",
      color: "from-blue-500 to-cyan-500",
      description: "Building scalable applications",
    },
    {
      icon: FiUsers,
      number: "10+",
      label: "Projects Delivered",
      color: "from-purple-500 to-pink-500",
      description: "Successfully launched",
    },
    {
      icon: FiTrendingUp,
      number: "40%",
      label: "Growth Increase",
      color: "from-pink-500 to-rose-500",
      description: "User engagement boost",
    },
    {
      icon: FiTarget,
      number: "288K+",
      label: "Active Users",
      color: "from-indigo-500 to-purple-500",
      description: "Teachers & Students",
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
      id="about"
      ref={sectionRef}
      className="section bg-white dark:bg-gray-900 py-24 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] opacity-50" />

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
              About Me
            </motion.span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 text-gray-900 dark:text-white">
              Building Digital{" "}
              <span className="gradient-text">Experiences</span> That Matter
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Passionate frontend developer with a focus on creating exceptional
              user experiences and delivering measurable business results
            </p>
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            {/* Left: Text Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                  From Design to Development
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                  I&apos;m a frontend developer with{" "}
                  <strong className="text-gray-900 dark:text-white">
                    3 years and 1 month
                  </strong>{" "}
                  of experience, currently working at{" "}
                  <strong className="text-primary-600 dark:text-primary-400">
                    Edutor App
                  </strong>
                  , a fast-growing startup. My journey has been a perfect blend
                  of design thinking and technical execution.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                  For{" "}
                  <strong className="text-gray-900 dark:text-white">
                    1 year and 7 months
                  </strong>
                  , I focused on user growth design and calling workflow
                  strategy, learning how to create interfaces that not only look
                  great but drive real business results. This experience taught
                  me the importance of user-centered design and data-driven
                  decisions.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                  For the past{" "}
                  <strong className="text-gray-900 dark:text-white">
                    1 year and 6 months
                  </strong>
                  , I&apos;ve been fully involved in the technical development
                  team, building scalable React applications, optimizing
                  performance, and implementing best practices in modern web
                  development.
                </p>
              </div>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap gap-3 pt-4">
                {[
                  "React.js",
                  "Next.js",
                  "React Native",
                  "JavaScript",
                  "Tailwind CSS",
                  "UI/UX Design",
                ].map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                    className="px-4 py-2 bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 text-primary-700 dark:text-primary-300 rounded-lg text-sm font-semibold border border-primary-200 dark:border-primary-800"
                    whileHover={{ scale: 1.03, y: -2 }}
                    transition={{
                      delay: 0.5 + index * 0.05,
                      type: "spring",
                      stiffness: 400,
                      damping: 17,
                    }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Right: Stats Grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                  animate={isVisible ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                  className="modern-card group relative p-6 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-2xl"
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.3 + index * 0.1,
                    type: "spring",
                    stiffness: 400,
                    damping: 17,
                  }}
                >
                  {/* Gradient Background */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-200`}
                  />

                  <div className="relative z-10">
                    <div
                      className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${stat.color} mb-4 shadow-lg`}
                    >
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">
                      {stat.number}
                    </div>
                    <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      {stat.label}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {stat.description}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* What Drives Me Section */}
          <motion.div
            variants={itemVariants}
            className="relative overflow-hidden rounded-3xl"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-90" />
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
            <div className="relative z-10 p-8 md:p-12 text-white">
              <motion.div
                className="flex items-start gap-4 mb-6"
                initial={{ opacity: 0, x: -20 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.8 }}
              >
                <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                  <FiZap className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">
                    What Drives Me
                  </h3>
                </div>
              </motion.div>
              <motion.p
                className="text-lg md:text-xl leading-relaxed opacity-95 max-w-4xl"
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 0.95, y: 0 } : {}}
                transition={{ delay: 1 }}
              >
                I believe in writing clean, maintainable code that solves real
                problems. Every project is an opportunity to learn, grow, and
                create something meaningful. Whether it&apos;s optimizing
                performance, improving accessibility, or crafting pixel-perfect
                UIs, I&apos;m passionate about delivering excellence in every
                line of code.
              </motion.p>

              {/* Key Values */}
              <div className="grid md:grid-cols-3 gap-6 mt-10">
                {[
                  {
                    icon: FiCode,
                    title: "Clean Code",
                    desc: "Maintainable & scalable",
                  },
                  {
                    icon: FiAward,
                    title: "Quality First",
                    desc: "Excellence in delivery",
                  },
                  {
                    icon: FiTarget,
                    title: "User Focus",
                    desc: "Data-driven decisions",
                  },
                ].map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1.2 + index * 0.1 }}
                    className="p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20"
                  >
                    <value.icon className="w-6 h-6 mb-2" />
                    <div className="font-semibold mb-1">{value.title}</div>
                    <div className="text-sm opacity-80">{value.desc}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
