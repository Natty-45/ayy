import React, { useEffect, useRef, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Division } from '../types';
import { projectsData } from '../data/portfolio';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Calendar, Tag, Layers, ArrowRight } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

interface ProjectDetailsPageProps {
  division: Division;
}

const ProjectDetailsPage: React.FC<ProjectDetailsPageProps> = ({ division }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isSoftware = division === Division.SOFTWARE;
  
  const project = projectsData[division].find(p => p.id.toString() === id);

  // Drag to scroll logic
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Scroll speed multiplier
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isSoftware ? 'bg-[#050505] text-white' : 'bg-white text-brand-dark'}`}>
        <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
            <button onClick={() => navigate(isSoftware ? '/software/work' : '/work')} className="text-brand-primary hover:underline">Go Back</button>
        </div>
      </div>
    );
  }

  const bgColor = isSoftware ? 'bg-[#050505]' : 'bg-white';
  const textColor = isSoftware ? 'text-white' : 'text-brand-dark';

  return (
    <div className={`min-h-screen ${bgColor} ${textColor} font-sans pb-24`}>
        {/* Background Grid/Blobs */}
        {isSoftware ? (
             <div className="fixed inset-0 software-grid opacity-20 pointer-events-none"></div>
        ) : (
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-light/30 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/3"></div>
            </div>
        )}

      {/* Hero Image */}
      <div className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
        <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
        
        {/* Back Button - Fixed navigation */}
        <div className="absolute top-24 left-4 md:left-12 z-30">
             <button 
                onClick={() => navigate(isSoftware ? '/software/work' : '/work')}
                className="flex items-center gap-2 text-white/90 hover:text-white bg-black/30 hover:bg-black/50 backdrop-blur-md px-5 py-2.5 rounded-full transition-all border border-white/10 shadow-lg group"
             >
                 <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform"/> 
                 <span className="font-medium">Back to Work</span>
             </button>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 z-20">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <span className={`inline-block px-3 py-1 mb-4 text-xs font-bold uppercase tracking-widest rounded border ${
                        isSoftware ? 'bg-brand-primary/20 text-brand-primary border-brand-primary/20' : 'bg-white/20 text-white border-white/20'
                    }`}>
                        {project.category}
                    </span>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 max-w-4xl leading-tight">
                        {project.title}
                    </h1>
                </motion.div>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-12 md:mt-20">
          {/* Top Section: Info & Details - Uses Grid layout */}
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-20 mb-20">
              {/* Sidebar Info */}
              <div className="lg:col-span-1 space-y-8 order-2 lg:order-1">
                  <ScrollReveal>
                    <div className={`p-8 rounded-2xl ${isSoftware ? 'bg-white/5 border border-white/10' : 'bg-gray-50'}`}>
                        <div className="space-y-6">
                            <div>
                                <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest opacity-50 mb-2">
                                    <Tag size={16}/> Client
                                </h3>
                                <p className="text-lg font-medium">{project.client}</p>
                            </div>
                            <div>
                                <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest opacity-50 mb-2">
                                    <Calendar size={16}/> Year
                                </h3>
                                <p className="text-lg font-medium">{project.year}</p>
                            </div>
                            <div>
                                <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest opacity-50 mb-2">
                                    <Layers size={16}/> Tech Stack
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags?.map((tag, i) => (
                                        <span key={i} className={`px-3 py-1 rounded-md text-sm font-medium ${
                                            isSoftware ? 'bg-brand-primary/10 text-brand-primary' : 'bg-brand-light text-brand-dark'
                                        }`}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {project.liveUrl && (
                            <a 
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`mt-8 w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 ${
                                    isSoftware 
                                    ? 'bg-brand-primary text-black hover:bg-brand-accent' 
                                    : 'bg-brand-dark text-white hover:bg-brand-primary'
                                }`}
                            >
                                Visit Live Site <ExternalLink size={20}/>
                            </a>
                        )}
                    </div>
                  </ScrollReveal>
              </div>

              {/* Text Content */}
              <div className="lg:col-span-2 space-y-12 order-1 lg:order-2">
                  <ScrollReveal delay={0.1}>
                      <h2 className="text-3xl font-bold mb-6">Overview</h2>
                      <p className={`text-lg md:text-xl leading-relaxed ${isSoftware ? 'text-gray-300' : 'text-gray-600'}`}>
                          {project.description}
                      </p>
                  </ScrollReveal>

                  <ScrollReveal delay={0.2}>
                      <h2 className="text-2xl font-bold mb-6">Key Results</h2>
                      <div className="grid sm:grid-cols-3 gap-6">
                          {project.stats?.map((stat, i) => (
                              <div key={i} className={`p-6 rounded-2xl text-center ${
                                  isSoftware ? 'bg-white/5 border border-white/5' : 'bg-brand-light/20 border border-brand-primary/10'
                              }`}>
                                  <div className={`text-3xl font-bold mb-2 ${isSoftware ? 'text-brand-accent' : 'text-brand-primary'}`}>
                                      {stat.value}
                                  </div>
                                  <div className="text-xs uppercase tracking-wide opacity-60 font-bold">
                                      {stat.label}
                                  </div>
                              </div>
                          ))}
                      </div>
                  </ScrollReveal>
              </div>
          </div>
          
          {/* Gallery Section - Full Width (Outside Grid) */}
          <div className="mb-20">
              <ScrollReveal delay={0.3} width="100%">
                  <div className="flex items-center justify-between mb-8">
                     <h2 className="text-2xl font-bold">Project Gallery</h2>
                     <div className="hidden md:flex gap-2 text-xs font-bold uppercase tracking-widest opacity-50">
                        <span>Drag to explore</span> <ArrowRight size={14}/>
                     </div>
                  </div>
                  
                  {/* Draggable Container */}
                  <div 
                    ref={scrollRef}
                    className="flex gap-6 overflow-x-auto pb-8 -mx-4 px-4 md:mx-0 md:px-0 cursor-grab active:cursor-grabbing scrollbar-hide"
                    onMouseDown={handleMouseDown}
                    onMouseLeave={handleMouseLeave}
                    onMouseUp={handleMouseUp}
                    onMouseMove={handleMouseMove}
                    style={{ scrollBehavior: 'auto' }} // Disable smooth scrolling for direct dragging feel
                  >
                      {project.gallery?.map((img, i) => (
                          <div key={i} className="w-[85vw] h-[50vw] md:w-[600px] md:h-[400px] flex-shrink-0 rounded-2xl overflow-hidden shadow-2xl relative group select-none">
                              <img 
                                src={img} 
                                alt={`Gallery ${i+1}`} 
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 pointer-events-none" 
                              />
                          </div>
                      ))}
                  </div>
              </ScrollReveal>
          </div>

          {/* Contact CTA Section - Full Width (Outside Grid) */}
          <ScrollReveal delay={0.4} width="100%">
              <div className={`p-8 md:p-16 rounded-[2rem] text-center relative overflow-hidden ${
                  isSoftware 
                  ? 'bg-gradient-to-br from-white/10 to-transparent border border-white/10' 
                  : 'bg-gradient-to-br from-brand-primary/10 to-brand-light/30 border border-brand-primary/10'
              }`}>
                  {/* Decorative Background */}
                  <div className={`absolute -top-20 -right-20 w-64 h-64 rounded-full blur-[80px] opacity-30 ${isSoftware ? 'bg-brand-primary' : 'bg-brand-dark'}`}></div>
                  <div className={`absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t ${isSoftware ? 'from-black/20' : 'from-white/50'} to-transparent`}></div>
                  
                  <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10">Ready to build something similar?</h2>
                  <p className={`text-lg md:text-xl mb-10 max-w-2xl mx-auto relative z-10 ${isSoftware ? 'text-gray-400' : 'text-gray-600'}`}>
                      Let's collaborate to bring your vision to life. From concept to launch, we are your partners in innovation.
                  </p>
                  <button 
                      onClick={() => navigate('/contact')}
                      className={`px-10 py-5 rounded-xl font-bold text-lg transition-all hover:scale-105 hover:shadow-2xl relative z-10 flex items-center gap-3 mx-auto shadow-xl ${
                          isSoftware
                          ? 'bg-brand-primary text-black hover:bg-white hover:shadow-brand-primary/20'
                          : 'bg-brand-dark text-white hover:bg-brand-primary hover:shadow-brand-dark/20'
                      }`}
                  >
                      Start Your Project <ArrowRight size={20} />
                  </button>
              </div>
          </ScrollReveal>
      </div>
    </div>
  );
};

export default ProjectDetailsPage;