import { ArrowRight, Instagram, Twitter, Linkedin, Github } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background w-full py-24 px-6 md:px-12 border-t border-outline-variant/10 relative overflow-hidden">
      {/* Decorative Gradient Glow */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 max-w-[1920px] mx-auto relative z-10">
        {/* Brand Column */}
        <div className="col-span-1 lg:col-span-1">
          <Link href="/" className="inline-block mb-8 group">
            <div className="relative h-20 w-auto flex items-center transition-all duration-500">
              <img 
                src="/assets/coderexlogo (1).png" 
                alt="CODREX" 
                className="h-full w-auto object-contain brightness-110 drop-shadow-[0_0_15px_rgba(242,202,80,0.3)] group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </Link>
          <p className="text-on-surface/50 font-body text-base leading-relaxed mb-10 max-w-xs italic border-l border-primary/20 pl-6">
            Architecting the future of the luxury web through editorial precision and surgical design.
          </p>
          <div className="flex gap-4">
            {[Instagram, Twitter, Linkedin, Github].map((Icon, idx) => (
              <a key={idx} href="#" className="w-10 h-10 rounded-full border border-outline-variant/20 flex items-center justify-center text-on-surface/40 hover:text-primary hover:border-primary/50 transition-all bg-surface-container-low/50">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Navigation Column */}
        <div>
          <h4 className="text-on-surface font-label uppercase tracking-[0.3em] text-[0.65rem] mb-8 font-bold border-b border-primary/10 pb-4 inline-block">Atelier Navigation</h4>
          <ul className="space-y-4 font-body text-sm font-medium">
            {[
              { label: "Home Base", path: "/" },
              { label: "Our Story", path: "/about" },
              { label: "The Portfolio", path: "/portfolio" },
              { label: "Prestige Packages", path: "/packages" },
              { label: "Project Inquiry", path: "/contact" }
            ].map((link) => (
              <li key={link.path}>
                <Link href={link.path} className="text-on-surface/40 hover:text-primary transition-all flex items-center gap-2 group/link">
                  <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all text-secondary" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services Column */}
        <div className="lg:col-span-1">
          <h4 className="text-on-surface font-label uppercase tracking-[0.3em] text-[0.65rem] mb-8 font-bold border-b border-primary/10 pb-4 inline-block">Core Capabilities</h4>
          <div className="grid grid-cols-1 gap-4 font-body text-sm font-medium">
             {[
               "Web Design & Development",
               "Mobile App Engineering",
               "SEO & Organic Authority",
               "Prestige Branding",
               "2D & 3D Animation",
               "Premium Video Editing",
               "LLC & Trademark Strategy",
               "Social Architecture",
               "Digital Legal Solutions"
             ].map((service) => (
               <div key={service} className="text-on-surface/40 hover:text-secondary cursor-default transition-all flex items-center gap-2 group/service">
                 <div className="w-1.5 h-1.5 rounded-full bg-outline-variant group-hover/service:bg-secondary transition-colors" />
                 {service}
               </div>
             ))}
          </div>
        </div>

        {/* Contact/Studio Column */}
        <div>
          <h4 className="text-on-surface font-label uppercase tracking-[0.3em] text-[0.65rem] mb-8 font-bold border-b border-primary/10 pb-4 inline-block">Studio Contact</h4>
          <ul className="space-y-6 font-body text-sm">
            <li>
              <span className="block text-[0.65rem] text-primary font-bold uppercase tracking-widest mb-1">Direct Line</span>
              <a href="mailto:info@thecodrex.com" className="text-on-surface/80 hover:text-primary transition-colors text-lg font-headline">info@thecodrex.com</a>
            </li>
            <li>
              <span className="block text-[0.65rem] text-primary font-bold uppercase tracking-widest mb-1">Global Presence</span>
              <span className="text-on-surface/60 leading-relaxed italic">Operating primarily in the digital first landscape with absolute global reach.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Legal & Final Signature */}
      <div className="max-w-[1920px] mx-auto mt-24 pt-10 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-4">
          <div className="w-6 h-px bg-primary/30" />
          <p className="text-on-surface/40 font-body text-xs tracking-wide">
            © {currentYear} <span className="text-primary font-bold">CODREX</span>. Crafted for the prestigious digital atelier.
          </p>
        </div>
        
        <div className="flex gap-10 font-label text-[0.7rem] uppercase tracking-[0.2em] font-bold text-on-surface/30">
          <a href="#" className="hover:text-primary transition-colors">Privacy Protocal</a>
          <a href="#" className="hover:text-primary transition-colors">Client Agreements</a>
        </div>
      </div>
    </footer>
  );
}
