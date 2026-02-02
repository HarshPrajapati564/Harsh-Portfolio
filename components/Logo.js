'use client';

import { motion } from 'framer-motion';

export default function Logo({ size = 'default', animated = true, className = '' }) {
  const sizeClasses = {
    small: { container: 'w-8 h-8', text: 'text-sm', lineHeight: 'leading-none' },
    default: { container: 'w-10 h-10', text: 'text-base', lineHeight: 'leading-none' },
    large: { container: 'w-14 h-14', text: 'text-xl', lineHeight: 'leading-none' },
  };

  const sizeConfig = sizeClasses[size] || sizeClasses.default;

  return (
    <motion.div
      className={`relative ${sizeConfig.container} flex items-center justify-center ${className}`}
      style={{ perspective: '1000px' }}
      whileHover={animated ? { scale: 1.05 } : {}}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <div className="logo-3d-container w-full h-full flex items-center justify-center">
        <div className="logo-3d w-full h-full flex items-center justify-center">
          <span className={`logo-letter logo-h ${sizeConfig.text} ${sizeConfig.lineHeight} flex items-center justify-center`} style={{ display: 'inline-flex', alignItems: 'center' }}>H</span>
          <span className={`logo-letter logo-p ${sizeConfig.text} ${sizeConfig.lineHeight} flex items-center justify-center`} style={{ display: 'inline-flex', alignItems: 'center' }}>P</span>
        </div>
      </div>
    </motion.div>
  );
}

