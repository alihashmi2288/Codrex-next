'use client';

import React from 'react';
import { motion } from 'motion/react';

export default function LoadingLogo() {
  return (
    <div className="flex flex-col items-center justify-center space-y-8">
      {/* Premium Pulsing Logo/Shape */}
      <div className="relative w-24 h-24">
        {/* Glowing Rings */}
        <motion.div 
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.1, 0.3] 
          }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="absolute inset-0 rounded-full border border-primary/30"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.2, 0.5] 
          }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 0.5 }}
          className="absolute inset-4 rounded-full border border-primary/50"
        />
        
        {/* Core Logo Placeholder (Stylized 'C' or Hexagon) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ 
              rotate: [0, 360],
              borderColor: ['rgba(var(--primary), 0.5)', 'rgba(var(--secondary), 0.5)', 'rgba(var(--primary), 0.5)']
            }}
            transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
            className="w-12 h-12 border-2 border-primary/50 rotate-45 flex items-center justify-center shadow-[0_0_30px_rgba(var(--primary),0.2)]"
          >
             <span className="text-primary font-headline font-bold text-xl -rotate-45">C</span>
          </motion.div>
        </div>
      </div>

      {/* Narrative Loading Text */}
      <div className="flex flex-col items-center space-y-2">
        <motion.span 
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="text-primary font-label uppercase tracking-[0.3em] text-[0.6rem] font-bold"
        >
          Initializing 3D Environment
        </motion.span>
        <div className="w-32 h-[1px] bg-outline-variant/20 relative overflow-hidden">
          <motion.div 
            animate={{ x: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-primary/50 to-transparent"
          />
        </div>
      </div>
    </div>
  );
}
