"use client";

import { FiGithub, FiLinkedin, FiMail, FiArrowUp, FiHeart } from "react-icons/fi";
import Logo from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 py-10 sm:py-12 px-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center sm:items-start gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <Logo size="small" animated={false} />
            <span className="font-bold gradient-text">Harsh Prajapati</span>
          </div>
          <p className="text-sm text-white/50 flex items-center gap-1">
            Made with <FiHeart className="w-4 h-4 text-pink-500" /> · © {year}
          </p>
          <p className="text-xs text-white/40">Full Stack Developer</p>
        </div>

        <div className="flex items-center gap-3">
          {[
            { icon: FiGithub, href: "https://github.com/HarshPrajapati564" },
            {
              icon: FiLinkedin,
              href: "https://www.linkedin.com/in/harsh-prajapati-21981723b/",
            },
            { icon: FiMail, href: "mailto:prajapatiharsh564@gmail.com" },
          ].map(({ icon: Icon, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass-card border border-white/10 text-white/70 hover:text-white hover:border-purple-500/30 transition-colors"
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="p-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white"
            aria-label="Scroll to top"
          >
            <FiArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
