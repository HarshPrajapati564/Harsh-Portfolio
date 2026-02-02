"use client";

import { motion } from "framer-motion";
import {
  FiHeart,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiArrowUp,
} from "react-icons/fi";
import Logo from "./Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    {
      icon: FiGithub,
      href: "https://github.com/HarshPrajapati564",
      label: "GitHub",
      gradient: "from-gray-700 to-gray-900",
    },
    {
      icon: FiLinkedin,
      href: "https://www.linkedin.com/in/harsh-prajapati-21981723b/",
      label: "LinkedIn",
      gradient: "from-blue-600 to-blue-800",
    },
    {
      icon: FiMail,
      href: "mailto:prajapatiharsh564@gmail.com",
      label: "Email",
      gradient: "from-red-500 to-rose-500",
    },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 dark:from-black dark:via-gray-950 dark:to-black text-gray-300 py-16 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px] opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Left: Copyright */}
          <motion.div
            className="text-center md:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center md:justify-start gap-2.5 mb-2">
              <Logo size="small" animated={true} className="flex-shrink-0" />
              <p className="flex items-center gap-2 text-base sm:text-lg">
                Made with{" "}
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity, repeatDelay: 1 }}
                >
                  <FiHeart className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
                </motion.span>{" "}
                by{" "}
                <span className="font-extrabold gradient-text">
                  Harsh Prajapati
                </span>
              </p>
            </div>
            <p className="text-sm text-gray-500">
              © {currentYear} All rights reserved.
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Built with Next.js, React, and Tailwind CSS
            </p>
          </motion.div>

          {/* Right: Social Links */}
          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    social.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className={`p-3 rounded-xl bg-gradient-to-r ${social.gradient} shadow-lg hover:shadow-xl transition-all`}
                  whileHover={{ scale: 1.1, y: -3, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.05,
                    type: "spring",
                    stiffness: 400,
                    damping: 17,
                  }}
                >
                  <social.icon className="w-5 h-5 text-white" />
                </motion.a>
              ))}
            </div>
            <motion.button
              onClick={scrollToTop}
              className="p-3 rounded-xl bg-gradient-to-r from-primary-600 to-purple-600 text-white shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              aria-label="Scroll to top"
            >
              <FiArrowUp className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
