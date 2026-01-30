import React from 'react';
import { motion } from 'framer-motion';
import { Code, Smartphone, Database, Globe, ChevronRight, Terminal, Cpu, GitBranch, Shield, ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';
import LiveConsole from '../components/LiveConsole';

const SoftwarePage = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="bg-[#050505] min-h-screen text-white overflow-hidden font-mono md:font-sans">
      {/* Background Grid */}
      <div className="fixed inset-0 software-grid opacity-20 pointer-events-none"></div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center px-4 pt-20 md:pt-0">
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
             variants={container}
             initial="hidden"
             animate="show"
             className="order-2 md:order-1"
          >
            <motion.div variants={item} className="flex items-center gap-2 text-brand-accent mb-6">
                <Terminal size={18} />
                <span className="font-mono text-sm font-bold tracking-widest uppercase">Ayaan Software_Division</span>
            </motion.div>
            
            <motion.h1 variants={item} className="text-5xl md:text-7xl lg:text-8xl font-bold leading-none mb-8 tracking-tighter">
              Build <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-accent to-white animate-pulse">
                The Future.
              </span>
            </motion.h1>
            
            <motion.p variants={item} className="text-lg md:text-xl text-gray-400 max-w-lg mb-10 leading-relaxed font-light">
              We engineer scalable, high-performance software solutions. <br/>
              <span className="text-brand-primary">React</span>. <span className="text-brand-primary">Node</span>. <span className="text-brand-primary">AI</span>.
            </motion.p>
            
            <motion.div variants={item} className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                    <button className="w-full sm:w-auto px-8 py-4 bg-white text-black font-bold text-sm tracking-widest uppercase hover:bg-brand-primary hover:text-white transition-all duration-300">
                        Initialise_Project()
                    </button>
                </Link>
                <Link to="/software/work">
                    <button className="w-full sm:w-auto px-8 py-4 border border-white/20 text-white font-bold text-sm tracking-widest uppercase hover:bg-white/5 transition-all">
                        View_Source
                    </button>
                </Link>
            </motion.div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 50 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 1, delay: 0.5 }}
             className="relative order-1 md:order-2 flex justify-center md:justify-end"
          >
            <div className="relative w-full max-w-lg">
                <LiveConsole />
                
                {/* Decorative floating elements */}
                <motion.div 
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-10 -right-10 w-20 h-20 border border-brand-primary/20 rounded-full flex items-center justify-center backdrop-blur-sm hidden md:flex"
                >
                    <Code className="text-brand-accent" />
                </motion.div>
                 <motion.div 
                    animate={{ y: [0, 20, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute -bottom-5 -left-5 w-16 h-16 bg-brand-primary/10 rounded-lg flex items-center justify-center backdrop-blur-sm border border-brand-primary/20 hidden md:flex"
                >
                    <Database className="text-brand-primary" />
                </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Engineering DNA (Who We Are) */}
      <section className="py-24 border-t border-white/5 bg-[#0a0a0a]">
         <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
             <ScrollReveal>
                 <div className="space-y-6">
                     <div className="inline-block px-3 py-1 bg-brand-primary/10 text-brand-primary text-xs font-mono rounded">
                         &lt;About /&gt;
                     </div>
                     <h2 className="text-4xl md:text-5xl font-bold">Engineering Excellence in Every Byte.</h2>
                     <p className="text-gray-400 leading-relaxed text-lg">
                         We don't just write code; we architect solutions. Our team consists of elite engineers who specialize in building fault-tolerant, scalable, and secure systems.
                     </p>
                     <ul className="space-y-4 pt-4">
                         {["Clean Architecture Principles", "Test-Driven Development", "Cloud-Native First", "Security by Design"].map((item, i) => (
                             <li key={i} className="flex items-center gap-3">
                                 <Check size={18} className="text-brand-accent" />
                                 <span className="font-mono text-sm text-gray-300">{item}</span>
                             </li>
                         ))}
                     </ul>
                 </div>
             </ScrollReveal>
             <ScrollReveal delay={0.2}>
                 <div className="grid grid-cols-2 gap-4">
                     <div className="p-6 bg-white/5 border border-white/5 rounded-2xl">
                         <Cpu size={32} className="text-brand-primary mb-4" />
                         <h3 className="font-bold text-xl mb-1">High Perf</h3>
                         <p className="text-xs text-gray-500">Optimized for speed</p>
                     </div>
                     <div className="p-6 bg-white/5 border border-white/5 rounded-2xl mt-8">
                         <GitBranch size={32} className="text-brand-accent mb-4" />
                         <h3 className="font-bold text-xl mb-1">Scalable</h3>
                         <p className="text-xs text-gray-500">Built to grow</p>
                     </div>
                     <div className="p-6 bg-white/5 border border-white/5 rounded-2xl">
                         <Shield size={32} className="text-brand-primary mb-4" />
                         <h3 className="font-bold text-xl mb-1">Secure</h3>
                         <p className="text-xs text-gray-500">Bank-grade security</p>
                     </div>
                     <div className="p-6 bg-white/5 border border-white/5 rounded-2xl mt-8">
                         <Globe size={32} className="text-brand-accent mb-4" />
                         <h3 className="font-bold text-xl mb-1">Global</h3>
                         <p className="text-xs text-gray-500">CDN distributed</p>
                     </div>
                 </div>
             </ScrollReveal>
         </div>
      </section>

      {/* Tech Stack / Services */}
      <section className="py-24 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4">
             <div className="mb-16 border-l-4 border-brand-primary pl-6 flex justify-between items-end">
                 <div>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">System Capabilities</h2>
                    <p className="text-gray-400 font-mono text-sm">Loading modules...</p>
                 </div>
             </div>

             <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                 {[
                     { icon: <Globe size={32}/>, title: "Web Apps", desc: "React, Next.js, Node.js powered applications." },
                     { icon: <Smartphone size={32}/>, title: "Mobile", desc: "Native iOS/Android and Cross-platform React Native." },
                     { icon: <Database size={32}/>, title: "Backend", desc: "Scalable microservices, SQL/NoSQL databases." },
                     { icon: <Code size={32}/>, title: "API Integration", desc: "Seamless third-party integrations and robust API design." }
                 ].map((service, i) => (
                     <ScrollReveal key={i} delay={i * 0.1}>
                         <div className="group p-8 bg-white/5 border border-white/5 hover:bg-white/10 hover:border-brand-primary/50 transition-all duration-300 h-full relative overflow-hidden">
                             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Code size={64} />
                             </div>
                             <div className="text-brand-accent mb-6 group-hover:scale-110 transition-transform duration-300 origin-left">
                                 {service.icon}
                             </div>
                             <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                             <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
                         </div>
                     </ScrollReveal>
                 ))}
             </div>
        </div>
      </section>

      {/* Dev Process */}
      <section className="py-24 bg-[#080808]">
          <div className="max-w-7xl mx-auto px-4">
              <ScrollReveal>
                  <h2 className="text-4xl font-bold mb-16 text-center font-mono">The <span className="text-brand-primary">Dev_Cycle</span></h2>
              </ScrollReveal>
              <div className="relative">
                  {/* Timeline Line */}
                  <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 -translate-y-1/2 hidden md:block"></div>
                  
                  <div className="grid md:grid-cols-4 gap-8">
                      {[
                          { step: "01", title: "Blueprint", desc: "System architecture & database schema design." },
                          { step: "02", title: "Development", desc: "Agile sprints with bi-weekly deliverables." },
                          { step: "03", title: "QA Testing", desc: "Automated unit tests & manual stress testing." },
                          { step: "04", title: "Deployment", desc: "CI/CD pipelines to AWS/Vercel environments." }
                      ].map((s, i) => (
                          <ScrollReveal key={i} delay={i * 0.15}>
                              <div className="relative bg-[#111] p-6 border border-white/10 rounded-xl z-10 hover:border-brand-accent/50 transition-colors">
                                  <div className="w-10 h-10 bg-brand-primary/20 text-brand-primary flex items-center justify-center rounded font-mono font-bold mb-4">
                                      {s.step}
                                  </div>
                                  <h3 className="font-bold text-lg mb-2">{s.title}</h3>
                                  <p className="text-sm text-gray-400">{s.desc}</p>
                              </div>
                          </ScrollReveal>
                      ))}
                  </div>
              </div>
          </div>
      </section>

      {/* Featured Project */}
      <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-primary/5 -skew-y-3 scale-110 z-0"></div>
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-12 items-center relative z-10">
              <div className="w-full md:w-1/2">
                  <ScrollReveal>
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-brand-primary to-brand-accent rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" alt="Dashboard" className="relative rounded-lg shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-500" />
                    </div>
                  </ScrollReveal>
              </div>
              <div className="w-full md:w-1/2 space-y-6">
                  <ScrollReveal delay={0.2}>
                  <h3 className="text-brand-primary font-mono font-bold tracking-widest uppercase text-xs mb-2">Case_Study_01</h3>
                  <h2 className="text-4xl font-bold">High-Frequency Trading Platform</h2>
                  <p className="text-gray-400 leading-relaxed">
                      We architected a low-latency trading dashboard processing 50k+ events per second. Built with WebSockets, React, and Go.
                  </p>
                  <div className="py-4">
                      <div className="h-px w-full bg-gradient-to-r from-brand-primary to-transparent mb-4"></div>
                      <ul className="grid grid-cols-2 gap-3 text-sm text-gray-300 font-mono">
                          <li className="flex items-center gap-2"><span className="text-brand-accent">&gt;</span> React 18</li>
                          <li className="flex items-center gap-2"><span className="text-brand-accent">&gt;</span> Golang</li>
                          <li className="flex items-center gap-2"><span className="text-brand-accent">&gt;</span> gRPC</li>
                          <li className="flex items-center gap-2"><span className="text-brand-accent">&gt;</span> Docker</li>
                      </ul>
                  </div>
                  <Link to="/software/work" className="inline-flex items-center gap-2 text-brand-accent hover:text-white mt-4 transition-colors uppercase text-sm font-bold tracking-widest">
                      [ Explore_Codebase ]
                  </Link>
                  </ScrollReveal>
              </div>
          </div>
      </section>

      {/* Software Pricing Preview */}
      <section className="py-24 bg-[#0a0a0a] border-t border-white/5">
         <div className="max-w-7xl mx-auto px-4">
             <ScrollReveal>
                 <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                     <div>
                         <h2 className="text-4xl font-bold mb-2">Investment Plans</h2>
                         <p className="text-gray-400 font-mono text-sm">Select your deployment strategy.</p>
                     </div>
                     <Link to="/software/pricing" className="text-brand-primary font-mono text-xs mt-4 md:mt-0 hover:underline">
                         view_full_matrix.json
                     </Link>
                 </div>
             </ScrollReveal>
             <div className="grid md:grid-cols-3 gap-8">
                 {[
                     { name: "MVP Launch", price: "$2,500", desc: "Rapid prototype deployment" },
                     { name: "Scale Up", price: "$5,000", desc: "Full-stack application", popular: true },
                     { name: "Enterprise", price: "Custom", desc: "Microservices ecosystem" }
                 ].map((plan, i) => (
                     <ScrollReveal key={i} delay={i * 0.1}>
                         <div className={`p-8 rounded-lg border bg-white/5 relative ${plan.popular ? 'border-brand-primary' : 'border-white/10'}`}>
                             <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                             <p className="text-3xl font-bold text-brand-accent mb-4">{plan.price}<span className="text-xs text-gray-500 font-normal ml-1">/project</span></p>
                             <p className="text-sm text-gray-400 mb-8 font-mono">{plan.desc}</p>
                             <Link to="/software/pricing">
                                <button className={`w-full py-3 rounded font-bold text-sm tracking-widest uppercase transition-all ${
                                    plan.popular ? 'bg-brand-primary text-black hover:bg-white' : 'border border-white/20 hover:bg-white/5'
                                }`}>
                                    Select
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

export default SoftwarePage;