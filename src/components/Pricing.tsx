'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, MessageCircle, ShoppingCart } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface Package {
  name: string;
  description: string;
  price: string;
  originalPrice: string;
  discount: string;
  features: string[];
}

interface CategoryData {
  [key: string]: Package[];
}

const packagesData: CategoryData = {
  "Website Design": [
    {
      name: "Startup Package",
      description: "Suitable for potential super-startups and brand revamps for companies",
      price: "299",
      originalPrice: "600",
      discount: "50% off!",
      features: ["FREE Google Friendly Sitemap", "Complete W3C Certified HTML", "48 to 72 hours TAT", "100% Satisfaction Guarantee", "100% Unique Design Guarantee", "100% Money Back Guarantee", "Mobile Responsive (+$99)", "CMS (+$149)"]
    },
    {
      name: "Professional Package",
      description: "Suitable for potential super-startups and brand revamps for companies",
      price: "599",
      originalPrice: "1200",
      discount: "50% off!",
      features: ["10 Unique Pages Website", "CMS / Admin Panel Support", "8 Stock images", "5 Banner Designs", "1 jQuery Slider Banner", "FREE Google Friendly Sitemap", "Complete W3C Certified HTML", "48 to 72 hours TAT"]
    },
    {
      name: "Elite Package",
      description: "Suitable for potential super-startups and brand revamps for companies",
      price: "999",
      originalPrice: "2000",
      discount: "50% off!",
      features: ["1 jQuery Slider Banner", "Complete W3C Certified HTML", "48 to 72 hours TAT", "Facebook Page Design", "Twitter Page Design", "YouTube Page Design", "Complete Deployment", "100% Satisfaction Guarantee"]
    },
    {
      name: "Custom WordPress",
      description: "Suitable for potential super-startups and brand revamps for companies",
      price: "1599",
      originalPrice: "3200",
      discount: "50% off!",
      features: ["15 to 20 Pages Website", "Custom Made, Interactive, Dynamic", "Custom WP", "1 jQuery Slider Banner", "Up to 10 Custom Made Banners", "10 Stock Images", "Unlimited Revisions", "100% Satisfaction"]
    },
    {
      name: "Custom PHP Website",
      description: "Suitable for potential super-startups and brand revamps for companies",
      price: "2499",
      originalPrice: "5000",
      discount: "50% off!",
      features: ["15 to 20 Pages Website", "Custom Made, Interactive, Dynamic", "Custom WP/PHP", "1 jQuery Slider Banner", "Up to 10 Custom Made Banners", "10 Stock Images", "Unlimited Revisions", "100% Satisfaction"]
    },
    {
      name: "Automated Portal",
      description: "Suitable for potential super-startups and brand revamps for companies",
      price: "4999",
      originalPrice: "10000",
      discount: "50% off!",
      features: ["Unlimited Page Website", "Custom CMS Development", "Unique Pages and UI Design", "Complete Custom Development", "Process Automation Tools", "Newsfeed Integration", "Social Media Plugins", "Up to 40 Stock images"]
    }
  ],
  "Logo Design": [
    {
      name: "Startup",
      description: "Suitable for potential Mid Sized and Enterprise companies.",
      price: "69",
      originalPrice: "138",
      discount: "50% off!",
      features: ["5 Custom Logo Design Concepts", "By 2 Designers", "UNLIMITED Revisions", "48 to 72 hours TAT", "Rush Delivery Available", "100% Satisfaction Guarantee", "100% Unique Design Guarantee", "100% Money Back Guarantee"]
    },
    {
      name: "Professional",
      description: "Suitable for potential Mid Sized and Enterprise companies.",
      price: "120",
      originalPrice: "240",
      discount: "50% off!",
      features: ["Unlimited Logo Design Concepts", "4 Dedicated Designers", "UNLIMITED Revisions", "FREE Business Card Design", "FREE Letterhead Design", "FREE Envelope Design", "Vector Formats (PSD, EPS, PNG)", "Rush Delivery Available"]
    },
    {
      name: "Elite",
      description: "Suitable for potential Mid Sized and Enterprise companies.",
      price: "150",
      originalPrice: "300",
      discount: "50% off!",
      features: ["FREE MS Word Letterhead", "FREE Email Signature", "All Final Files (AI, PSD, PNG)", "100% Satisfaction Guarantee", "100% Unique Design Guarantee", "100% Money Back Guarantee", "48 to 72 hours TAT"]
    },
    {
      name: "Business",
      description: "Suitable for potential Mid Sized and Enterprise companies.",
      price: "200",
      originalPrice: "400",
      discount: "50% off!",
      features: ["UNLIMITED Logo Design Concepts", "By 8 Award Winning Designers", "UNLIMITED Revisions", "2 Stationary Design Sets", "FREE Icon Design", "FREE MS Word Letterhead", "FREE Email Signature"]
    },
    {
      name: "Gold",
      description: "Suitable for potential Mid Sized and Enterprise companies.",
      price: "400",
      originalPrice: "800",
      discount: "50% off!",
      features: ["UNLIMITED Logo Design Concepts", "By 8 Award Winning Designers", "UNLIMITED Revisions", "2 Stationary Design Sets", "FREE Icon Design", "FREE MS Word Letterhead", "FREE Email Signature"]
    }
  ],
  "Video Animation": [
    {
      name: "Intro",
      description: "Suitable for potential Mid Sized and Enterprise companies.",
      price: "199",
      originalPrice: "399",
      discount: "50% off!",
      features: ["15s Duration - HD 1080", "Professional Script", "Storyboard", "Sample Themes", "Custom Characters & Graphics", "Animation Effects", "Voice-Over & Sound Effects", "Unlimited Revisions"]
    },
    {
      name: "Startup",
      description: "Suitable for potential Mid Sized and Enterprise companies.",
      price: "299",
      originalPrice: "599",
      discount: "50% off!",
      features: ["30s Duration - HD 1080", "Professional Script", "Storyboard", "Sample Themes", "Custom Characters & Graphics", "Animation Effects", "Voice-Over & Sound Effects", "Unlimited Revisions"]
    },
    {
      name: "Classic",
      description: "Suitable for potential Mid Sized and Enterprise companies.",
      price: "549",
      originalPrice: "1098",
      discount: "50% off!",
      features: ["60 Second Video - HD 1080", "Professional Script", "Sample Theme", "Storyboard", "Animation", "Voice-Over & Sound Effects", "5 weeks Delivery", "Unlimited Revisions"]
    },
    {
      name: "Premium",
      description: "Suitable for potential Mid Sized and Enterprise companies.",
      price: "799",
      originalPrice: "1498",
      discount: "50% off!",
      features: ["90 Second Video - HD 1080", "Professional Script", "Sample Theme", "Storyboard", "Animation", "Voice-Over & Sound Effects", "6 Weeks Delivery", "Unlimited Revisions"]
    },
    {
      name: "Deluxe",
      description: "Suitable for potential Mid Sized and Enterprise companies.",
      price: "999",
      originalPrice: "1998",
      discount: "50% off!",
      features: ["120 Second Video - HD 1080", "Professional Script", "Sample Theme", "Storyboard", "Animation", "Voice-Over & Sound Effects", "Unlimited Revisions"]
    }
  ],
  "SEO": [
    {
      name: "Identity",
      description: "Suitable for potential Mid Sized and Enterprise companies.",
      price: "849",
      originalPrice: "1698",
      discount: "50% off!",
      features: ["10 Keywords", "Guaranteed Ranking on Google", "Off-site Optimization", "On-site Optimization", "Link Building", "Social Bookmarking", "In-depth Site Analysis", "Content Duplicacy Check"]
    },
    {
      name: "Elite",
      description: "Suitable for potential Mid Sized and Enterprise companies.",
      price: "1549",
      originalPrice: "3098",
      discount: "50% off!",
      features: ["20 Keywords", "Guaranteed Ranking on Google", "Off-site Optimization", "On-site Optimization", "Link Building", "Social Bookmarking", "In-depth Site Analysis", "Content Duplicacy Check"]
    },
    {
      name: "Professional",
      description: "Suitable for potential Mid Sized and Enterprise companies.",
      price: "2149",
      originalPrice: "4298",
      discount: "50% off!",
      features: ["30 Keywords", "Guaranteed Ranking on Google", "Off-site Optimization", "On-site Optimization", "Link Building", "Social Bookmarking", "In-depth Site Analysis", "Content Duplicacy Check"]
    }
  ],
  "E-Commerce": [
    {
      name: "Beginners",
      description: "Suitable for potential Mid Sized and Enterprise companies.",
      price: "999",
      originalPrice: "1998",
      discount: "50% off!",
      features: ["Conceptual and Dynamic Website", "Content Management System (CMS)", "Mobile Responsive", "Easy Product Search", "Product Reviews", "Up To 100 Products", "Up To 7 Categories", "Full Shopping Cart Integration"]
    },
    {
      name: "Corporate",
      description: "Suitable for potential Mid Sized and Enterprise companies.",
      price: "1799",
      originalPrice: "3598",
      discount: "50% off!",
      features: ["Unlimited Unique Pages Website", "Conceptual and Dynamic Website", "Content Management System (CMS)", "Mobile Responsive", "Easy Product Search", "Product Reviews", "Unlimited Products", "Unlimited Categories"]
    },
    {
      name: "Elite",
      description: "Suitable for potential Mid Sized and Enterprise companies.",
      price: "3694",
      originalPrice: "7388",
      discount: "50% off!",
      features: ["T-Shirt Design (OR) Car Wrap", "Website", "E-Commerce Store Design", "Product Detail Page Design", "Unique Banner Slider", "Featured Products Showcase", "Full Shopping Cart Integration", "Unlimited Products"]
    },
    {
      name: "Automated",
      description: "Suitable for potential Mid Sized and Enterprise companies.",
      price: "7999",
      originalPrice: "15998",
      discount: "50% off!",
      features: ["Unlimited Page Website", "Custom CMS", "Unique Pages and UI Design", "Complete Custom Development", "Process Automation Tools", "Newsfeed Integration", "Social Media Plugins", "Up to 40 Stock images"]
    }
  ]
};

const categories = ["Website Design", "Logo Design", "Video Animation", "SEO", "E-Commerce", "Combo Package", "Content Writing"];

interface PricingProps {
  category?: string;
}

export default function Pricing({ category }: PricingProps) {
  const [activeCategory, setActiveCategory] = useState(category || "Website Design");
  const isEmbedded = !!category;

  const packagesData: CategoryData = {
    "Website Design": [
      {
        name: "Startup Package",
        description: "Suitable for potential super-startups and brand revamps for companies",
        price: "299",
        originalPrice: "600",
        discount: "50% off!",
        features: ["FREE Google Friendly Sitemap", "Complete W3C Certified HTML", "48 to 72 hours TAT", "100% Satisfaction Guarantee", "100% Unique Design Guarantee", "100% Money Back Guarantee", "Mobile Responsive (+$99)", "CMS (+$149)"]
      },
      {
        name: "Professional Package",
        description: "Suitable for potential super-startups and brand revamps for companies",
        price: "599",
        originalPrice: "1200",
        discount: "50% off!",
        features: ["10 Unique Pages Website", "CMS / Admin Panel Support", "8 Stock images", "5 Banner Designs", "1 jQuery Slider Banner", "FREE Google Friendly Sitemap", "Complete W3C Certified HTML", "48 to 72 hours TAT"]
      },
      {
        name: "Elite Package",
        description: "Suitable for potential super-startups and brand revamps for companies",
        price: "999",
        originalPrice: "2000",
        discount: "50% off!",
        features: ["1 jQuery Slider Banner", "Complete W3C Certified HTML", "48 to 72 hours TAT", "Facebook Page Design", "Twitter Page Design", "YouTube Page Design", "Complete Deployment", "100% Satisfaction Guarantee"]
      },
      {
        name: "Custom WordPress",
        description: "Suitable for potential super-startups and brand revamps for companies",
        price: "1599",
        originalPrice: "3200",
        discount: "50% off!",
        features: ["15 to 20 Pages Website", "Custom Made, Interactive, Dynamic", "Custom WP", "1 jQuery Slider Banner", "Up to 10 Custom Made Banners", "10 Stock Images", "Unlimited Revisions", "100% Satisfaction"]
      },
      {
        name: "Custom PHP Website",
        description: "Suitable for potential super-startups and brand revamps for companies",
        price: "2499",
        originalPrice: "5000",
        discount: "50% off!",
        features: ["15 to 20 Pages Website", "Custom Made, Interactive, Dynamic", "Custom WP/PHP", "1 jQuery Slider Banner", "Up to 10 Custom Made Banners", "10 Stock Images", "Unlimited Revisions", "100% Satisfaction"]
      },
      {
        name: "Automated Portal",
        description: "Suitable for potential super-startups and brand revamps for companies",
        price: "4999",
        originalPrice: "10000",
        discount: "50% off!",
        features: ["Unlimited Page Website", "Custom CMS Development", "Unique Pages and UI Design", "Complete Custom Development", "Process Automation Tools", "Newsfeed Integration", "Social Media Plugins", "Up to 40 Stock images"]
      }
    ],
    "Logo Design": [
      {
        name: "Startup",
        description: "Suitable for potential Mid Sized and Enterprise companies.",
        price: "69",
        originalPrice: "138",
        discount: "50% off!",
        features: ["5 Custom Logo Design Concepts", "By 2 Designers", "UNLIMITED Revisions", "48 to 72 hours TAT", "Rush Delivery Available", "100% Satisfaction Guarantee", "100% Unique Design Guarantee", "100% Money Back Guarantee"]
      },
      {
        name: "Professional",
        description: "Suitable for potential Mid Sized and Enterprise companies.",
        price: "120",
        originalPrice: "240",
        discount: "50% off!",
        features: ["Unlimited Logo Design Concepts", "4 Dedicated Designers", "UNLIMITED Revisions", "FREE Business Card Design", "FREE Letterhead Design", "FREE Envelope Design", "Vector Formats (PSD, EPS, PNG)", "Rush Delivery Available"]
      },
      {
        name: "Elite",
        description: "Suitable for potential Mid Sized and Enterprise companies.",
        price: "150",
        originalPrice: "300",
        discount: "50% off!",
        features: ["FREE MS Word Letterhead", "FREE Email Signature", "All Final Files (AI, PSD, PNG)", "100% Satisfaction Guarantee", "100% Unique Design Guarantee", "100% Money Back Guarantee", "48 to 72 hours TAT"]
      },
      {
        name: "Business",
        description: "Suitable for potential Mid Sized and Enterprise companies.",
        price: "200",
        originalPrice: "400",
        discount: "50% off!",
        features: ["UNLIMITED Logo Design Concepts", "By 8 Award Winning Designers", "UNLIMITED Revisions", "2 Stationary Design Sets", "FREE Icon Design", "FREE MS Word Letterhead", "FREE Email Signature"]
      },
      {
        name: "Gold",
        description: "Suitable for potential Mid Sized and Enterprise companies.",
        price: "400",
        originalPrice: "800",
        discount: "50% off!",
        features: ["UNLIMITED Logo Design Concepts", "By 8 Award Winning Designers", "UNLIMITED Revisions", "2 Stationary Design Sets", "FREE Icon Design", "FREE MS Word Letterhead", "FREE Email Signature"]
      }
    ],
    "Video Animation": [
      {
        name: "Intro",
        description: "Suitable for potential Mid Sized and Enterprise companies.",
        price: "199",
        originalPrice: "399",
        discount: "50% off!",
        features: ["15s Duration - HD 1080", "Professional Script", "Storyboard", "Sample Themes", "Custom Characters & Graphics", "Animation Effects", "Voice-Over & Sound Effects", "Unlimited Revisions"]
      },
      {
        name: "Startup",
        description: "Suitable for potential Mid Sized and Enterprise companies.",
        price: "299",
        originalPrice: "599",
        discount: "50% off!",
        features: ["30s Duration - HD 1080", "Professional Script", "Storyboard", "Sample Themes", "Custom Characters & Graphics", "Animation Effects", "Voice-Over & Sound Effects", "Unlimited Revisions"]
      },
      {
        name: "Classic",
        description: "Suitable for potential Mid Sized and Enterprise companies.",
        price: "549",
        originalPrice: "1098",
        discount: "50% off!",
        features: ["60 Second Video - HD 1080", "Professional Script", "Sample Theme", "Storyboard", "Animation", "Voice-Over & Sound Effects", "5 weeks Delivery", "Unlimited Revisions"]
      },
      {
        name: "Premium",
        description: "Suitable for potential Mid Sized and Enterprise companies.",
        price: "799",
        originalPrice: "1498",
        discount: "50% off!",
        features: ["90 Second Video - HD 1080", "Professional Script", "Sample Theme", "Storyboard", "Animation", "Voice-Over & Sound Effects", "6 Weeks Delivery", "Unlimited Revisions"]
      },
      {
        name: "Deluxe",
        description: "Suitable for potential Mid Sized and Enterprise companies.",
        price: "999",
        originalPrice: "1998",
        discount: "50% off!",
        features: ["120 Second Video - HD 1080", "Professional Script", "Sample Theme", "Storyboard", "Animation", "Voice-Over & Sound Effects", "Unlimited Revisions"]
      }
    ],
    "SEO": [
      {
        name: "Identity",
        description: "Suitable for potential Mid Sized and Enterprise companies.",
        price: "849",
        originalPrice: "1698",
        discount: "50% off!",
        features: ["10 Keywords", "Guaranteed Ranking on Google", "Off-site Optimization", "On-site Optimization", "Link Building", "Social Bookmarking", "In-depth Site Analysis", "Content Duplicacy Check"]
      },
      {
        name: "Elite",
        description: "Suitable for potential Mid Sized and Enterprise companies.",
        price: "1549",
        originalPrice: "3098",
        discount: "50% off!",
        features: ["20 Keywords", "Guaranteed Ranking on Google", "Off-site Optimization", "On-site Optimization", "Link Building", "Social Bookmarking", "In-depth Site Analysis", "Content Duplicacy Check"]
      },
      {
        name: "Professional",
        description: "Suitable for potential Mid Sized and Enterprise companies.",
        price: "2149",
        originalPrice: "4298",
        discount: "50% off!",
        features: ["30 Keywords", "Guaranteed Ranking on Google", "Off-site Optimization", "On-site Optimization", "Link Building", "Social Bookmarking", "In-depth Site Analysis", "Content Duplicacy Check"]
      }
    ],
    "Mobile App": [
      {
        name: "Startup App",
        description: "Custom native app for small startups looking to validate their product.",
        price: "499",
        originalPrice: "1000",
        discount: "50% off!",
        features: ["iOS & Android Build", "Basic UI/UX", "5 Key Features", "Firebase Integration", "Cloud Deployment"]
      },
      {
        name: "Pro App",
        description: "High-performance app with custom advanced backend architecture.",
        price: "999",
        originalPrice: "2000",
        discount: "50% off!",
        features: ["Custom UI/UX Design", "10+ Key Features", "Real-time Database", "Push Notifications", "App Store Support"]
      },
      {
        name: "Enterprise App",
        description: "Scalable enterprise solution for companies demanding high-volume performance.",
        price: "1999",
        originalPrice: "4000",
        discount: "50% off!",
        features: ["Fully Custom Design", "Unlimited Features", "Custom API Backend", "Admin Dashboard", "Premium Ongoing Support"]
      }
    ],
    "Social Media": [
      {
        name: "Growth",
        description: "Ideal for businesses wanting to build an initial social authority.",
        price: "199",
        originalPrice: "400",
        discount: "50% off!",
        features: ["3 Platforms", "12 Original Posts", "Basic Engagement", "Hashtag Strategy", "Monthly Analytics"]
      },
      {
        name: "Expert",
        description: "Aggressive social media management and content curating for brands.",
        price: "399",
        originalPrice: "800",
        discount: "50% off!",
        features: ["4 Platforms", "25 Original Posts", "Authority Copywriting", "Strategic Ads Setup", "Weekly Reporting"]
      },
      {
        name: "Dominance",
        description: "Full-scale social media takeover and community building for leaders.",
        price: "699",
        originalPrice: "1400",
        discount: "50% off!",
        features: ["Unlimited Platforms", "Daily Posting", "Influencer Strategy", "Advanced Paid Ads", "Dedicated Strategist"]
      }
    ],
    "Legal & Formation": [
      {
        name: "Trademark Plus",
        description: "Comprehensive federal search and filing for your brand protection.",
        price: "149",
        originalPrice: "300",
        discount: "50% off!",
        features: ["Comprehensive Search", "Federal Filing Prep", "Attorney Review", "Status Monitoring", "Certificate Handling"]
      },
      {
        name: "LLC Complete",
        description: "Seamless formation across all 50 states with full legal compliance.",
        price: "299",
        originalPrice: "600",
        discount: "50% off!",
        features: ["Articles of Organization", "Operating Agreement", "EIN Registration", "Banking Resolutions", "1 Year Registered Agent"]
      },
      {
        name: "Business Suite",
        description: "The ultimate legal shield for emerging and established enterprises.",
        price: "499",
        originalPrice: "1000",
        discount: "50% off!",
        features: ["Trademark + LLC", "Compliance Audit", "Contract Templates", "Tax Consultation", "Priority Legal Desk"]
      }
    ]
  };

  const categories = Object.keys(packagesData);

  return (
    <section className={cn("py-24 px-6 md:px-12 max-w-[1920px] mx-auto overflow-hidden", isEmbedded && "py-0 pt-32")}>
      {!isEmbedded && (
        <div className="text-center mb-20">
          <span className="text-secondary font-label uppercase tracking-[0.4em] text-xs mb-4 block">
            Our Affordable
          </span>
          <h2 className="text-4xl md:text-7xl font-headline font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-on-surface to-on-surface/60">
            Professional <span className="text-primary">Packages.</span>
          </h2>
          <p className="text-on-surface/40 font-body text-lg leading-relaxed max-w-2xl mx-auto italic border-l-2 border-primary/20 pl-6">
            "Customized development packages to make website creation and development easier for you."
          </p>
        </div>
      )}

      {/* Tabs Navigation - Only show if NO specific category is passed */}
      {!isEmbedded && (
        <div className="flex flex-wrap justify-center gap-3 mb-24 overflow-x-auto pb-4 scroll-smooth">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-8 py-3 rounded-full font-label uppercase tracking-widest text-[0.7rem] font-bold transition-all duration-500 whitespace-nowrap",
                activeCategory === cat 
                  ? "bg-primary text-black shadow-[0_0_20_rgba(242,202,80,0.3)] scale-105" 
                  : "bg-surface-container/50 text-on-surface/50 hover:bg-surface-container hover:text-primary border border-outline-variant/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {isEmbedded && (
         <div className="mb-20">
           <h2 className="text-3xl md:text-6xl font-headline font-bold uppercase tracking-tight mb-4">
             {activeCategory} <span className="text-primary">Packages.</span>
           </h2>
           <p className="text-on-surface/40 font-body text-lg italic border-l-2 border-primary/20 pl-6">
             Tailored solutions engineered for elite performance and brand authority.
           </p>
         </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {packagesData[activeCategory]?.map((pkg, i) => (
            <div
              key={pkg.name}
              className="group relative flex flex-col bg-surface-container rounded-3xl overflow-hidden border border-outline-variant/10 transition-all duration-700 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2 glass-edge"
            >
              {/* Header */}
              <div className="p-10 border-b border-outline-variant/5">
                <h3 className="text-2xl font-headline font-bold text-on-surface group-hover:text-primary transition-colors mb-3">
                  {pkg.name}
                </h3>
                <p className="text-xs text-on-surface/40 font-body leading-relaxed mb-8 h-10 overflow-hidden">
                  {pkg.description}
                </p>
                
                <div className="relative inline-block mt-4">
                  <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="flex items-baseline gap-2 relative z-10">
                    <span className="text-5xl font-headline font-bold text-on-surface tracking-tighter">
                      ${pkg.price}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-on-surface/30 line-through text-lg font-bold">
                        ${pkg.originalPrice}
                      </span>
                      <span className="text-secondary font-label text-[0.65rem] font-bold tracking-widest uppercase">
                        {pkg.discount}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price Accent bar */}
              <div className="h-2 bg-gradient-to-r from-primary to-secondary w-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />

              {/* Features */}
              <div className="px-10 py-10 flex-grow bg-surface-container-low/30">
                <ul className="space-y-4">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-xs font-body text-on-surface/60 group-hover:text-on-surface transition-colors">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="p-8 mt-auto flex items-center justify-between gap-4 border-t border-outline-variant/5">
                <button className="flex-1 btn-primary py-4 rounded-xl flex items-center justify-center gap-2 group/btn relative overflow-hidden">
                  <ShoppingCart size={16} className="relative z-10 group-hover/btn:scale-110 transition-transform" />
                  <span className="relative z-10 font-bold uppercase tracking-widest text-[0.7rem]">Buy Now</span>
                  <div className="absolute inset-0 bg-secondary/30 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
                </button>
                <button className="px-6 py-4 rounded-xl border border-outline-variant/20 hover:bg-surface-container transition-all flex items-center gap-2 group/chat">
                   <MessageCircle size={16} className="text-secondary group-hover/chat:scale-110 transition-transform" />
                   <span className="font-label uppercase tracking-widest text-[0.6rem] font-bold text-on-surface/60">Chat</span>
                </button>
              </div>
            </div>
          ))}
          {(!packagesData[activeCategory] || packagesData[activeCategory].length === 0) && (
            <div className="col-span-full py-20 text-center">
              <p className="text-on-surface/40 font-label uppercase tracking-[0.3em]">Bespoke Portfolios Coming Soon</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
