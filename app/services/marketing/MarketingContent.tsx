'use client';

import { motion } from 'motion/react';
import { ArrowRight, TrendingUp, Users, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import Pricing from '@/src/components/Pricing';

export default function MarketingContent() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8 }
  };

  const marketingServices = [
    { title: "Content Strategy", icon: TrendingUp, desc: "Curated, high-end content roadmaps designed to scale your reach." },
    { title: "Community Management", icon: Users, desc: "Engaging your audience with an authoritative, unified brand voice." },
    { title: "Analytics & Growth", icon: TrendingUp, desc: "Data-driven performance tracking to optimize every interaction." },
    { title: "Paid Social Advertising", icon: MessageSquare, desc: "Aggressive target-driven campaigns on Meta, LinkedIn, and more." }
  ];

  return (
    <div className="pt-32 pb-20 bg-background text-on-surface">
      {/* 1. HERO SECTION */}
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto text-center mb-32 relative">
        <motion.div {...fadeInUp} className="relative z-10">
          <span className="text-secondary font-label uppercase tracking-[0.4em] text-xs mb-4 block font-bold">
            Social Authority
          </span>
          <h2 className="text-xl md:text-2xl font-headline font-bold text-on-surface/40 mb-2 tracking-[0.3em] uppercase">
            CODREX
          </h2>
          <h1 className="text-5xl md:text-9xl font-headline font-bold text-on-surface mb-8 leading-[0.85] tracking-tighter uppercase relative">
            SOCIAL MEDIA <br /> <span className="text-primary italic">MARKETING.</span>
          </h1>
          <div className="flex justify-center mt-12">
            <Link href="/contact" className="glass-pill flex items-center gap-3 group text-sm px-10 py-4 border-primary/20 text-primary hover:shadow-[0_0_30px_rgba(242,202,80,0.2)] bg-primary/5 hover:bg-primary/10 transition-all cursor-pointer rounded-full font-bold uppercase tracking-widest">
              Grow Your Presence
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/10 blur-[150px] rounded-full -z-10" />
      </section>

      {/* 2. INTRO BLOCK */}
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-40">
        <motion.div {...fadeInUp}>
          <h2 className="text-4xl md:text-6xl font-headline font-bold mb-8 text-on-surface uppercase leading-[1.1] tracking-tight">
            STRATEGIC <span className="text-secondary italic">DIGITAL GROWTH.</span>
          </h2>
          <p className="text-on-surface/40 font-body text-xl leading-relaxed mb-8 border-l-2 border-secondary/20 pl-8">
            Strategic growth across major platforms. We manage your presence, curate content, and build communities that turn followers into authoritative brand advocates.
          </p>
          <div className="flex gap-4">
             <div className="h-12 w-1 bg-primary/30" />
             <p className="text-on-surface/60 font-body text-lg leading-relaxed">
               Our marketing experts utilize premium aesthetics and algorithmic mastery to ensure your brand commands attention in high-stakes social environments.
             </p>
          </div>
        </motion.div>
        <motion.div {...fadeInUp} className="relative group overflow-hidden rounded-3xl border border-outline-variant/10 shadow-2xl">
           <img 
              src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1200&auto=format&fit=crop" 
              alt="Elite Social Marketing" 
              className="w-full h-[600px] object-cover transition-transform duration-1000 group-hover:scale-105 contrast-125 brightness-75"
              referrerPolicy="no-referrer"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
           <div className="absolute bottom-10 left-10">
              <span className="text-primary font-label text-xs uppercase tracking-[0.5em] font-bold">The Social Feed</span>
           </div>
        </motion.div>
      </section>

      {/* 3. GRID SERVICES */}
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto mb-40">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {marketingServices.map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 bg-surface-container rounded-3xl glass-edge border border-outline-variant/10 hover:border-primary/30 group transition-all"
              >
                <s.icon className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-headline font-bold mb-4 uppercase">{s.title}</h3>
                <p className="text-on-surface/40 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
         </div>
      </section>

      {/* 4. PRICING SECTION */}
      <Pricing category="Social Media" />

      {/* 5. CTA */}
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto mb-20">
         <div className="bg-surface-container-high py-24 px-12 rounded-3xl text-center relative overflow-hidden glass-edge border border-outline-variant/20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full" />
            <h2 className="text-4xl md:text-7xl font-headline font-bold uppercase mb-8 leading-[0.9]">
              TELL YOUR <br/> <span className="text-secondary">STORY.</span>
            </h2>
            <Link href="/contact" className="btn-primary px-12 py-4 mt-8 inline-block">
              BOOK A STRATEGIST
            </Link>
         </div>
      </section>
    </div>
  );
}
