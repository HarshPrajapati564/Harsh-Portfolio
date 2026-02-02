"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FiBook,
  FiAward,
  FiCalendar,
  FiTarget,
  FiCode,
  FiSmartphone,
  FiLayers,
  FiUser,
} from "react-icons/fi";

export default function Education() {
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

  const education = [
    {
      icon: FiUser,
      degree: "B.Sc. Mathematics",
      institution: "Hemchandracharya North Gujarat University (HNGU)",
      year: "2021",
      description:
        "Strong foundation in analytical thinking and problem-solving skills",
      gradient: "from-blue-500 to-cyan-500",
      skills: ["Analytical Thinking", "Problem Solving", "Logical Reasoning"],
    },
    {
      icon: FiBook,
      degree: "Diploma in Computer Applications & Web Design",
      institution: "NICE (National Institution of Career Education)",
      year: "2021-2022",
      description:
        "Comprehensive training in web development, design principles, and modern web technologies",
      gradient: "from-purple-500 to-pink-500",
      skills: ["Web Development", "Design Principles", "Modern Technologies"],
    },
  ];

  const certifications = [
    {
      title: "Frontend Development",
      issuer: "Self-Taught & Industry Experience",
      skills: "React.js, Next.js, JavaScript, CSS",
      gradient: "from-blue-500 to-cyan-500",
      icon: FiCode,
    },
    {
      title: "Mobile Development",
      issuer: "React Native",
      skills: "Cross-platform app development",
      gradient: "from-purple-500 to-pink-500",
      icon: FiSmartphone,
    },
    {
      title: "UI/UX Design",
      issuer: "Practical Experience",
      skills: "User-centered design, Design systems",
      gradient: "from-pink-500 to-rose-500",
      icon: FiLayers,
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
      id="education"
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
              My Background
            </motion.span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 text-gray-900 dark:text-white">
              Education & <span className="gradient-text">Certifications</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Academic foundation and continuous learning journey
            </p>
          </motion.div>

          {/* Education Timeline */}
          <div className="mb-20">
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 mb-10"
            >
              <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500">
                <FiBook className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                Academic Background
              </h3>
            </motion.div>
            <div className="grid md:grid-cols-2 gap-8">
              {education.map((edu, index) => {
                // Ensure icon is properly extracted
                const IconComponent = edu?.icon;
                if (!IconComponent) {
                  console.error(
                    `Icon is undefined for education item at index ${index}:`,
                    edu
                  );
                  return null;
                }
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="modern-card group relative bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 shadow-xl hover:shadow-2xl overflow-hidden"
                    whileHover={{ y: -6, scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    {/* Gradient Background */}
                    <div
                      className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${edu.gradient} opacity-5 rounded-full -mr-32 -mt-32 group-hover:opacity-10 transition-opacity duration-200`}
                    />

                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-6">
                        <div
                          className={`p-4 rounded-xl bg-gradient-to-r ${edu.gradient} shadow-lg`}
                        >
                          {IconComponent && (
                            <IconComponent className="w-8 h-8 text-white" />
                          )}
                        </div>
                        <div className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-xs font-semibold">
                          {edu.year}
                        </div>
                      </div>
                      <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                        {edu.degree}
                      </h4>
                      <p className="text-primary-600 dark:text-primary-400 font-semibold mb-4">
                        {edu.institution}
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                        {edu.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {edu.skills.map((skill, skillIndex) => (
                          <span
                            key={skillIndex}
                            className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-xs font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 mb-10"
            >
              <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500">
                <FiAward className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                Professional Certifications & Skills
              </h3>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6">
              {certifications.map((cert, index) => {
                const IconComponent = cert?.icon;
                if (!IconComponent) {
                  console.error(
                    `Icon is undefined for certification at index ${index}:`,
                    cert
                  );
                  return null;
                }
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                    className="modern-card group relative bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-xl hover:shadow-2xl text-center overflow-hidden"
                    whileHover={{ y: -6, scale: 1.02 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.4 + index * 0.1,
                      type: "spring",
                      stiffness: 400,
                      damping: 17,
                    }}
                  >
                    {/* Gradient Background */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${cert.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-200`}
                    />

                    <div className="relative z-10">
                      <div
                        className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${cert.gradient} mb-4 shadow-lg`}
                      >
                        {IconComponent && (
                          <IconComponent className="w-6 h-6 text-white" />
                        )}
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {cert.title}
                      </h4>
                      <p className="text-sm text-primary-600 dark:text-primary-400 font-semibold mb-3">
                        {cert.issuer}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        {cert.skills}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Learning Philosophy */}
          <motion.div
            variants={itemVariants}
            className="mt-20 relative overflow-hidden rounded-3xl"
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
                  <FiTarget className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">
                    Continuous Learning Philosophy
                  </h3>
                </div>
              </motion.div>
              <motion.p
                className="text-lg md:text-xl leading-relaxed opacity-95 max-w-4xl"
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 0.95, y: 0 } : {}}
                transition={{ delay: 1 }}
              >
                I believe in staying updated with the latest technologies and
                best practices. My education in Mathematics has given me strong
                analytical skills, while my diploma in Web Design provided the
                foundation for my frontend development career. Combined with 3+
                years of hands-on experience at Edutor App, I&apos;ve developed
                a comprehensive skill set that allows me to tackle complex
                challenges and deliver high-quality solutions.
              </motion.p>

              {/* Learning Values */}
              <div className="grid md:grid-cols-3 gap-6 mt-10">
                {[
                  {
                    icon: FiBook,
                    title: "Always Learning",
                    desc: "Stay updated with latest tech",
                  },
                  {
                    icon: FiTarget,
                    title: "Practical Focus",
                    desc: "Real-world applications",
                  },
                  {
                    icon: FiAward,
                    title: "Excellence",
                    desc: "Quality in every project",
                  },
                ].map((value, index) => {
                  const IconComponent = value?.icon;
                  if (!IconComponent) {
                    console.error(
                      `Icon is undefined for value at index ${index}:`,
                      value
                    );
                    return null;
                  }
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isVisible ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 1.2 + index * 0.1 }}
                      className="p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20"
                    >
                      {IconComponent && (
                        <IconComponent className="w-6 h-6 mb-2" />
                      )}
                      <div className="font-semibold mb-1">{value.title}</div>
                      <div className="text-sm opacity-80">{value.desc}</div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
