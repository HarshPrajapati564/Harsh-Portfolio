'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiMapPin, FiCheckCircle } from 'react-icons/fi';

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

  const experiences = [
    {
      title: 'Frontend Developer',
      company: 'Edutor App',
      location: 'Startup',
      period: '3 years 1 month',
      type: 'Full-time',
      timeline: [
        {
          role: 'User Growth Design & Calling Workflow Strategy',
          duration: '1 year 7 months',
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
          achievements: [
            'Developed and maintained scalable React.js applications serving 50K+ users',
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

  return (
    <section
      id="experience"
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
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Building impactful products and growing as a developer
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-purple-500 transform md:-translate-x-1/2"></div>

          {experiences.map((exp, expIndex) => (
            <div key={expIndex} className="relative mb-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: expIndex * 0.2 }}
                className="md:flex items-start"
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 md:left-1/2 w-4 h-4 bg-primary-500 rounded-full border-4 border-white dark:border-gray-900 transform md:-translate-x-1/2 z-10"></div>

                {/* Content */}
                <div className="ml-16 md:ml-0 md:w-1/2 md:pr-8">
                  <div className="card-hover bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-lg">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                          {exp.title}
                        </h3>
                        <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400 font-semibold mb-2">
                          <FiBriefcase className="w-4 h-4" />
                          <span>{exp.company}</span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                          <div className="flex items-center gap-1">
                            <FiMapPin className="w-4 h-4" />
                            <span>{exp.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <FiCalendar className="w-4 h-4" />
                            <span>{exp.period}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Timeline Items */}
                    <div className="space-y-6 mt-6">
                      {exp.timeline.map((item, itemIndex) => (
                        <div key={itemIndex} className="border-l-2 border-primary-200 dark:border-primary-800 pl-4">
                          <h4 className="font-semibold text-lg text-gray-900 dark:text-white mb-1">
                            {item.role}
                          </h4>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                            {item.duration}
                          </p>
                          <ul className="space-y-2">
                            {item.achievements.map((achievement, achIndex) => (
                              <motion.li
                                key={achIndex}
                                initial={{ opacity: 0, x: -10 }}
                                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                                transition={{
                                  duration: 0.4,
                                  delay: 0.8 + itemIndex * 0.1 + achIndex * 0.05,
                                }}
                                className="flex items-start gap-2 text-gray-700 dark:text-gray-300"
                              >
                                <FiCheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                                <span>{achievement}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

