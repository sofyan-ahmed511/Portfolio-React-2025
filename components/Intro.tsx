
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

interface IntroProps {
  onComplete: () => void;
}

const Intro: React.FC<IntroProps> = ({ onComplete }) => {
  useEffect(() => {
    // Lock scroll during intro
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex w-full h-full pointer-events-none">
      {/* Vertical Strips Background */}
      <div className="absolute inset-0 flex w-full h-full z-0">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="relative flex-1 h-full border-r border-white/5 last:border-r-0 border-b-[8px] border-primary overflow-hidden will-change-transform" // Added will-change-transform
            style={{
              background: 'linear-gradient(to bottom, #1e293b, #000000)',
            }}
            initial={{ y: 0 }}
            animate={{ y: "-100%" }}
            transition={{
              duration: 1.3, // Slower, smoother duration
              ease: [0.87, 0, 0.13, 1], // Custom "Cinematic" Bezier
              delay: 2.4 + (i * 0.1) // Slightly longer hold before exit
            }}
            onAnimationComplete={i === 4 ? onComplete : undefined}
          >
            {/* Distinctive noise texture */}
            <div className="absolute inset-0 opacity-[0.07] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat"></div>
          </motion.div>
        ))}
      </div>

      {/* Content Layer */}
      <motion.div
        className="absolute inset-0 z-10 flex flex-col items-center justify-center text-white"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.8, delay: 2.2, ease: "easeInOut" }} // Fade out before strips move
      >
        <div className="relative px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: "blur(12px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-display font-bold tracking-tighter leading-none mb-2 md:mb-6 drop-shadow-2xl">
              Sofyan
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.0, ease: "easeOut", delay: 0.8 }}
            className="overflow-hidden"
          >
            <div className="h-[2px] w-20 md:w-40 bg-primary mx-auto mb-6 md:mb-8 shadow-[0_0_15px_rgba(56,189,248,0.8)]"></div>
            <p className="text-xl md:text-3xl lg:text-4xl font-light tracking-[0.2em] uppercase text-gray-300">
              Front-end Developer
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Intro;
