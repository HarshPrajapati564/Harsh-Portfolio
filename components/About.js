'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiUsers, FiTrendingUp, FiTarget } from 'react-icons/fi';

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
      { threshold: 0.2 }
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
      number: '3+',
      label: 'Years Experience',
      color: 'text-blue-500',
    },
    {
      icon: FiUsers,
      number: '10+',
      label: 'Projects Delivered',
      color: 'text-purple-500',
    },
    {
      icon: FiTrendingUp,
      number: '100%',
      label: 'Client Satisfaction',
      color: 'text-pink-500',
    },
    {
      icon: FiTarget,
      number: '5+',
      label: 'Technologies Mastered',
      color: 'text-indigo-500',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section bg-white dark:bg-gray-900 py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Passionate frontend developer with a focus on creating exceptional user experiences
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
              Building Digital Experiences That Matter
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              I&apos;m a frontend developer with <strong>3 years and 1 month</strong> of experience,
              currently working at <strong>Edutor App</strong>, a fast-growing startup. My journey
              has been a perfect blend of design thinking and technical execution.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              For <strong>1 year and 7 months</strong>, I focused on user growth design and calling
              workflow strategy, learning how to create interfaces that not only look great but
              drive real business results. This experience taught me the importance of
              user-centered design and data-driven decisions.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              For the past <strong>1 year and 6 months</strong>, I&apos;ve been fully involved in the
              technical development team, building scalable React applications, optimizing
              performance, and implementing best practices in modern web development.
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-semibold">
                React.js
              </span>
              <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-semibold">
                Next.js
              </span>
              <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-semibold">
                React Native
              </span>
              <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-semibold">
                UI/UX Design
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="card-hover p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 text-center"
              >
                <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-gradient-to-r from-primary-500 to-purple-600 rounded-2xl p-8 md:p-12 text-white"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            What Drives Me
          </h3>
          <p className="text-lg md:text-xl leading-relaxed opacity-90">
            I believe in writing clean, maintainable code that solves real problems. Every project
            is an opportunity to learn, grow, and create something meaningful. Whether it&apos;s
            optimizing performance, improving accessibility, or crafting pixel-perfect UIs, I&apos;m
            passionate about delivering excellence in every line of code.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

