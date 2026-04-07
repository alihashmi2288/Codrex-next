'use client';

import { motion } from 'motion/react';
import { Send, Globe, ArrowRight, MessageSquare, Briefcase, Zap } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';

interface ServiceOption {
  id: string;
  label: string;
  icon: any;
}

const services: ServiceOption[] = [
  { id: 'web', label: 'Web Development', icon: Globe },
  { id: 'app', label: 'App Development', icon: Briefcase },
  { id: 'branding', label: 'Branding', icon: Zap },
  { id: 'seo', label: 'SEO/Marketing', icon: MessageSquare },
  { id: 'animation', label: 'Animation', icon: Zap },
  { id: 'video', label: 'Video Editing', icon: MessageSquare },
  { id: 'legal', label: 'Trademark/LLC', icon: Zap }
];

export default function ContactContent() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const toggleService = (id: string) => {
    setSelectedServices(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8 }
  };

  return (
    <div className="pt-32 pb-20 bg-background text-on-surface overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto mb-32 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-6xl relative z-10"
        >
          <span className="text-secondary font-label uppercase tracking-[0.5em] text-[0.65rem] mb-8 block font-bold">
            Studio Inquiries
          </span>
          <h1 className="text-6xl md:text-[9rem] font-headline font-bold leading-[0.8] tracking-tighter text-on-surface mb-12 uppercase">
            LET'S <span className="text-primary italic">TALK</span> <br /> 
            <span className="text-on-surface/40">ABOUT YOUR</span> <br />
            VISION.
          </h1>
          <p className="text-on-surface/40 font-body text-xl md:text-2xl leading-relaxed max-w-3xl border-l border-primary/20 pl-8 italic">
            Currently accepting high-stakes commissions for Q3/Q4 2024. Reach out and let's architect something extraordinary together.
          </p>
        </motion.div>

        {/* Backdrop Visuals */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full -z-10 animate-pulse" />
        <div className="absolute -bottom-20 left-1/4 w-[600px] h-[600px] bg-secondary/5 blur-[100px] rounded-full -z-10" />
      </section>

      {/* 2. MAIN CONTENT GRID */}
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20">
        
        {/* Left Col: Contact Info */}
        <div className="lg:col-span-5 space-y-24">
          <motion.div {...fadeInUp} className="space-y-16">
            <div className="group cursor-pointer">
              <span className="text-[0.6rem] font-label uppercase tracking-[0.3em] text-primary mb-4 block font-bold">Direct Communication</span>
              <h3 className="text-3xl md:text-5xl font-headline font-bold hover:text-primary transition-colors duration-500 flex items-center gap-4">
                info@thecodrex.com
                <ArrowRight className="w-8 h-8 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
              </h3>
            </div>
            
            <div className="group cursor-pointer">
              <span className="text-[0.6rem] font-label uppercase tracking-[0.3em] text-primary mb-4 block font-bold">Global Presence</span>
              <h3 className="text-3xl md:text-5xl font-headline font-bold hover:text-secondary transition-colors duration-500">
                Studio One, NYC
              </h3>
              <p className="text-on-surface/40 font-body mt-4 text-xl">Digital First. Presence Everywhere.</p>
            </div>

            <div className="group cursor-pointer">
              <span className="text-[0.6rem] font-label uppercase tracking-[0.3em] text-primary mb-4 block font-bold">Voice Support</span>
              <h3 className="text-3xl md:text-5xl font-headline font-bold hover:text-primary transition-colors duration-500">
                +1 (713) 364-2251
              </h3>
            </div>
          </motion.div>

          {/* Office Details Card */}
          <motion.div 
            {...fadeInUp}
            className="p-12 bg-surface-container rounded-[2rem] glass-edge border border-outline-variant/10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl" />
            <h3 className="text-2xl font-headline font-bold text-on-surface mb-8 uppercase tracking-widest">Office Hours</h3>
            <div className="space-y-6 text-base font-body text-on-surface/60">
              <div className="flex justify-between border-b border-outline-variant/5 pb-4">
                <span>Mon — Fri</span>
                <span className="text-on-surface font-bold">09:00 - 18:00 EST</span>
              </div>
              <div className="flex justify-between border-b border-outline-variant/5 pb-4">
                <span>Saturday</span>
                <span className="text-on-surface font-bold">Appt. Only</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="text-secondary font-bold">Closed</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Col: Studio Form */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="lg:col-span-7 p-12 lg:p-20 bg-surface-container rounded-[3rem] glass-edge border border-outline-variant/20 shadow-2xl relative"
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/20 blur-[60px] rounded-full" />
          
          <form className="space-y-12">
            <div className="space-y-6">
              <label className="text-xs font-label uppercase tracking-[0.4em] text-primary font-bold">Request Type</label>
              <div className="flex flex-wrap gap-4">
                {services.map((s) => (
                   <button
                    key={s.id}
                    type="button"
                    onClick={() => toggleService(s.id)}
                    className={cn(
                      "px-6 py-3 rounded-full border text-[0.7rem] font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2",
                      selectedServices.includes(s.id)
                        ? "bg-primary text-black border-primary scale-105 shadow-lg shadow-primary/20"
                        : "bg-surface-container-low text-on-surface/40 border-outline-variant/20 hover:border-primary/40 hover:text-primary"
                    )}
                  >
                    <s.icon size={14} />
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="relative group">
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-outline-variant/30 py-4 text-xl font-headline focus:outline-none focus:border-primary transition-all placeholder:text-on-surface/50"
                  placeholder="Full Name*"
                  required
                />
              </div>
              <div className="relative group">
                <input 
                  type="email" 
                  className="w-full bg-transparent border-b border-outline-variant/30 py-4 text-xl font-headline focus:outline-none focus:border-primary transition-all placeholder:text-on-surface/50"
                  placeholder="Email Address*"
                  required
                />
              </div>
            </div>

            <div className="relative group">
              <textarea 
                rows={4}
                className="w-full bg-transparent border-b border-outline-variant/30 py-4 text-xl font-headline focus:outline-none focus:border-primary transition-all resize-none placeholder:text-on-surface/50"
                placeholder="Brief project description..."
              />
            </div>

            <button className="w-full btn-primary group/submit py-8 rounded-2xl flex items-center justify-between px-10 relative overflow-hidden transition-all hover:shadow-[0_20px_50px_rgba(242,202,80,0.2)]">
              <span className="text-xl font-headline font-bold uppercase tracking-widest relative z-10">Commission Vision</span>
              <div className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center relative z-10 group-hover/submit:bg-black/20 transition-all">
                <Send size={20} className="group-hover/submit:translate-x-1 group-hover/submit:-translate-y-1 transition-transform" />
              </div>
              <div className="absolute inset-0 bg-secondary translate-y-full group-hover/submit:translate-y-0 transition-transform duration-500 ease-[0.22, 1, 0.36, 1]" />
            </button>
            <p className="text-center text-on-surface/30 text-[0.65rem] font-label uppercase tracking-widest">Typical response time: 24-48 hours</p>
          </form>
        </motion.div>
      </section>

      {/* 3. GLOBAL REACH (SUBTLE) */}
      <section className="mt-40 px-6 md:px-12 max-w-[1920px] mx-auto text-center">
         <motion.div {...fadeInUp} className="opacity-20 hover:opacity-50 transition-opacity duration-1000 grayscale hover:grayscale-0">
           <img 
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop" 
              alt="Global Network" 
              className="w-full h-[500px] object-cover rounded-[4rem] filter contrast-125"
              referrerPolicy="no-referrer"
           />
           <div className="mt-12 flex flex-wrap justify-center gap-12 text-xs font-label uppercase tracking-[0.5em] text-on-surface/60">
             <span>New York</span>
             <span>London</span>
             <span>Dubai</span>
             <span>Singapore</span>
             <span>Tokyo</span>
           </div>
         </motion.div>
      </section>
    </div>
  );
}
