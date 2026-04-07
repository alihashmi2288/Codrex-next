'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ShieldCheck, Palette, Briefcase, Film, Video, Smartphone, Globe, Share2, Search, Phone, Menu, X } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import ContactModal from './ContactModal';

export default function Navbar() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Packages', href: '/packages' },
    { name: 'Contact', href: '/contact' },
  ];

  const services = [
    { name: 'Trademark Registration', icon: ShieldCheck, desc: 'Secure your brand assets.', href: '/services/legal-formation' },
    { name: 'Logo/Graphic Design', icon: Palette, desc: 'Premium visual identity systems.', href: '/services/branding' },
    { name: 'LLC Formation', icon: Briefcase, desc: 'Business entity registration.', href: '/services/legal-formation' },
    { name: '2D & 3D Animation', icon: Film, desc: 'Dynamic motion and CGI.', href: '/services/animation' },
    { name: 'Video Editing', icon: Video, desc: 'Cinematic post-production.', href: '/services/video-editing' },
    { name: 'Mobile App', icon: Smartphone, desc: 'Native iOS and Android apps.', href: '/services/mobile-apps' },
    { name: 'Website Design & Dev', icon: Globe, desc: 'High-performance web platforms.', href: '/services/web-development' },
    { name: 'Social Media Marketing', icon: Share2, desc: 'Strategic brand growth.', href: '/services/marketing' },
    { name: 'SEO (PPC Campaign)', icon: Search, desc: 'Search engine dominance.', href: '/services/seo-optimization' },
  ];

  return (
    <>
      <nav className="fixed top-4 left-4 right-4 lg:w-full max-w-[1400px] lg:left-1/2 lg:-translate-x-1/2 z-50 glass-nav border border-outline-variant/20 rounded-full shadow-2xl">
        <div className="flex justify-between items-center px-6 md:px-8 py-3 w-full">
          <Link href="/" className="flex items-center group ml-4">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="relative h-12 md:h-16 w-auto flex items-center justify-center transition-all duration-500"
            >
              <img 
                src="/assets/coderexlogo (1).png" 
                alt="CODREX" 
                className="h-full w-auto object-contain brightness-110 drop-shadow-[0_0_15px_rgba(242,202,80,0.3)] group-hover:drop-shadow-[0_0_25px_rgba(242,202,80,0.5)] transition-all duration-500"
              />
            </motion.div>
          </Link>
          
          <div className="hidden lg:flex items-center space-x-1 font-label uppercase tracking-widest text-[0.80rem] font-bold bg-surface-container-low border border-outline-variant/10 rounded-full p-1.5 shadow-inner">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "px-5 py-2.5 transition-all duration-300 rounded-full hover:text-primary",
                    isActive 
                      ? "bg-primary text-on-primary shadow-lg scale-105" 
                      : "text-on-surface/70"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Mega Menu Trigger */}
            <div 
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <div
                className={cn(
                  "px-6 py-2.5 transition-all duration-300 rounded-full hover:text-primary flex items-center gap-2 group cursor-pointer",
                  isServicesOpen ? "bg-surface-container-high text-primary" : "text-on-surface/70"
                )}
              >
                Services
                <ChevronDown size={14} className={cn("transition-transform duration-300", isServicesOpen && "rotate-180")} />
              </div>

              {/* Mega Menu Dropdown */}
              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[600px] bg-surface-container-low rounded-2xl border border-outline-variant/30 shadow-2xl p-6 glass-nav"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      {services.map((service, idx) => (
                        <Link 
                          key={idx} 
                          href={service.href}
                          className="flex items-start gap-4 p-3 rounded-xl hover:bg-surface-container transition-all duration-300 ease-out group/item focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-surface-container-low"
                        >
                        <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-primary group-hover/item:text-secondary group-hover/item:scale-110 transition-all border border-outline-variant/20">
                            <service.icon size={20} />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-on-surface mb-1">{service.name}</h4>
                          <p className="text-xs text-on-surface/50 font-body normal-case tracking-normal">{service.desc}</p>
                        </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <a href="tel:+17133642251" className="hidden xl:flex items-center gap-2 text-primary font-headline text-xs font-bold tracking-widest hover:text-secondary transition-colors">
              <Phone size={14} />
              +1 (713) 364-2251
            </a>
            <button 
              onClick={() => setIsContactModalOpen(true)}
              className="btn-primary rounded-full px-6 md:px-8 hidden sm:flex"
            >
              <span className="text-[0.7rem] uppercase font-bold tracking-widest">Get Started</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-on-surface hover:text-primary transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="lg:hidden overflow-hidden bg-surface-container-low border-t border-outline-variant/20 rounded-b-3xl"
            >
              <div className="px-6 py-8 space-y-6">
                <div className="flex flex-col space-y-4">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          "text-sm font-label uppercase tracking-widest font-bold px-4 py-2 rounded-xl transition-all",
                          isActive ? "bg-primary text-on-primary" : "text-on-surface/70 hover:text-primary hover:bg-surface-container"
                        )}
                      >
                        {link.name}
                      </Link>
                    );
                  })}
                </div>

                <div className="pt-6 border-t border-outline-variant/20">
                  <h3 className="text-[0.65rem] uppercase tracking-[0.3em] text-on-surface/40 font-bold mb-4 px-4">Our Services</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {services.map((service, idx) => (
                      <Link
                        key={idx}
                        href={service.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-container transition-all group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center text-primary group-hover:scale-110 transition-transform border border-outline-variant/10">
                          <service.icon size={16} />
                        </div>
                        <span className="text-xs font-bold text-on-surface/80">{service.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-6 flex flex-col gap-4">
                  <a href="tel:+17133642251" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-surface-container text-primary font-bold text-sm">
                    <Phone size={18} />
                    +1 (713) 364-2251
                  </a>
                  <button 
                    onClick={() => {
                      setIsContactModalOpen(true);
                      setIsMobileMenuOpen(false);
                    }}
                    className="btn-primary w-full py-4"
                  >
                    Get Started Now
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </>
  );
}
