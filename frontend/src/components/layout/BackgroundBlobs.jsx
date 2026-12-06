'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

export default function BackgroundBlobs() {
  const { scrollYProgress } = useScroll();
  const yTopRight = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yMidLeft = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const yBottomRight = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      <motion.div
        style={{ y: yTopRight }}
        className="clear-circle absolute -top-20 -right-20 w-80 h-80 md:w-[500px] md:h-[500px] rounded-full bg-[#ff004f] opacity-15 dark:opacity-20 mix-blend-multiply dark:mix-blend-overlay border border-[#ff004f]/20"
      />

      <motion.div
        style={{ y: yMidLeft }}
        className="clear-circle absolute top-[45%] -left-24 w-72 h-72 md:w-[450px] md:h-[450px] rounded-full bg-[#ff004f] opacity-20 dark:opacity-25 mix-blend-multiply dark:mix-blend-overlay border border-[#ff004f]/20"
      />

      <motion.div
        style={{ y: yBottomRight }}
        className="clear-circle absolute -bottom-24 right-4 md:right-16 w-64 h-64 md:w-[400px] md:h-[400px] rounded-full bg-[#ff004f] opacity-15 dark:opacity-20 mix-blend-multiply dark:mix-blend-overlay border border-[#ff004f]/20"
      />
    </div>
  );
}
