import React, { useState, useEffect } from 'react';
import { Division } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown, Check, ArrowRight, Star, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';

interface ServicesPageProps {
  division: Division;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ division }) => {
  const isSoftware = division === Division.SOFTWARE;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const marketingServices = [
    { 
        title: "Social Media Mastery", 
        desc: "We curate viral content strategies that amplify your brand voice across all platforms.", 
        price: "$1k / month", 
        features: ["Content Calendar", "Community Engagement", "Influencer Outreach", "Viral Strategy"],
        img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop"
    },
    { 
        title: "SEO Domination", 
        desc: "Climb the search rankings with data-driven keyword research and technical optimization.", 
        price: "$800 / month", 
        features: ["Technical Audit", "Backlink Building", "Keyword Strategy", "Competitor Analysis"],
        img: "https://images.unsplash.com/photo-1571786256017-aee7a0c009b6?q=80&w=2070&auto=format&fit=crop"
    },
    { 
        title: "PPC & Ad Scaling", 
        desc: "Maximize your ROI with precision-targeted ad campaigns on Google, Meta, and LinkedIn.", 
        price: "15% of Ad Spend", 
        features: ["A/B Testing", "Audience Segmentation", "Retargeting", "Conversion Tracking"],
        img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
    },
    { 
        title: "Content & Branding", 
        desc: "Tell a compelling story with world-class copywriting, video production, and brand identity.", 
        price: "Custom Quote", 
        features: ["Brand Voice", "Video Production", "Blog Writing", "Email Marketing"],
        img: "https://images.unsplash.com/photo-1499750310159-52f0f837cef2?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  const softwareServices = [
    { 
        title: "Web Applications", 
        desc: "High-performance React & Next.js applications built for scale and speed.", 
        price: "Starts at $5k", 
        features: ["SPA Architecture", "Server Side Rendering", "PWA Support", "CMS Integration"],
        img: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2064&auto=format&fit=crop"
    },
    { 
        title: "Mobile Development", 
        desc: "Native-quality iOS and Android apps using React Native and Flutter.", 
        price: "Starts at $8k", 
        features: ["Cross-Platform", "Offline Functionality", "Push Notifications", "App Store Deploy"],
        img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop"
    },
    { 
        title: "Enterprise Solutions", 
        desc: "Secure, scalable backend systems and cloud infrastructure.", 
        price: "Custom Quote", 
        features: ["Microservices", "Cloud Security", "Database Design", "API Development"],
        img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
    },
    { 
        title: "E-Commerce", 
        desc: "Custom storefronts that convert visitors into loyal customers.", 
        price: "Starts at $4k", 
        features: ["Payment Gateways", "Inventory Sync", "User Analytics", "Custom Cart Logic"],
        img: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  const pricingPlans = [
      {
          name: "Starter",
          price: isSoftware ? "$2,500" : "$950",
          period: isSoftware ? "base project" : "per month",
          desc: isSoftware ? "Perfect for MVPs and small business sites." : "Essential growth package for startups.",
          features: isSoftware 
            ? ["5 Page Responsive Site", "Contact Form Integration", "Basic SEO Setup", "1 Month Support"] 
            : ["Social Media (2 platforms)", "4 Blog Posts/mo", "Monthly Reporting", "Email Support"],
          popular: false
      },
      {
          name: "Professional",
          price: isSoftware ? "$5,000" : "$1,800",
          period: isSoftware ? "base project" : "per month",
          desc: isSoftware ? "Ideal for growing businesses needing custom functionality." : "Comprehensive marketing for scaling brands.",
          features: isSoftware 
            ? ["Custom Web App / CMS", "Database Integration", "User Authentication", "3 Months Support"] 
            : ["Social Media (4 platforms)", "SEO & Backlinking", "PPC Management", "Video Content (1/mo)"],
          popular: true
      },
      {
          name: "Enterprise",
          price: "Custom",
          period: "contact us",
          desc: isSoftware ? "Full-scale custom software ecosystems." : "Dominating omni-channel presence.",
          features: isSoftware 
            ? ["Microservices Architecture", "Mobile App (iOS & Android)", "High-Load Scalability", "Dedicated Team"] 
            : ["Full Creative Team", "PR & Crisis Mgmt", "Global Ad Strategy", "24/7 Dedicated Manager"],
          popular: false
      }
  ];

  const services = isSoftware ? softwareServices : marketingServices;

  const navigate = (newDirection: number) => {
    setDirection(newDirection);
    if (newDirection === 1) {
        setCurrentIndex((prev) => (prev + 1) % services.length);
    } else {
        setCurrentIndex((prev) => (prev - 1 + services.length) % services.length);
    }
  };

  const currentService = services[currentIndex];

  const variants = {
    enter: (direction: number) => ({
      y: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9
    }),
    center: {
      zIndex: 1,
      y: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      y: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9
    })
  };

  return (
    <div className={`min-h-screen w-full ${isSoftware ? 'bg-[#050505] text-white' : 'bg-gray-50 text-brand-dark'}`}>
      
      {/* Slider Section - Full Screen */}
      <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Navigation Controls */}
        <div className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-4">
            <button 
                onClick={() => navigate(-1)}
                className={`p-3 md:p-4 rounded-full backdrop-blur-md transition-all hover:scale-110 ${
                    isSoftware 
                    ? 'bg-white/10 hover:bg-white/20 text-white border border-white/10' 
                    : 'bg-white/50 hover:bg-white text-brand-dark shadow-lg'
                }`}
            >
                <ChevronUp size={24} />
            </button>
            <div className="flex flex-col items-center gap-2 py-2">
                {services.map((_, i) => (
                    <div 
                        key={i} 
                        className={`w-2 transition-all duration-300 rounded-full ${
                            i === currentIndex 
                            ? `h-8 ${isSoftware ? 'bg-brand-primary' : 'bg-brand-dark'}` 
                            : `h-2 ${isSoftware ? 'bg-gray-700' : 'bg-gray-300'}`
                        }`} 
                    />
                ))}
            </div>
            <button 
                onClick={() => navigate(1)}
                className={`p-3 md:p-4 rounded-full backdrop-blur-md transition-all hover:scale-110 ${
                    isSoftware 
                    ? 'bg-white/10 hover:bg-white/20 text-white border border-white/10' 
                    : 'bg-white/50 hover:bg-white text-brand-dark shadow-lg'
                }`}
            >
                <ChevronDown size={24} />
            </button>
        </div>

        <AnimatePresence initial={false} custom={direction}>
            <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                    y: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 }
                }}
                className="absolute inset-0 w-full h-full flex items-center justify-center p-4 md:p-12 lg:p-24"
            >
                {/* Background Image with Blur */}
                <div className="absolute inset-0 z-0">
                    <div className={`absolute inset-0 z-10 ${isSoftware ? 'bg-black/70' : 'bg-white/60'}`} />
                    <motion.img 
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 5 }}
                        src={currentService.img} 
                        alt="Background" 
                        className="w-full h-full object-cover blur-sm"
                    />
                </div>

                {/* Main Card */}
                <div className={`relative z-20 w-full max-w-6xl h-full max-h-[70vh] md:max-h-[800px] flex flex-col md:flex-row rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl ${
                    isSoftware 
                    ? 'bg-[#111]/80 border border-white/10' 
                    : 'bg-white/80'
                } backdrop-blur-xl`}>
                    
                    {/* Image Section */}
                    <div className="w-full md:w-1/2 relative h-48 md:h-auto overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                        <img 
                            src={currentService.img} 
                            alt={currentService.title} 
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                        />
                        <div className="absolute bottom-8 left-8 z-20">
                            <span className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest ${
                                isSoftware ? 'bg-brand-primary text-black' : 'bg-white text-brand-dark'
                            }`}>
                                Service 0{currentIndex + 1}
                            </span>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="w-full md:w-1/2 p-6 md:p-16 flex flex-col justify-center overflow-y-auto">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <h2 className={`text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 ${
                                isSoftware ? 'text-white' : 'text-brand-dark'
                            }`}>
                                {currentService.title}
                            </h2>
                            <p className={`text-sm md:text-xl mb-6 md:mb-8 leading-relaxed ${
                                isSoftware ? 'text-gray-400' : 'text-gray-600'
                            }`}>
                                {currentService.desc}
                            </p>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-8 md:mb-10">
                                {currentService.features.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className={`p-1 rounded-full ${isSoftware ? 'bg-brand-primary/20 text-brand-primary' : 'bg-brand-light text-brand-dark'}`}>
                                            <Check size={14} strokeWidth={3} />
                                        </div>
                                        <span className={`text-sm font-medium ${isSoftware ? 'text-gray-300' : 'text-gray-700'}`}>{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-col sm:flex-row items-center gap-6 pt-6 border-t border-gray-200/10">
                                <div className="text-left w-full sm:w-auto">
                                    <p className="text-xs uppercase opacity-50 font-bold tracking-widest mb-1">Starting Investment</p>
                                    <p className={`text-2xl font-bold ${isSoftware ? 'text-brand-accent' : 'text-brand-primary'}`}>{currentService.price}</p>
                                </div>
                                <Link to="/contact" className="w-full sm:w-auto ml-auto">
                                    <button className={`w-full px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:scale-105 ${
                                        isSoftware 
                                        ? 'bg-white text-black hover:bg-brand-primary' 
                                        : 'bg-brand-dark text-white hover:bg-brand-primary shadow-lg'
                                    }`}>
                                        Get Started <ArrowRight size={20} />
                                    </button>
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-20">
            <span className={`text-xs uppercase tracking-widest opacity-50 ${isSoftware ? 'text-white' : 'text-brand-dark'}`}>Scroll for Pricing</span>
        </div>
      </div>

      {/* Pricing Section */}
      <section className={`py-24 px-4 relative z-10 ${isSoftware ? 'bg-[#0a0a0a]' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto">
              <ScrollReveal>
                  <div className="text-center mb-16">
                      <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${isSoftware ? 'text-white' : 'text-brand-dark'}`}>Transparent Pricing</h2>
                      <p className={`text-xl ${isSoftware ? 'text-gray-400' : 'text-gray-600'}`}>Choose the plan that fits your scale.</p>
                  </div>
              </ScrollReveal>

              <div className="grid md:grid-cols-3 gap-8">
                  {pricingPlans.map((plan, i) => (
                      <ScrollReveal key={i} delay={i * 0.1}>
                          <div className={`relative p-8 rounded-3xl h-full flex flex-col transition-transform hover:-translate-y-2 duration-300 ${
                              isSoftware 
                              ? 'bg-white/5 border border-white/5 hover:border-brand-primary/30' 
                              : 'bg-white shadow-xl hover:shadow-2xl border border-gray-100'
                          }`}>
                              {plan.popular && (
                                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-primary text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest shadow-lg flex items-center gap-1">
                                      <Star size={12} fill="currentColor"/> Most Popular
                                  </div>
                              )}
                              
                              <h3 className={`text-xl font-bold mb-2 ${isSoftware ? 'text-white' : 'text-brand-dark'}`}>{plan.name}</h3>
                              <p className={`text-sm mb-6 ${isSoftware ? 'text-gray-400' : 'text-gray-500'}`}>{plan.desc}</p>
                              
                              <div className="mb-8">
                                  <span className={`text-4xl font-bold ${isSoftware ? 'text-white' : 'text-brand-dark'}`}>{plan.price}</span>
                                  <span className="text-sm opacity-50 font-medium"> / {plan.period}</span>
                              </div>

                              <ul className="space-y-4 mb-8 flex-1">
                                  {plan.features.map((feature, idx) => (
                                      <li key={idx} className="flex items-start gap-3 text-sm">
                                          <CheckCircle size={18} className={`shrink-0 ${isSoftware ? 'text-brand-primary' : 'text-brand-dark'}`} />
                                          <span className={isSoftware ? 'text-gray-300' : 'text-gray-600'}>{feature}</span>
                                      </li>
                                  ))}
                              </ul>

                              <Link to="/contact">
                                <button className={`w-full py-4 rounded-xl font-bold transition-all ${
                                    isSoftware 
                                    ? (plan.popular ? 'bg-brand-primary text-black hover:bg-white' : 'bg-white/10 text-white hover:bg-white/20')
                                    : (plan.popular ? 'bg-brand-dark text-white hover:bg-brand-primary' : 'bg-brand-light text-brand-dark hover:bg-brand-primary/20')
                                }`}>
                                    Choose {plan.name}
                                </button>
                              </Link>
                          </div>
                      </ScrollReveal>
                  ))}
              </div>
          </div>
      </section>
    </div>
  );
};

export default ServicesPage;