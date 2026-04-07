'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  size: 'large' | 'medium' | 'wide' | 'small';
}

const categories = ["All", "Web", "App", "Logo", "Branding", "Animation", "Merchandise"];

const projects: Project[] = [
  // Web
  { id: 1, title: "Lumina Digital", category: "Web", image: "/portfolio/web_design_01_1775506659949.png", size: 'medium' },
  { id: 2, title: "Nexus E-com", category: "Web", image: "/portfolio/web_design_02_1775506675731.png", size: 'medium' },
  { id: 3, title: "Aura Portfolio", category: "Web", image: "/portfolio/web_design_03_1775506838715.png", size: 'medium' },
  // App
  { id: 4, title: "FitPulse AI", category: "App", image: "/portfolio/app_design_01_1775506692974.png", size: 'medium' },
  { id: 5, title: "FinFlow", category: "App", image: "/portfolio/app_design_02_1775506710084.png", size: 'medium' },
  { id: 6, title: "ZenSpace", category: "App", image: "/portfolio/app_design_03_1775506854477.png", size: 'medium' },
  // Logo
  { id: 7, title: "Onyx Tech", category: "Logo", image: "/portfolio/logo_design_01_1775506723713.png", size: 'medium' },
  { id: 8, title: "Nova Creative", category: "Logo", image: "/portfolio/logo_design_02_1775506739892.png", size: 'medium' },
  { id: 9, title: "Elite Estates", category: "Logo", image: "/portfolio/logo_design_03_1775506868800.png", size: 'medium' },
  // Animation
  { id: 10, title: "Cyber Glitch", category: "Animation", image: "/portfolio/anim_01_1775506759615.png", size: 'medium' },
  { id: 11, title: "Fluid Motion", category: "Animation", image: "/portfolio/anim_02_1775506776701.png", size: 'medium' },
  { id: 12, title: "Gravity Rise", category: "Animation", image: "/portfolio/anim_03_1775506883656.png", size: 'medium' },
  // Branding
  { id: 13, title: "Muted Luxury", category: "Branding", image: "/portfolio/brand_01_1775506789547.png", size: 'medium' },
  { id: 14, title: "Gold Essence", category: "Branding", image: "/portfolio/brand_02_1775506804833.png", size: 'medium' },
  { id: 15, title: "Dark Roast", category: "Branding", image: "/portfolio/brand_03_1775506899066.png", size: 'medium' },
  // Social
  { id: 16, title: "Elevate Social", category: "Branding", image: "/portfolio/social_01_1775506818951.png", size: 'medium' },
  // SEO/Other
  { id: 17, title: "Rank Master", category: "Merchandise", image: "/portfolio/seo_01_1775506925339.png", size: 'medium' },
  { id: 18, title: "CODREX Box", category: "Merchandise", image: "/portfolio/brand_02_1775506804833.png", size: 'medium' },
];

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section ref={sectionRef} className="py-32 px-6 md:px-12 max-w-[1920px] mx-auto overflow-hidden">
      <div className="text-center mb-24">
        <motion.span 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0 }}
          className="text-primary font-label uppercase tracking-[0.5em] text-sm mb-6 block font-bold"
        >
          Portfolio
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-8xl font-headline font-bold tracking-tighter leading-[0.9]"
        >
          OUR RECENT <br />
          <span className="text-secondary italic">PROJECTS</span>
        </motion.h2>

        {/* Filter Navigation */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mt-16"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-8 py-3 rounded-full font-label uppercase tracking-widest text-[0.7rem] font-bold transition-all duration-500",
                activeCategory === cat 
                  ? "bg-gradient-to-r from-[#9d4edd] to-[#5a189a] text-white shadow-[0_0_20px_rgba(157,78,221,0.4)]" 
                  : "text-on-surface/50 hover:text-primary hover:bg-surface-container"
              )}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="group relative aspect-[3/4] overflow-hidden rounded-3xl bg-surface-container shadow-2xl transition-all duration-700 hover:-translate-y-2"
            >
              <img 
                src={project.image} 
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                <span className="text-secondary font-label uppercase text-[0.6rem] tracking-[0.3em] mb-2">{project.category}</span>
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-headline font-bold text-white leading-tight">{project.title}</h3>
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* View All Button */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-20 text-center"
      >
        <button className="btn-primary px-12 py-5 rounded-full group">
          <span className="relative z-10 font-bold uppercase tracking-widest text-[0.8rem]">Explore More Work</span>
          <div className="absolute inset-0 bg-secondary/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        </button>
      </motion.div>
    </section>
  );
}
