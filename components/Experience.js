'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiMapPin, FiCheckCircle, FiTrendingUp, FiCode, FiUsers } from 'react-icons/fi';

export default function Experience() {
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

  const experiences = [
    {
      title: 'Frontend Developer',
      company: 'Edutor App',
      location: 'Startup',
      period: '3 years 1 month',
      type: 'Full-time',
      icon: FiBriefcase,
      gradient: 'from-blue-600 to-purple-600',
      timeline: [
        {
          role: 'User Growth Design & Calling Workflow Strategy',
          duration: '1 year 7 months',
          icon: FiUsers,
          achievements: [
            'Designed and implemented user growth strategies that increased user engagement by 40%',
            'Created intuitive calling workflow interfaces that reduced user drop-off rate by 25%',
            'Collaborated with product and design teams to define user experience standards',
            'Conducted user research and A/B testing to optimize conversion funnels',
          ],
        },
        {
          role: 'Technical Development Team Member',
          duration: '1 year 6 months',
          icon: FiCode,
          achievements: [
            'Developed and maintained scalable React.js applications serving 288K+ users (88K+ teachers and 199K+ students)',
            'Built responsive web interfaces using Next.js, improving page load times by 35%',
            'Implemented React Native components for cross-platform mobile applications',
            'Optimized application performance, reducing bundle size by 30%',
            'Collaborated in agile sprints, delivering features on time with high code quality',
            'Mentored junior developers and conducted code reviews',
          ],
        },
      ],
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
      id="experience"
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
          <motion.div
            variants={itemVariants}
            className="text-center mb-20"
          >
            <motion.span
              className="inline-block px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-semibold mb-6"
              whileHover={{ scale: 1.05 }}
            >
              My Journey
            </motion.span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 text-gray-900 dark:text-white">
              Work <span className="gradient-text">Experience</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Building impactful products and growing as a developer
            </p>
          </motion.div>

          {/* Experience Timeline */}
          <div className="relative">
            {/* Vertical Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 transform md:-translate-x-1/2 rounded-full opacity-30" />

            {experiences.map((exp, expIndex) => (
              <motion.div
                key={expIndex}
                variants={itemVariants}
                className="relative mb-16"
              >
                {/* Main Experience Card */}
                <div className="md:flex items-start gap-8">
                  {/* Timeline Dot */}
                  <div className="absolute left-6 md:left-1/2 w-6 h-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full border-4 border-white dark:border-gray-900 transform md:-translate-x-1/2 z-10 shadow-lg" />

                  {/* Content Card */}
                  <div className="ml-20 md:ml-0 md:w-full">
                    <motion.div
                      className="modern-card bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 shadow-xl hover:shadow-2xl relative overflow-hidden"
                      whileHover={{ y: -6, scale: 1.01 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      {/* Gradient Background */}
                      <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${exp.gradient} opacity-5 rounded-full -mr-32 -mt-32`} />

                      <div className="relative z-10">
                        {/* Header */}
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6 gap-4">
                          <div className="flex items-start gap-4">
                            <div className={`p-4 rounded-xl bg-gradient-to-r ${exp.gradient} shadow-lg`}>
                              <exp.icon className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                                {exp.title}
                              </h3>
                              <div className="flex flex-wrap items-center gap-4 text-primary-600 dark:text-primary-400 font-semibold mb-2">
                                <div className="flex items-center gap-2">
                                  <FiBriefcase className="w-4 h-4" />
                                  <span>{exp.company}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <FiMapPin className="w-4 h-4" />
                                  <span>{exp.location}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <FiCalendar className="w-4 h-4" />
                                  <span>{exp.period}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Timeline Items */}
                        <div className="space-y-8 mt-8">
                          {exp.timeline.map((item, itemIndex) => (
                            <motion.div
                              key={itemIndex}
                              initial={{ opacity: 0, x: -20 }}
                              animate={isVisible ? { opacity: 1, x: 0 } : {}}
                              transition={{ delay: 0.5 + itemIndex * 0.2 }}
                              className="relative pl-8 border-l-2 border-primary-200 dark:border-primary-800"
                            >
                              {/* Timeline Dot */}
                              <div className="absolute -left-[9px] top-0 w-4 h-4 bg-primary-500 rounded-full border-2 border-white dark:border-gray-800" />

                              <div className="mb-4">
                                <div className="flex items-center gap-3 mb-2">
                                  <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30">
                                    <item.icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                                  </div>
                                  <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                                    {item.role}
                                  </h4>
                                </div>
                                <p className="text-sm text-primary-600 dark:text-primary-400 font-semibold mb-4 ml-11">
                                  {item.duration}
                                </p>
                              </div>

                              {/* Achievements */}
                              <ul className="space-y-3">
                                {item.achievements.map((achievement, achIndex) => (
                                  <motion.li
                                    key={achIndex}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={isVisible ? { opacity: 1, x: 0 } : {}}
                                    transition={{
                                      duration: 0.4,
                                      delay: 0.8 + itemIndex * 0.1 + achIndex * 0.05,
                                    }}
                                    className="flex items-start gap-3 text-gray-700 dark:text-gray-300 group"
                                  >
                                    <FiCheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                                    <span className="leading-relaxed">{achievement}</span>
                                  </motion.li>
                                ))}
                              </ul>
                            </motion.div>
                          ))}
                        </div>

                        {/* Stats Summary */}
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={isVisible ? { opacity: 1, y: 0 } : {}}
                          transition={{ delay: 1.2 }}
                          className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700"
                        >
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                              { label: 'Users Served', value: '288K+', icon: FiUsers },
                              { label: 'Performance', value: '+35%', icon: FiTrendingUp },
                              { label: 'Bundle Size', value: '-30%', icon: FiCode },
                              { label: 'Engagement', value: '+40%', icon: FiTrendingUp },
                            ].map((stat, index) => (
                              <div
                                key={index}
                                className="text-center p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50"
                              >
                                <stat.icon className="w-5 h-5 text-primary-600 dark:text-primary-400 mx-auto mb-2" />
                                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                                  {stat.value}
                                </div>
                                <div className="text-xs text-gray-600 dark:text-gray-400">
                                  {stat.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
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
