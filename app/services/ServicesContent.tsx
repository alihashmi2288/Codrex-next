'use client';

import { motion } from 'motion/react';
import { ShieldCheck, Palette, Briefcase, Film, Video, Smartphone, Globe, Share2, Search, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    id: "trademark-registration",
    icon: ShieldCheck,
    title: "Trademark Registration",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop",
    description: "Protect your brand's unique identity with comprehensive legal support. We handle the complexities of trademark filing, ensuring your intellectual property is secured globally.",
    features: ["Global Search", "Legal Documentation", "Filing Support", "Brand Protection"],
    path: "/services/legal-formation"
  },
  {
    id: "logo-graphic-design",
    icon: Palette,
    title: "Logo/Graphic Design",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1200&auto=format&fit=crop",
    description: "Premium visual identities that command authority. Our designs are rooted in strategy, ensuring your brand resonates with your audience across every touchpoint.",
    features: ["Custom Logo Design", "Brand Style Guides", "Marketing Collateral", "Social Media Kits"],
    path: "/services/branding"
  },
  {
    id: "llc-formation",
    icon: Briefcase,
    title: "LLC Formation",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1200&auto=format&fit=crop",
    description: "Seamless business entity registration. We guide you through the process of forming an LLC, setting a solid legal foundation for your growing enterprise.",
    features: ["Structural Planning", "Legal Compliance", "Documentation Setup", "Operating Agreements"],
    path: "/services/legal-formation"
  },
  {
    id: "2d-3d-animation",
    icon: Film,
    title: "2D & 3D Animation",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1200&auto=format&fit=crop",
    description: "Immersive motion graphics that bring your vision to life. From character animation to complex 3D renders, we create cinematic experiences that captivate.",
    features: ["Character Animation", "Explainer Videos", "3D Product Renders", "Visual Effects"],
    path: "/services/animation"
  },
  {
    id: "video-editing",
    icon: Video,
    title: "Video Editing",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop",
    description: "High-end post-production for modern brands. We transform raw footage into cinematic masterpieces with precision editing, color grading, and sound design.",
    features: ["Storyboarding", "Color Grading", "Sound Design", "Cinematic Transitions"],
    path: "/services/video-editing"
  },
  {
    id: "mobile-app",
    icon: Smartphone,
    title: "Mobile App",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop",
    description: "Custom native iOS and Android experiences. We build high-performance applications that provide exceptional user journeys across all platforms.",
    features: ["UX/UI Design", "React Native/Flutter", "Backend Integration", "Store Deployment"],
    path: "/services/mobile-apps"
  },
  {
    id: "website-design-dev",
    icon: Globe,
    title: "Website Design & Dev",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1200&auto=format&fit=crop",
    description: "High-performance digital platforms. We combine stunning aesthetic vision with technical precision to build websites that dominate the digital landscape.",
    features: ["Responsive Design", "Performance Tuning", "Custom CMS", "E-commerce Solutions"],
    path: "/services/web-development"
  },
  {
    id: "social-media-marketing",
    icon: Share2,
    title: "Social Media Management",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1200&auto=format&fit=crop",
    description: "Strategic growth across major platforms. We manage your presence, curate content, and build communities that turn followers into brand advocates.",
    features: ["Content Strategy", "Community Management", "Analytics Tracking", "Paid Advertising"],
    path: "/services/marketing"
  },
  {
    id: "seo-ppc-campaign",
    icon: Search,
    title: "SEO (PPC Campaign)",
    image: "https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?q=80&w=1200&auto=format&fit=crop",
    description: "Data-driven search engine dominance. We use strategic search engine optimization and targeted PPC campaigns to drive high-intent traffic to your brand.",
    features: ["Keyword Research", "On-page Optimization", "Link Building", "Performance Ads"],
    path: "/services/seo-optimization"
  }
];

export default function ServicesContent() {
  return (
    <div className="pt-32 pb-20 overflow-hidden">
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto mb-32 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl relative z-10"
        >
          <span className="text-secondary font-label uppercase tracking-[0.4em] text-xs mb-6 block font-bold">
            Our Expertise
          </span>
          <h1 className="text-6xl md:text-8xl font-headline font-bold leading-[0.9] tracking-tighter text-on-surface mb-12 uppercase">
            CRAFTING <br />
            <span className="text-primary italic">DIGITAL LEGACIES.</span>
          </h1>
          <p className="text-on-surface/40 font-body text-xl leading-relaxed max-w-2xl border-l-2 border-primary/20 pl-8">
            We offer a curated suite of services designed for brands that demand excellence. Our approach combines technical precision with artistic vision to help you dominate your digital landscape.
          </p>
        </motion.div>
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[120px] -z-10 rounded-full" />
      </section>

      <section className="px-6 md:px-12 max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            id={service.id}
            className="group relative bg-surface-container rounded-3xl overflow-hidden glass-edge scroll-mt-32 flex flex-col h-full border border-outline-variant/10 hover:border-primary/30 transition-all duration-700"
          >
            {/* Image Section */}
            <div className="h-64 relative overflow-hidden">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-1 grayscale group-hover:grayscale-0 opacity-60 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent opacity-100" />
              <div className="absolute top-6 left-6 w-12 h-12 bg-primary/20 backdrop-blur-md rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all duration-500">
                <service.icon size={24} />
              </div>
            </div>

            {/* Content Section */}
            <div className="px-10 pb-10 flex-grow flex flex-col">
              <h2 className="text-3xl font-headline font-bold mb-4 uppercase tracking-tight group-hover:text-primary transition-colors">{service.title}</h2>
              <p className="text-on-surface/40 font-body text-sm leading-relaxed mb-8 flex-grow">
                {service.description}
              </p>
              
              <ul className="space-y-3 mb-8 pt-6 border-t border-outline-variant/10">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-[0.65rem] font-bold uppercase tracking-widest text-on-surface/30 group-hover:text-on-surface/60 transition-colors">
                    <div className="w-1 h-1 bg-secondary rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link 
                href={service.path} 
                className="btn-primary py-4 rounded-xl flex items-center justify-center gap-2 group/btn relative overflow-hidden"
              >
                <span className="relative z-10 font-bold uppercase tracking-widest text-xs">Explore Service</span>
                <ArrowRight size={18} className="relative z-10 group-hover/btn:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-secondary/30 translate-x-full group-hover/btn:translate-x-0 transition-transform duration-500" />
              </Link>
            </div>
          </motion.div>
        ))}
      </section>

      <section className="py-32 px-6 md:px-12 max-w-[1920px] mx-auto mt-32 bg-surface-container-low rounded-3xl glass-edge overflow-hidden relative">
        {/* Glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-secondary/5 blur-[100px] rounded-full" />
        
        <div className="text-center max-w-4xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-7xl font-headline font-bold tracking-tighter mb-8 leading-[0.9] uppercase">
            Ready to <span className="text-primary">elevate</span> your <br /> digital presence?
          </h2>
          <p className="text-on-surface/40 font-body text-lg leading-relaxed mb-12 max-w-2xl mx-auto italic border-l-2 border-primary/20 px-8">
            Let's collaborate to build something extraordinary. Our team is ready to bring your vision to life with surgical precision and a luxury aesthetic.
          </p>
          <div className="flex flex-wrap gap-6 justify-center">
             <button className="btn-primary px-12 py-4 text-sm hover:scale-105 active:scale-95">
                Start Your Commission
             </button>
             <button className="px-12 py-4 border border-outline-variant/30 text-on-surface rounded-lg font-label uppercase tracking-widest text-[0.7rem] font-bold hover:bg-surface-container-high transition-all">
                View Portfolio
             </button>
          </div>
        </div>
      </section>
    </div>
  );
}
