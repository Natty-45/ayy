import React, { useState } from 'react';
import { Division, PortfolioItem } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Calendar, Tag, Layers, ArrowRight } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import { projectsData } from '../data/portfolio';
import { useNavigate } from 'react-router-dom';

interface WorkPageProps {
  division: Division;
}

const WorkPage: React.FC<WorkPageProps> = ({ division }) => {
  const isSoftware = division === Division.SOFTWARE;
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const navigate = useNavigate();
  
  const projects = projectsData[division];
  const bgColor = isSoftware ? 'bg-[#050505]' : 'bg-white';
  const textColor = isSoftware ? 'text-white' : 'text-brand-dark';

  const handleNavigateToDetails = (id: string | number) => {
     const path = isSoftware ? `/software/work/${id}` : `/work/${id}`;
     navigate(path);
  };

  return (
    <div className={`min-h-screen ${bgColor} ${textColor} transition-colors duration-500`}>
      {/* Interactive Background for Marketing */}
      {!isSoftware && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-light/30 rounded-full blur-[100px] -z-10 translate-x-1/3 -translate-y-1/3"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[80px] -z-10 -translate-x-1/3 translate-y-1/3"></div>
        </div>
      )}

      {/* Grid Pattern for Software */}
      {isSoftware && (
        <div className="fixed inset-0 software-grid opacity-20 pointer-events-none"></div>
      )}

      <div className="max-w-7xl mx-auto px-4 pt-32 pb-24 relative z-10">
        <ScrollReveal>
          <div className="mb-20">
            <h6 className={`text-sm font-bold tracking-widest uppercase mb-4 ${isSoftware ? 'text-brand-accent' : 'text-brand-primary'}`}>
                Selected Works
            </h6>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              {isSoftware ? 'Codebase & Architecture' : 'Campaigns & Creations'}
            </h1>
            <p className={`text-xl md:text-2xl max-w-2xl ${isSoftware ? 'text-gray-400' : 'text-gray-600'}`}>
              {isSoftware 
                ? 'A collection of high-performance applications and systems engineered for scale.' 
                : 'A showcase of strategic creativity that builds brands and drives revenue.'}
            </p>
          </div>
        </ScrollReveal>

        <div className={`grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 md:gap-y-24`}>
          {projects.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 0.1}>
              <motion.div
                layoutId={`card-container-${project.id}`}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer"
                whileHover={{ y: -10 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                {/* Image Container */}
                <div className={`relative aspect-[4/3] overflow-hidden mb-8 ${isSoftware ? 'rounded-lg border border-white/10' : 'rounded-2xl shadow-lg'}`}>
                    <div className={`absolute inset-0 z-10 transition-opacity duration-500 ${isSoftware ? 'bg-black/20 group-hover:bg-transparent' : 'bg-brand-dark/0 group-hover:bg-brand-dark/10'}`} />
                    <motion.img
                        layoutId={`project-image-${project.id}`}
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    {/* Hover Overlay Button */}
                    <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className={`px-6 py-3 rounded-full backdrop-blur-md flex items-center gap-2 font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 ${
                            isSoftware ? 'bg-black/60 text-white border border-brand-accent/50' : 'bg-white/90 text-brand-dark shadow-xl'
                        }`}>
                            Quick View <ArrowUpRight size={16} />
                        </div>
                    </div>
                </div>

                {/* Text Content */}
                <div className="space-y-2">
                    <div className="flex justify-between items-start">
                        <motion.h3 
                            layoutId={`project-title-${project.id}`}
                            className={`text-2xl md:text-3xl font-bold group-hover:text-brand-primary transition-colors`}
                        >
                            {project.title}
                        </motion.h3>
                        <span className={`text-xs font-mono py-1 px-2 rounded border ${
                            isSoftware 
                            ? 'border-white/20 text-gray-400' 
                            : 'border-brand-dark/10 text-gray-500 bg-gray-50'
                        }`}>
                            {project.year}
                        </span>
                    </div>
                    <p className={`text-lg font-medium ${isSoftware ? 'text-brand-accent' : 'text-gray-500'}`}>
                        {project.category}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-4 opacity-60 group-hover:opacity-100 transition-opacity">
                        {project.tags?.slice(0, 3).map((tag, i) => (
                            <span key={i} className="text-xs uppercase tracking-wider">{tag}{i < 2 ? ' • ' : ''}</span>
                        ))}
                    </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 md:p-8"
            >
              <motion.div
                layoutId={`card-container-${selectedProject.id}`}
                className={`w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl relative ${
                    isSoftware ? 'bg-[#111] border border-white/10 text-white' : 'bg-white text-brand-dark shadow-2xl'
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button 
                    onClick={() => setSelectedProject(null)}
                    className={`absolute top-6 right-6 z-30 p-2 rounded-full transition-colors ${
                        isSoftware ? 'bg-white/10 hover:bg-white/20' : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                >
                    <X size={24} />
                </button>

                <div className="grid md:grid-cols-2">
                    {/* Image Side */}
                    <div className="relative h-64 md:h-auto">
                        <motion.img
                            layoutId={`project-image-${selectedProject.id}`}
                            src={selectedProject.image}
                            alt={selectedProject.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60" />
                        <div className="absolute bottom-8 left-8 text-white z-10 md:hidden">
                            <h2 className="text-3xl font-bold">{selectedProject.title}</h2>
                            <p className="opacity-80">{selectedProject.category}</p>
                        </div>
                    </div>

                    {/* Content Side */}
                    <div className="p-8 md:p-12 space-y-8">
                        <div className="hidden md:block">
                             <motion.h2 
                                layoutId={`project-title-${selectedProject.id}`}
                                className="text-4xl md:text-5xl font-bold mb-2"
                             >
                                {selectedProject.title}
                             </motion.h2>
                             <p className={`text-xl ${isSoftware ? 'text-brand-accent' : 'text-brand-primary'}`}>
                                {selectedProject.category}
                             </p>
                        </div>

                        {/* Description */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-widest mb-3 opacity-50">The Challenge & Solution</h3>
                            <p className={`text-lg leading-relaxed ${isSoftware ? 'text-gray-300' : 'text-gray-600'}`}>
                                {selectedProject.description}
                            </p>
                        </div>

                        {/* Stats Grid */}
                        {selectedProject.stats && (
                            <div className={`grid grid-cols-3 gap-4 p-6 rounded-2xl ${
                                isSoftware ? 'bg-white/5 border border-white/5' : 'bg-brand-light/30 border border-brand-primary/10'
                            }`}>
                                {selectedProject.stats.map((stat, i) => (
                                    <div key={i} className="text-center">
                                        <div className={`text-2xl font-bold mb-1 ${isSoftware ? 'text-white' : 'text-brand-dark'}`}>
                                            {stat.value}
                                        </div>
                                        <div className="text-xs uppercase tracking-wide opacity-60">
                                            {stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Meta Info */}
                        <div className="grid grid-cols-2 gap-6 text-sm">
                            <div>
                                <h4 className="flex items-center gap-2 font-bold mb-2 opacity-70">
                                    <Layers size={16}/> Tech Stack
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {selectedProject.tags?.map((tag, i) => (
                                        <span key={i} className={`px-2 py-1 rounded text-xs font-medium border ${
                                            isSoftware 
                                            ? 'bg-brand-primary/10 border-brand-primary/20 text-brand-primary' 
                                            : 'bg-gray-100 border-gray-200 text-gray-700'
                                        }`}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h4 className="flex items-center gap-2 font-bold mb-2 opacity-70">
                                    <Calendar size={16}/> Year
                                </h4>
                                <p>{selectedProject.year}</p>
                                <h4 className="flex items-center gap-2 font-bold mt-4 mb-2 opacity-70">
                                    <Tag size={16}/> Client
                                </h4>
                                <p>{selectedProject.client}</p>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="pt-4">
                            <button 
                                onClick={() => handleNavigateToDetails(selectedProject.id)}
                                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                                isSoftware
                                ? 'bg-brand-primary text-black hover:bg-brand-accent'
                                : 'bg-brand-dark text-white hover:bg-brand-primary hover:shadow-lg'
                            }`}>
                                Show More Details <ArrowRight size={20}/>
                            </button>
                        </div>
                    </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WorkPage;