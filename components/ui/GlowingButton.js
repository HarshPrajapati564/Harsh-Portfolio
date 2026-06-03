"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiZap } from "react-icons/fi";

export function GlowingButton({ children, onClick, href, className = "", type = "button" }) {
  const buttonRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.1, y: y * 0.1 });
  };

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

  const sharedProps = {
    ref: buttonRef,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onClick,
    className: `relative group overflow-hidden rounded-xl px-6 py-3 sm:px-8 sm:py-4 font-semibold text-white transition-all duration-300 ${className}`,
    animate: { x: position.x, y: position.y },
    transition: { type: "spring", stiffness: 400, damping: 25 },
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
  };

  const inner = (
    <>
      <motion.span
        className="absolute inset-0 rounded-xl p-[2px]"
        style={{
          background: "linear-gradient(90deg, #a855f7, #3b82f6, #06b6d4, #a855f7)",
          backgroundSize: "300% 100%",
        }}
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute inset-[2px] rounded-xl bg-[#050505]" />
      </motion.span>
      <span className="relative z-10 flex items-center justify-center gap-2 text-sm sm:text-base">
        <FiZap className="w-4 h-4 sm:w-5 sm:h-5" />
        {children}
        <FiArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
      </span>
    </>
  );

  if (href) {
    return (
      <motion.a href={href} {...sharedProps}>
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} {...sharedProps}>
      {inner}
    </motion.button>
  );
}

export function SecondaryButton({ children, onClick, href, className = "" }) {
  const props = {
    onClick,
    className: `relative group px-6 py-3 sm:px-8 sm:py-4 font-semibold text-white/80 hover:text-white rounded-xl border border-white/10 hover:border-white/20 backdrop-blur-sm transition-all duration-300 ${className}`,
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
  };

  const inner = <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>;

  if (href) {
    return <motion.a href={href} {...props}>{inner}</motion.a>;
  }
  return <motion.button {...props}>{inner}</motion.button>;
}
