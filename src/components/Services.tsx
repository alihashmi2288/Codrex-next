'use client';

import { motion } from 'motion/react';
import { ShieldCheck, Palette, Briefcase, Film, Video, Smartphone, Globe, Share2, Search } from 'lucide-react';

const services = [
  {
    icon: ShieldCheck,
    title: "Trademark Registration",
    description: "Protect your brand's unique identity with comprehensive global search and legal filing."
  },
  {
    icon: Palette,
    title: "Logo/Graphic Design",
    description: "Premium visual identities and marketing collateral that command authority."
  },
  {
    icon: Briefcase,
    title: "LLC Formation",
    description: "Seamless business entity registration and operational documentation setup."
  },
  {
    icon: Film,
    title: "2D & 3D Animation",
    description: "Immersive motion graphics and CGI that bring your brand to life."
  },
  {
    icon: Video,
    title: "Video Editing",
    description: "High-end post-production and cinematic storytelling for modern brands."
  },
  {
    icon: Smartphone,
    title: "Mobile App",
    description: "Custom native iOS and Android experiences built for performance."
  },
  {
    icon: Globe,
    title: "Website Design & Dev",
    description: "High-performance digital platforms with stunning design and seamless functionality."
  },
  {
    icon: Share2,
    title: "Social Media Management",
    description: "Strategic growth and community management across all major social platforms."
  },
  {
    icon: Search,
    title: "SEO (PPC Campaign)",
    description: "Data-driven search engine dominance through organic and paid strategies."
  }
];

export default function Services() {
  return (
    <section className="py-32 px-6 md:px-12 max-w-[1920px] mx-auto">
      <div className="mb-20">
        <span className="text-secondary font-label uppercase tracking-[0.4em] text-xs mb-4 block">
          Our Expertise
        </span>
        <h2 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter">
          Comprehensive <span className="text-primary">Digital Solutions.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="p-10 bg-surface-container rounded-xl glass-edge hover:bg-surface-container-high transition-all group"
          >
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-on-primary transition-all">
              <service.icon className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-headline font-bold mb-4">{service.title}</h3>
            <p className="text-on-surface/60 font-body leading-relaxed">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
