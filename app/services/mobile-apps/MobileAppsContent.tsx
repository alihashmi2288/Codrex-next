'use client';

import { motion } from 'motion/react';
import { CheckCircle2, MapPin, ArrowRight, Globe } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import Link from 'next/link';
import Pricing from '@/src/components/Pricing';
import { SVGProps } from 'react';

const GlobeIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    <path d="M2 12h20" />
  </svg>
)

export default function MobileAppsContent() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8 }
  };

  const processSteps = [
    { title: "Discovery & Planning", desc: "We begin by grasping the vision formatting exactly tailored logic matching your user matrix." },
    { title: "Wireframing & Design", desc: "Mapping UX user journeys and pixel-perfect high-fidelity interface design." },
    { title: "Development", desc: "Constructing scalable code architecture frameworks for performance and velocity." },
    { title: "Testing", desc: "Quality Assurance across mobile devices verifying integrity." },
    { title: "Launch & Support", desc: "Deploying your application to the iOS/Android stores with ongoing premium support." }
  ];

  return (
    <div className="pt-32 pb-20 bg-background text-on-surface">
      {/* 1. HERO SECTION */}
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto text-center mb-32 relative">
        <motion.div {...fadeInUp} className="relative z-10">
          <span className="text-secondary font-label uppercase tracking-[0.4em] text-xs mb-4 block font-bold">
            Next-Gen Mobility
          </span>
          <h2 className="text-xl md:text-2xl font-headline font-bold text-on-surface/40 mb-2 tracking-[0.3em] uppercase">
            CODREX
          </h2>
          <h1 className="text-5xl md:text-9xl font-headline font-bold text-on-surface mb-8 leading-[0.85] tracking-tighter uppercase relative">
            MOBILE <br /> <span className="text-primary italic">APPLICATIONS.</span>
          </h1>
          <div className="flex justify-center mt-12">
            <button className="glass-pill flex items-center gap-3 group text-sm px-10 py-4 border-primary/20 text-primary hover:shadow-[0_0_30px_rgba(242,202,80,0.2)] bg-primary/5 hover:bg-primary/10 transition-all cursor-pointer rounded-full font-bold uppercase tracking-widest">
              Book Strategy Call
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-secondary/10 blur-[150px] rounded-full -z-10" />
      </section>

      {/* 2. INTRO BLOCK */}
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-40">
        <motion.div {...fadeInUp}>
          <h2 className="text-4xl md:text-6xl font-headline font-bold mb-8 text-on-surface uppercase leading-[1.1] tracking-tight">
            CRAFTING <span className="text-secondary italic">NATIVE EXCELLENCE.</span>
          </h2>
          <p className="text-on-surface/40 font-body text-xl leading-relaxed mb-8 border-l-2 border-secondary/20 pl-8">
            Bringing ideas to powerful mobile experiences. CODREX creates specialized mobile application development covering iOS and Android requirements to increase integration and deliver conceptual products.
          </p>
          <div className="flex gap-4">
             <div className="h-12 w-1 bg-primary/30" />
             <p className="text-on-surface/60 font-body text-lg leading-relaxed">
               Our expert team constructs authoritative environments utilizing cutting-edge cross-platform solutions so your application is well-positioned for aggressive consumer engagement.
             </p>
          </div>
        </motion.div>
        <motion.div {...fadeInUp} className="relative group overflow-hidden rounded-3xl border border-outline-variant/10 shadow-2xl">
           <img 
              src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop" 
              alt="Elite App Design" 
              className="w-full h-[600px] object-cover transition-transform duration-1000 group-hover:scale-105 contrast-125 brightness-75"
              referrerPolicy="no-referrer"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
           <div className="absolute bottom-10 left-10">
              <span className="text-secondary font-label text-xs uppercase tracking-[0.5em] font-bold">iOS & Android Natives</span>
           </div>
        </motion.div>
      </section>

      {/* 3. REASONS TO PARTNER */}
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-32 bg-surface-container-low p-12 rounded-3xl glass-edge">
        <motion.div {...fadeInUp} className="order-2 md:order-1 relative overflow-hidden rounded-2xl h-[500px]">
           <img 
              src="https://images.unsplash.com/photo-1542385151-efd9000785a0?q=80&w=1200&auto=format&fit=crop" 
              alt="Developer Working" 
              className="w-full h-full object-cover grayscale opacity-80 hover:opacity-100 transition-opacity duration-500 hover:scale-105"
              referrerPolicy="no-referrer"
           />
        </motion.div>
        <motion.div {...fadeInUp} className="order-1 md:order-2 px-4">
          <h2 className="text-3xl md:text-5xl font-headline font-bold mb-8 text-on-surface uppercase">
            REASONS TO <span className="text-secondary">PARTNER</span> WITH CODREX
          </h2>
          <p className="text-on-surface/60 font-body text-base leading-relaxed mb-8">
            The distinct mobile ecosystem continues to evolve. Our unified architectural approach grants your software unparalleled technical autonomy. 
          </p>
          <ul className="space-y-4">
             {[
               "Custom-built solutions — We develop applications tailored explicitly to your unique business logic.",
               "Omnichannel deployment — iOS and Android dominance.",
               "Performance frameworks — Fluid technologies matching consumer interaction standards.",
               "Luxury UI/UX Design — Impact-driven visual executions mirroring enterprise aesthetics.",
               "Post-Launch Maintenance — Committed lifecycle care for updates, security scaling, and infrastructure support."
             ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 hover:-translate-y-1 transition-transform cursor-default">
                   <div className="bg-secondary/10 p-1 rounded mt-1">
                     <CheckCircle2 className="text-secondary shrink-0" size={16} />
                   </div>
                   <span className="text-on-surface/80 font-body text-sm leading-relaxed">{item}</span>
                </li>
             ))}
          </ul>
        </motion.div>
      </section>

      {/* 4. OUR APPLICATION DEVELOPMENT SERVICES */}
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto mb-32 max-w-5xl">
        <div className="text-center mb-16">
           <h2 className="text-3xl md:text-5xl font-headline font-bold uppercase">
             OUR <span className="text-secondary">APPLICATION DEVELOPMENT</span> SERVICES
           </h2>
        </div>
        <div className="space-y-6">
           {[
             { title: "iOS Mobile App Development", desc: "Our approach strictly adheres to iOS design philosophy yielding natively performant apps rendering perfectly across Apple ecosystems." },
             { title: "Android App Development", desc: "Deploy seamlessly formatted Android ecosystems capturing large-scale consumer markets with unhindered technical fluidity." },
             { title: "Cross-Platform Development", desc: "Optimize your presence via single-codebase derivations offering cost-efficient architecture without sacrificing quality parameters." },
             { title: "Enterprise Mobile Apps", desc: "High-level internal workforce applications delivering comprehensive process utility integrated with legacy operational endpoints." },
             { title: "UI/UX Design for Apps", desc: "Intuitive mechanics engineered fundamentally around human-centric usage ensuring uncompromised digital experiences." }
           ].map((sol, idx) => (
             <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-surface-container border border-outline-variant/20 p-8 rounded-xl hover:border-secondary/50 hover:bg-surface-container-high transition-all group"
             >
                <h3 className="text-on-surface font-headline font-bold mb-3 group-hover:text-secondary transition-colors text-xl uppercase tracking-wider">{sol.title}</h3>
                <p className="text-on-surface/50 font-body text-base leading-relaxed">{sol.desc}</p>
             </motion.div>
           ))}
        </div>
      </section>

      {/* 5. WHERE WE WORK */}
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto mb-32">
        <div className="bg-surface-container-low rounded-3xl p-12 glass-edge grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp} className="flex justify-center items-center">
               <div className="w-64 h-64 rounded-full bg-gradient-to-tr from-primary/20 via-primary/5 to-transparent flex items-center justify-center animate-pulse border border-primary/20 shadow-[0_0_50px_rgba(242,202,80,0.1)]">
                 <GlobeIcon className="w-32 h-32 text-primary opacity-50" />
               </div>
            </motion.div>
            <motion.div {...fadeInUp}>
               <h2 className="text-3xl md:text-5xl font-headline font-bold mb-6 text-on-surface uppercase">
                 WHERE <span className="text-secondary">WE WORK</span>
               </h2>
               <p className="text-on-surface/60 font-body mb-6 text-sm">
                 We operate across tier-one tech hubs globally delivering apps to global scale:
               </p>
               <ul className="space-y-4 mb-8">
                 {[
                   "Mobile application development in Dallas, TX",
                   "Mobile app developers in Austin",
                   "Mobile app development in London",
                   "Mobile application development in San Francisco",
                   "Mobile app development company in Houston",
                   "Mobile app development in New Jersey"
                 ].map((loc, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-on-surface/80 hover:text-primary transition-colors cursor-default">
                       <MapPin className="text-secondary shrink-0" size={16} />
                       {loc}
                    </li>
                 ))}
               </ul>
               <p className="text-on-surface/50 font-body text-xs italic">We break demographic boundaries. Our systems are fully equipped to create impact anywhere.</p>
            </motion.div>
        </div>
      </section>

      {/* 6. OUR MOBILE APP DEVELOPMENT PROCESS */}
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto mb-32">
        <div className="text-center mb-16">
           <h2 className="text-4xl md:text-6xl font-headline font-bold uppercase">
             OUR <span className="text-secondary">MOBILE APP DEVELOPMENT</span> PROCESS
           </h2>
           <p className="text-on-surface/50 mt-4 max-w-2xl mx-auto font-body">We follow a strict pipeline executing your software across robust logical intervals.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-6 relative max-w-5xl mx-auto">
          {processSteps.map((step, idx) => (
            <motion.div 
               key={idx}
               {...fadeInUp}
               transition={{ duration: 0.5, delay: idx * 0.15 }}
               className="w-full md:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-1.5rem)] bg-surface-container rounded-2xl p-8 glass-edge relative group hover:bg-surface-container-high transition-all flex flex-col hover:-translate-y-2 border border-outline-variant/20 hover:border-secondary/50 text-center"
            >
               <h3 className="text-on-surface group-hover:text-secondary transition-colors font-headline font-bold text-lg mb-4 uppercase border-b border-outline-variant/20 pb-4">{step.title}</h3>
               <p className="text-on-surface/60 font-body text-xs leading-loose">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 7. TRUST BADGES */}
      <section className="border-y border-outline-variant/20 bg-surface-container-highest py-12 mb-32 overflow-hidden flex flex-wrap justify-center gap-8 md:gap-16 px-6">
         {['Forbes', 'Gartner', 'TechCrunch', 'AppFutura', 'Clutch'].map((item) => (
            <div key={item} className="h-16 flex items-center justify-center opacity-30 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-default">
               <span className="text-on-surface font-headline text-2xl md:text-3xl font-bold tracking-tighter uppercase">{item}</span>
            </div>
         ))}
      </section>

      {/* 9. PRICING SECTION */}
      <Pricing category="Mobile App" />

      {/* 10. CTA FOOTER SECTION */}
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto mb-10">
         <div className="bg-gradient-to-br from-surface-container-highest via-surface-container to-background border border-outline-variant/30 py-24 px-12 rounded-3xl text-center flex flex-col justify-center items-center relative overflow-hidden">
            {/* Glow effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />
            
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold uppercase mb-8 relative z-10 leading-[0.9]">
              EXPAND YOUR BUSINESS WITH <br/> CODREX <span className="text-secondary">DESIGNS</span>
            </h2>
            <div className="relative z-10 flex border-t border-outline-variant/20 w-full pt-16 flex-col justify-center items-center mt-12 gap-6">
               <h3 className="text-2xl md:text-4xl font-headline font-bold uppercase text-on-surface">
                 LET'S BUILD THE NEXT BIG <br/> THING <span className="text-secondary">TOGETHER</span>
               </h3>
               <Link href="/contact" className="btn-primary px-12 py-4 text-sm mt-4 hover:shadow-[0_0_30px_rgba(242,202,80,0.5)]">
                 START YOUR PROJECT
               </Link>
            </div>
         </div>
      </section>
    </div>
  );
}
