'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub, FiCode, FiZap, FiUsers, FiTrendingUp } from 'react-icons/fi';

export default function Projects() {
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

  const projects = [
    {
      title: 'SaaS Landing Page with Advanced Animations',
      category: 'Web Development',
      description:
        'A modern, conversion-optimized landing page for a SaaS product with smooth scroll animations, interactive elements, and A/B tested CTAs.',
      problem:
        'Client needed a high-converting landing page that could stand out in a competitive market and reduce bounce rates.',
      solution:
        'Built a pixel-perfect, animated landing page using Next.js with Framer Motion, implementing scroll-triggered animations, micro-interactions, and optimized performance.',
      techStack: ['Next.js', 'React.js', 'Framer Motion', 'Tailwind CSS', 'GSAP'],
      outcome: [
        '40% increase in conversion rate',
        '60% reduction in bounce rate',
        '95+ Lighthouse performance score',
        'Fully responsive across all devices',
      ],
      image: '/api/placeholder/600/400',
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      title: 'EdTech Learning Dashboard',
      category: 'Web Application',
      description:
        'A comprehensive learning management dashboard for an EdTech startup with real-time progress tracking, analytics, and interactive course modules.',
      problem:
        'Educational platform needed an intuitive dashboard to help students track progress, access courses, and view analytics in one place.',
      solution:
        'Developed a full-featured dashboard with React.js, implementing real-time data updates, interactive charts, and a clean, user-friendly interface.',
      techStack: ['React.js', 'Chart.js', 'Tailwind CSS', 'REST APIs', 'Context API'],
      outcome: [
        '50% improvement in user engagement',
        'Streamlined course access and navigation',
        'Real-time progress tracking',
        'Mobile-responsive design',
      ],
      image: '/api/placeholder/600/400',
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      title: 'E-Commerce Mobile App (React Native)',
      category: 'Mobile Development',
      description:
        'A cross-platform mobile e-commerce application with smooth animations, offline support, and seamless payment integration.',
      problem:
        'Startup required a native-feeling mobile app that works on both iOS and Android with fast performance and offline capabilities.',
      solution:
        'Built a React Native application with optimized navigation, state management, and offline-first architecture using AsyncStorage and Redux.',
      techStack: ['React Native', 'Redux', 'React Navigation', 'Stripe API', 'Firebase'],
      outcome: [
        'Single codebase for iOS and Android',
        '4.8/5 app store rating',
        'Fast load times and smooth animations',
        'Offline shopping cart functionality',
      ],
      image: '/api/placeholder/600/400',
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      title: 'Startup Website with Performance Optimization',
      category: 'Web Development',
      description:
        'A blazing-fast, SEO-optimized website for a tech startup with server-side rendering, image optimization, and advanced caching strategies.',
      problem:
        'Startup website had slow load times (5+ seconds) and poor SEO, affecting user experience and search rankings.',
      solution:
        'Rebuilt the website using Next.js with SSR, implemented image optimization, code splitting, and CDN integration for maximum performance.',
      techStack: ['Next.js', 'SSR/SSG', 'Image Optimization', 'Vercel', 'SEO'],
      outcome: [
        '85% reduction in load time (5s → 0.7s)',
        '98 Lighthouse performance score',
        '40% improvement in SEO rankings',
        'Zero layout shift (CLS score: 0)',
      ],
      image: '/api/placeholder/600/400',
      liveUrl: '#',
      githubUrl: '#',
      featured: false,
    },
  ];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section bg-gray-50 dark:bg-gray-800 py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Real-world solutions built with modern technologies
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="project-card card-hover bg-white dark:bg-gray-900 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-lg"
            >
              {/* Project Image */}
              <div className="relative h-48 bg-gradient-to-br from-primary-400 to-purple-600 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <FiCode className="w-24 h-24 text-white opacity-20" />
                </div>
                {project.featured && (
                  <div className="absolute top-4 right-4 px-3 py-1 bg-yellow-400 text-gray-900 rounded-full text-xs font-bold">
                    Featured
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-primary-600 dark:text-primary-400 font-semibold">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Problem & Solution */}
                <div className="mb-4 space-y-3">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                      <FiZap className="w-4 h-4 text-red-500" />
                      Problem
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {project.problem}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                      <FiCode className="w-4 h-4 text-green-500" />
                      Solution
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {project.solution}
                    </p>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Outcomes */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                    <FiTrendingUp className="w-4 h-4 text-primary-500" />
                    Key Outcomes
                  </h4>
                  <ul className="space-y-1">
                    {project.outcome.map((outcome, outcomeIndex) => (
                      <li
                        key={outcomeIndex}
                        className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2"
                      >
                        <span className="text-primary-500 mt-1">▸</span>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Links */}
                <div className="flex items-center gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold transition-colors"
                  >
                    <FiExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-semibold transition-colors"
                  >
                    <FiGithub className="w-5 h-5" />
                    Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

