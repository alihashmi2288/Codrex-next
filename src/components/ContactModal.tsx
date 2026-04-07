'use client';

import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-xl"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-surface-container/95 rounded-[2.5rem] border border-outline-variant/30 shadow-2xl p-8 md:p-10 glass-nav scrollbar-hide"
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface/40 hover:text-primary hover:bg-surface-container-highest transition-all border border-outline-variant/10 shadow-lg z-20"
            >
              <X size={18} />
            </button>

            {/* Header Content */}
            <div className="mb-8">
              <h2 className="text-3xl font-headline font-bold text-gradient leading-tight tracking-tighter mb-2 uppercase">
                GENERAL <br /> INQUIRY
              </h2>
              <p className="text-on-surface/50 font-body text-xs md:text-sm leading-relaxed border-l border-primary/30 pl-4 py-1 italic">
                Strategic engineering for elite brand performance.
              </p>
            </div>

            {/* Form */}
            <form className="space-y-4">
              <div className="space-y-1">
                <label className="text-[0.6rem] font-label font-bold uppercase tracking-[0.3em] text-on-surface/60 ml-1">NAME</label>
                <input 
                  type="text" 
                  placeholder="Your Full Name"
                  className="w-full bg-surface-container-low/50 rounded-2xl px-6 py-4 text-on-surface font-body text-xs focus:outline-none focus:ring-1 focus:ring-primary/40 focus:bg-surface-container-low transition-all border border-outline-variant/10 shadow-inner placeholder:text-on-surface/40"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[0.6rem] font-label font-bold uppercase tracking-[0.3em] text-on-surface/60 ml-1">EMAIL</label>
                <input 
                  type="email" 
                  placeholder="your.email@example.com"
                  className="w-full bg-surface-container-low/50 rounded-2xl px-6 py-4 text-on-surface font-body text-xs focus:outline-none focus:ring-1 focus:ring-primary/40 focus:bg-surface-container-low transition-all border border-outline-variant/10 shadow-inner placeholder:text-on-surface/40"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[0.6rem] font-label font-bold uppercase tracking-[0.3em] text-on-surface/60 ml-1">CONTACT NUMBER</label>
                <input 
                  type="tel" 
                  placeholder="+1 (713) 364-2251"
                  className="w-full bg-surface-container-low/50 rounded-2xl px-6 py-4 text-on-surface font-body text-xs focus:outline-none focus:ring-1 focus:ring-primary/40 focus:bg-surface-container-low transition-all border border-outline-variant/10 shadow-inner placeholder:text-on-surface/40"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[0.6rem] font-label font-bold uppercase tracking-[0.3em] text-on-surface/60 ml-1">PROJECT DESCRIPTION</label>
                <textarea 
                  rows={2} 
                  placeholder="Tell us about your project..."
                  className="w-full bg-surface-container-low/50 rounded-2xl px-6 py-4 text-on-surface font-body text-xs focus:outline-none focus:ring-1 focus:ring-primary/40 focus:bg-surface-container-low transition-all border border-outline-variant/10 shadow-inner resize-none h-24 placeholder:text-on-surface/40"
                />
              </div>

              <button 
                type="submit"
                className="btn-primary w-full py-4 mt-4"
              >
                SUBMIT INQUIRY
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
