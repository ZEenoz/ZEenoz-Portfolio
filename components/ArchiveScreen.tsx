
import React, { useState } from 'react';
import { Project } from '../types';
import { PROJECTS } from '../constants';

interface ArchiveScreenProps {
  onViewProject: (p: Project) => void;
}

const ArchiveScreen: React.FC<ArchiveScreenProps> = ({ onViewProject }) => {
  const [filter, setFilter] = useState<'ALL' | 'DEPLOYED' | 'BETA' | 'MAINTENANCE'>('ALL');

  const filteredProjects = PROJECTS.filter(p => filter === 'ALL' || p.status === filter);

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 border-b border-primary/20 pb-8">
         <div>
            <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-2">PROJECT_ARCHIVE</h1>
            <p className="text-primary/70 font-mono text-xs uppercase tracking-widest">Accessing repository: root/historical_projects/*</p>
         </div>
         <div className="flex gap-2 bg-surface-dark border border-primary/10 p-1 rounded-lg">
            {(['ALL', 'DEPLOYED', 'BETA', 'MAINTENANCE'] as const).map(f => (
               <button 
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded text-[10px] font-bold tracking-widest transition-all ${filter === f ? 'bg-primary text-black' : 'text-white/40 hover:text-white'}`}
               >
                  {f}
               </button>
            ))}
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
         {filteredProjects.map(project => (
            <div 
               key={project.id}
               onClick={() => onViewProject(project)}
               className="group bg-surface-dark/40 border border-primary/10 rounded-xl overflow-hidden cursor-pointer hover:border-primary/50 transition-all duration-300 relative"
            >
               <div className="aspect-[16/10] overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-500">
                  <img src={project.imageUrl} className="w-full h-full object-cover" alt={project.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                  <div className="absolute top-4 left-4">
                     <span className="text-[9px] bg-black/80 text-primary border border-primary/30 px-2 py-0.5 rounded font-mono uppercase">
                        {project.id}
                     </span>
                  </div>
               </div>
               <div className="p-6 space-y-3">
                  <div className="flex justify-between items-start">
                     <h3 className="text-white font-bold text-xl uppercase tracking-tight group-hover:text-primary transition-colors">{project.name}</h3>
                     <span className="text-[9px] text-primary/50 font-mono">#{project.timeline.split(' ')[0]}</span>
                  </div>
                  <p className="text-white/40 text-sm leading-relaxed line-clamp-2">{project.tagline}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                     {project.technologies.slice(0, 3).map(tech => (
                        <span key={tech} className="text-[9px] text-white/20 border border-white/5 px-2 py-0.5 rounded font-mono uppercase italic">
                           {tech}
                        </span>
                     ))}
                  </div>
               </div>
               
               {/* Hover Overlay Visual */}
               <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity"></div>
            </div>
         ))}
      </div>

      {filteredProjects.length === 0 && (
         <div className="py-24 text-center">
            <span className="material-symbols-outlined text-white/10 text-6xl mb-4">search_off</span>
            <p className="text-white/30 font-mono tracking-widest uppercase">No data blocks found matching criteria.</p>
         </div>
      )}
    </div>
  );
};

export default ArchiveScreen;
