import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgressRail: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#F9DC28] z-50 pointer-events-none"
      aria-hidden="true"
    />
  );
};
