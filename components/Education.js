'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiBook, FiAward, FiCalendar } from 'react-icons/fi';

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

  const education = [
    {
      icon: FiBook,
      degree: 'B.Sc. Mathematics',
      institution: 'University',
      year: '2021',
      description: 'Strong foundation in analytical thinking and problem-solving skills',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: FiAward,
      degree: 'Diploma in Computer Applications & Web Design',
      institution: 'NICE (National Institution of Career Education)',
      year: '2021-2022',
      description:
        'Comprehensive training in web development, design principles, and modern web technologies',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const certifications = [
    {
      title: 'Frontend Development',
      issuer: 'Self-Taught & Industry Experience',
      skills: 'React.js, Next.js, JavaScript, CSS',
    },
    {
      title: 'Mobile Development',
      issuer: 'React Native',
      skills: 'Cross-platform app development',
    },
    {
      title: 'UI/UX Design',
      issuer: 'Practical Experience',
      skills: 'User-centered design, Design systems',
    },
  ];

  return (
    <section
      id="education"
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
            Education & <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Academic foundation and continuous learning
          </p>
        </motion.div>

        {/* Education Timeline */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-2">
            <FiBook className="w-6 h-6 text-primary-500" />
            Academic Background
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="card-hover bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-700 relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${edu.color} opacity-10 rounded-full -mr-16 -mt-16`}
                ></div>
                <div className="relative z-10">
                  <div
                    className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${edu.color} mb-4`}
                  >
                    <edu.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {edu.degree}
                  </h4>
                  <p className="text-primary-600 dark:text-primary-400 font-semibold mb-2">
                    {edu.institution}
                  </p>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-3">
                    <FiCalendar className="w-4 h-4" />
                    <span>{edu.year}</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-2">
            <FiAward className="w-6 h-6 text-primary-500" />
            Professional Certifications & Skills
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="card-hover bg-gray-50 dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 text-center"
              >
                <div className="inline-flex p-3 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 mb-4">
                  <FiAward className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {cert.title}
                </h4>
                <p className="text-sm text-primary-600 dark:text-primary-400 font-semibold mb-3">
                  {cert.issuer}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {cert.skills}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Learning Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 bg-gradient-to-r from-primary-500 to-purple-600 rounded-2xl p-8 md:p-12 text-white"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Continuous Learning
          </h3>
          <p className="text-lg md:text-xl leading-relaxed opacity-90">
            I believe in staying updated with the latest technologies and best practices. My
            education in Mathematics has given me strong analytical skills, while my diploma in
            Web Design provided the foundation for my frontend development career. Combined with
            3+ years of hands-on experience at Edutor App, I&apos;ve developed a comprehensive skill
            set that allows me to tackle complex challenges and deliver high-quality solutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

