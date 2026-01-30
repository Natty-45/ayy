import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Users, Zap, Award, CheckCircle, Target, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';
import ClientMarquee from '../components/ClientMarquee';

const HomePage = () => {
  return (
    <div className="bg-white min-h-screen text-brand-dark overflow-hidden selection:bg-brand-primary selection:text-white">
      {/* Background Blobs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-light rounded-full blur-[100px] opacity-60 animate-pulse"></div>
          <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-brand-primary/10 rounded-full blur-[80px] opacity-40"></div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-32 pb-16 md:pt-40">
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="space-y-8 order-2 md:order-1 text-center md:text-left relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-brand-primary/20 text-brand-dark text-xs font-bold tracking-widest mb-8 shadow-sm hover:shadow-md transition-shadow cursor-default">
                <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse"></span>
                PREMIUM DIGITAL AGENCY
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tight mb-8">
                We Craft <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-br from-brand-dark via-brand-primary to-brand-accent">
                  Digital Auras.
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-500 max-w-lg mx-auto md:mx-0 leading-relaxed font-medium">
                Transform your brand with Ayaan Digital. We blend data-driven marketing with world-class design to ignite your growth.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4"
            >
              <Link to="/contact" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto px-8 py-5 bg-brand-dark text-white font-bold rounded-2xl hover:bg-brand-primary hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 shadow-2xl shadow-brand-dark/20 group">
                  Start a Project
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link to="/services" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto px-8 py-5 bg-white border border-gray-100 text-brand-dark font-bold rounded-2xl hover:bg-gray-50 hover:border-brand-dark/20 transition-all shadow-lg shadow-gray-100/50">
                  Explore Services
                </button>
              </Link>
            </motion.div>
          </div>

          {/* Hero Image */}
          <motion.div
             initial={{ opacity: 0, scale: 0.95, x: 20 }}
             animate={{ opacity: 1, scale: 1, x: 0 }}
             transition={{ duration: 1, ease: "easeOut" }}
             className="relative order-1 md:order-2"
          >
             <div className="relative w-full aspect-[4/5] md:aspect-square max-w-lg mx-auto group perspective-1000">
                <div className="absolute inset-0 bg-brand-dark rounded-[2.5rem] rotate-3 opacity-5 group-hover:rotate-6 transition-transform duration-700"></div>
                <div className="absolute inset-0 bg-brand-primary rounded-[2.5rem] -rotate-2 opacity-10 group-hover:-rotate-3 transition-transform duration-700"></div>
                
                {/* Main Image */}
                <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white transform transition-transform duration-700 group-hover:scale-[1.02]">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10 opacity-60"></div>
                    <img 
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" 
                      alt="Creative Team" 
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Floating Badge */}
                    <motion.div 
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-white/50 z-20"
                    >
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-brand-light rounded-xl text-brand-dark">
                                <Award size={28} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Top Rated Agency</p>
                                <p className="font-bold text-brand-dark text-lg">#1 in ROI Generation</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
             </div>
          </motion.div>
        </div>
      </section>

      <ClientMarquee />

      {/* Stats Section */}
      <section className="py-24 bg-brand-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 software-grid opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { num: '500+', label: 'Projects Completed' },
              { num: '98%', label: 'Client Satisfaction' },
              { num: '10x', label: 'ROI Improvement' },
              { num: '24/7', label: 'Dedicated Support' }
            ].map((stat, i) => (
              <ScrollReveal key={i} delay={i * 0.1} width="100%">
                <div className="p-4 group cursor-default">
                  <div className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-brand-primary/50 mb-3 group-hover:scale-110 transition-transform duration-500 ease-out">{stat.num}</div>
                  <div className="text-xs md:text-sm text-brand-accent/80 uppercase tracking-[0.2em] font-bold group-hover:text-white transition-colors">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-32 px-4 relative">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
             <ScrollReveal>
                 <div className="relative">
                     <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-light rounded-full blur-3xl opacity-50"></div>
                     <img 
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" 
                        alt="Our Philosophy" 
                        className="rounded-[2.5rem] shadow-2xl relative z-10"
                     />
                 </div>
             </ScrollReveal>
             <ScrollReveal delay={0.2}>
                 <h2 className="text-sm font-bold text-brand-primary tracking-widest uppercase mb-4">Who We Are</h2>
                 <h3 className="text-4xl md:text-5xl font-bold mb-6 text-brand-dark">Architects of the Digital Age.</h3>
                 <p className="text-lg text-gray-500 mb-6 leading-relaxed">
                     Ayaan Digital isn't just an agency; we are a collective of dreamers, strategists, and creators. We believe that every brand has a soul, and our mission is to make that soul visible to the world.
                 </p>
                 <p className="text-lg text-gray-500 mb-8 leading-relaxed">
                     From the first pixel to the final conversion, we are obsessed with quality. We don't follow trends—we set them.
                 </p>
                 <div className="flex gap-8">
                     <div>
                         <h4 className="font-bold text-3xl text-brand-dark mb-1">10+</h4>
                         <p className="text-xs uppercase tracking-widest text-gray-400">Years Experience</p>
                     </div>
                     <div>
                         <h4 className="font-bold text-3xl text-brand-dark mb-1">50+</h4>
                         <p className="text-xs uppercase tracking-widest text-gray-400">Experts Hired</p>
                     </div>
                 </div>
             </ScrollReveal>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 bg-gray-50 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 relative z-10">
              <ScrollReveal width="100%">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">How We Work</h2>
                    <p className="text-xl text-gray-500">A refined process tailored for success.</p>
                </div>
              </ScrollReveal>

              <div className="grid md:grid-cols-4 gap-8 relative">
                  {/* Connecting Line */}
                  <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-200 -z-10"></div>
                  
                  {[
                      { step: "01", title: "Discover", desc: "We dive deep into your brand DNA and market position." },
                      { step: "02", title: "Strategize", desc: "We build a roadmap connecting your goals to actionable tactics." },
                      { step: "03", title: "Execute", desc: "Our creatives and engineers bring the vision to life." },
                      { step: "04", title: "Scale", desc: "We analyze data and optimize for exponential growth." }
                  ].map((item, i) => (
                      <ScrollReveal key={i} delay={i * 0.15}>
                          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 relative group hover:-translate-y-2 transition-transform duration-300">
                              <div className="w-12 h-12 bg-brand-dark text-white rounded-xl flex items-center justify-center font-bold text-xl mb-6 shadow-lg group-hover:bg-brand-primary transition-colors">
                                  {item.step}
                              </div>
                              <h3 className="text-xl font-bold mb-3 text-brand-dark">{item.title}</h3>
                              <p className="text-gray-500 leading-relaxed text-sm">{item.desc}</p>
                          </div>
                      </ScrollReveal>
                  ))}
              </div>
          </div>
      </section>

      {/* Services Preview */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-20">
                <span className="text-brand-primary font-bold tracking-[0.2em] uppercase text-sm bg-brand-light/30 px-4 py-2 rounded-full">Our Expertise</span>
                <h2 className="text-4xl md:text-6xl font-bold mt-6 text-brand-dark tracking-tight">Why Brands Choose Us</h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                  icon: <TrendingUp size={32}/>, 
                  title: 'Strategic Growth', 
                  desc: 'Data-backed campaigns that maximize your reach.', 
                  img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop'
              },
              { 
                  icon: <Users size={32}/>, 
                  title: 'Audience Targeting', 
                  desc: 'Engage your ideal customers where they live online.', 
                  img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop'
              },
              { 
                  icon: <Zap size={32}/>, 
                  title: 'Creative Content', 
                  desc: 'Visuals and copy that resonate and drive action.', 
                  img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop'
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.2}>
                <Link to="/services" className="block h-full">
                    <div className="group relative rounded-[2rem] shadow-2xl overflow-hidden bg-white hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 h-full flex flex-col isolation-auto">
                      <div className="h-64 overflow-hidden relative">
                          <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-brand-dark/0 transition-colors z-10" />
                          <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      </div>
                      <div className="p-10 flex-1 flex flex-col relative bg-white">
                        <div className="absolute -top-10 right-10 w-20 h-20 bg-brand-primary text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-300 z-20">
                            {item.icon}
                        </div>
                        <h3 className="text-3xl font-bold mb-4 mt-4 text-brand-dark">{item.title}</h3>
                        <p className="text-gray-500 leading-relaxed mb-8 text-lg">{item.desc}</p>
                        <div className="mt-auto">
                            <span className="text-brand-dark font-bold group-hover:text-brand-primary flex items-center gap-2 text-sm uppercase tracking-wide transition-colors">
                                Explore Details <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform"/>
                            </span>
                        </div>
                      </div>
                    </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

       {/* Team Section */}
       <section className="py-32 bg-brand-light/30">
          <div className="max-w-7xl mx-auto px-4">
              <ScrollReveal width="100%">
                  <div className="text-center mb-16">
                      <h2 className="text-4xl font-bold mb-4">Meet The Minds</h2>
                      <p className="text-gray-500 text-lg">The experts behind the magic.</p>
                  </div>
              </ScrollReveal>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {[
                      { name: "Ayaan Ali", role: "CEO & Founder", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop" },
                      { name: "Sarah Jenkins", role: "Creative Director", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop" },
                      { name: "David Chen", role: "Lead Strategist", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop" },
                      { name: "Maria Rodriguez", role: "Head of Marketing", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop" },
                  ].map((member, i) => (
                      <ScrollReveal key={i} delay={i * 0.1}>
                          <div className="group text-center">
                              <div className="w-full aspect-[3/4] rounded-2xl overflow-hidden mb-4 shadow-lg relative">
                                  <div className="absolute inset-0 bg-brand-primary/20 group-hover:bg-transparent transition-colors duration-500"></div>
                                  <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                              </div>
                              <h3 className="font-bold text-lg text-brand-dark">{member.name}</h3>
                              <p className="text-sm text-brand-primary font-medium uppercase tracking-wider">{member.role}</p>
                          </div>
                      </ScrollReveal>
                  ))}
              </div>
          </div>
       </section>

       {/* Pricing Preview Section */}
       <section className="py-32 bg-white">
           <div className="max-w-7xl mx-auto px-4">
               <ScrollReveal>
                   <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                       <div className="max-w-2xl">
                           <h2 className="text-4xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h2>
                           <p className="text-xl text-gray-500">Packages designed to scale with your business needs.</p>
                       </div>
                       <Link to="/pricing">
                           <button className="hidden md:flex items-center gap-2 text-brand-primary font-bold hover:underline">
                               View Full Comparison <ArrowRight size={20}/>
                           </button>
                       </Link>
                   </div>
               </ScrollReveal>

               <div className="grid md:grid-cols-3 gap-8">
                   {[
                       { name: "Starter", price: "$950", features: ["2 Social Platforms", "4 Blog Posts/mo", "Email Support"] },
                       { name: "Professional", price: "$1,800", features: ["4 Social Platforms", "SEO & Backlinking", "PPC Management"], popular: true },
                       { name: "Enterprise", price: "Custom", features: ["Full Creative Team", "Global Ad Strategy", "24/7 Dedicated Manager"] }
                   ].map((plan, i) => (
                       <ScrollReveal key={i} delay={i * 0.1}>
                           <div className={`p-8 rounded-3xl border ${plan.popular ? 'border-brand-primary bg-brand-light/10' : 'border-gray-200 bg-white'} hover:shadow-xl transition-shadow relative`}>
                               {plan.popular && <div className="absolute top-0 right-0 bg-brand-primary text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-3xl uppercase">Popular</div>}
                               <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                               <p className="text-4xl font-bold mb-6 text-brand-dark">{plan.price}<span className="text-sm font-normal text-gray-500">/mo</span></p>
                               <ul className="space-y-3 mb-8">
                                   {plan.features.map((f, idx) => (
                                       <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                                           <CheckCircle size={16} className="text-brand-primary"/> {f}
                                       </li>
                                   ))}
                               </ul>
                               <Link to="/pricing" className="block">
                                   <button className={`w-full py-3 rounded-xl font-bold transition-colors ${plan.popular ? 'bg-brand-primary text-white hover:bg-brand-dark' : 'bg-gray-100 text-brand-dark hover:bg-gray-200'}`}>
                                       Choose Plan
                                   </button>
                               </Link>
                           </div>
                       </ScrollReveal>
                   ))}
               </div>
               
               <div className="mt-8 text-center md:hidden">
                   <Link to="/pricing" className="text-brand-primary font-bold inline-flex items-center gap-2">
                       View Full Comparison <ArrowRight size={20}/>
                   </Link>
               </div>
           </div>
       </section>

      {/* Software Teaser */}
      <section className="py-32 bg-brand-light relative overflow-hidden">
        {/* Abstract Shapes */}
        <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none opacity-50">
            <div className="absolute top-[-50%] right-[-10%] w-[800px] h-[800px] bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
            <ScrollReveal width="100%">
            <div className="inline-block p-2 bg-white/50 backdrop-blur-sm rounded-full mb-8 border border-white/50">
                <div className="px-6 py-2 bg-brand-dark text-white rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                    Software Division
                </div>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold mb-8 text-brand-dark tracking-tight">Need Custom Software?</h2>
            <p className="text-xl md:text-2xl text-brand-dark/70 mb-12 max-w-3xl mx-auto leading-relaxed">
                Our specialized engineering division builds robust web applications, mobile apps, and enterprise solutions using cutting-edge tech.
            </p>
            <Link to="/software">
                <button className="px-12 py-6 bg-brand-dark text-white font-bold rounded-2xl hover:bg-brand-primary hover:shadow-2xl hover:shadow-brand-primary/30 transition-all duration-300 transform hover:scale-105 flex items-center gap-4 mx-auto text-lg">
                    Visit Ayaan Software House
                    <ArrowRight size={24} />
                </button>
            </Link>
            </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default HomePage;