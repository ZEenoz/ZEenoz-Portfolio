
import React from 'react';
import { Project } from '../types';

interface ProjectDetailScreenProps {
  project: Project;
  onBack: () => void;
}

const ProjectDetailScreen: React.FC<ProjectDetailScreenProps> = ({ project, onBack }) => {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12">
      {/* Breadcrumbs & Navigation */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-primary/20 pb-6 mb-12">
        <div className="flex items-center gap-3 text-sm font-mono">
          <button onClick={onBack} className="text-white/50 hover:text-primary transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">folder_open</span>
            root
          </button>
          <span className="text-white/20">/</span>
          <span className="text-white/50">projects</span>
          <span className="text-white/20">/</span>
          <span className="text-primary font-bold uppercase tracking-widest">{project.id}.exe</span>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/30 rounded">
              <span className="size-2 bg-primary rounded-full animate-pulse"></span>
              <span className="text-[10px] font-bold text-primary tracking-widest uppercase">System_Online</span>
           </div>
           <span className="text-[10px] text-white/30 font-mono tracking-widest">ID: #8492-AX</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Info Column */}
        <div className="lg:col-span-5 flex flex-col gap-10">
           <div className="border-l-4 border-primary pl-8 py-2">
              <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-4">
                 {project.name.split('_')[0]}<span className="text-primary">_{project.name.split('_')[1] || 'PROJ'}</span>
              </h1>
              <p className="text-white/70 text-lg leading-relaxed font-light">
                 {project.tagline}
              </p>
           </div>

           <div className="flex flex-wrap gap-4">
              {project.demoUrl ? (
                <a 
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-primary text-background-dark py-4 rounded font-bold uppercase tracking-widest text-xs hover:bg-[#34f073] transition-all flex items-center justify-center gap-3 shadow-xl shadow-primary/20"
                >
                   <span className="material-symbols-outlined">rocket_launch</span>
                   INIT_LIVE_DEMO
                </a>
              ) : (
                <button className="flex-1 bg-primary/20 text-primary/40 py-4 rounded font-bold uppercase tracking-widest text-xs cursor-not-allowed flex items-center justify-center gap-3">
                   <span className="material-symbols-outlined">rocket_launch</span>
                   NO_LIVE_DEMO
                </button>
              )}
              
              {project.sourceUrl ? (
                <a 
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 border border-primary/30 text-primary py-4 rounded font-bold uppercase tracking-widest text-xs hover:bg-primary/10 transition-all flex items-center justify-center gap-3 font-mono"
                >
                   <span className="material-symbols-outlined">code</span>
                   VIEW_SOURCE
                </a>
              ) : (
                <button className="flex-1 border border-primary/10 text-primary/20 py-4 rounded font-bold uppercase tracking-widest text-xs cursor-not-allowed flex items-center justify-center gap-3 font-mono">
                   <span className="material-symbols-outlined">code</span>
                   SOURCE_LOCKED
                </button>
              )}
           </div>

           {/* System Specs */}
           <div className="bg-surface-dark/50 p-8 rounded-xl border border-primary/20 relative group">
              <h3 className="text-white text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                 <span className="material-symbols-outlined text-primary">memory</span>
                 SYSTEM_SPECS
              </h3>
              <div className="space-y-6">
                 {[
                   { label: 'ROLE', value: project.role },
                   { label: 'TIMELINE', value: project.timeline },
                   { label: 'CLIENT', value: project.client },
                   { label: 'STATUS', value: project.status, isStatus: true }
                 ].map((item, idx) => (
                    <div key={idx} className={`grid grid-cols-[100px_1fr] ${idx !== 3 ? 'border-b border-primary/10 pb-4' : ''}`}>
                       <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
                       <span className={`text-sm ${item.isStatus ? 'text-primary font-bold' : 'text-white'}`}>{item.value}</span>
                    </div>
                 ))}
              </div>
              {/* Corner accent for hacker-border look */}
              <div className="absolute top-0 left-0 size-3 border-t-2 border-l-2 border-primary"></div>
              <div className="absolute bottom-0 right-0 size-3 border-b-2 border-r-2 border-primary"></div>
           </div>

           {/* Technologies */}
           <div>
              <p className="text-white/30 text-[10px] uppercase tracking-widest font-mono mb-4">Technologies_Detected:</p>
              <div className="flex flex-wrap gap-3">
                 {project.technologies.map(tech => (
                    <span key={tech} className="px-4 py-2 bg-surface-dark border border-primary/10 rounded font-mono text-xs text-white/80 hover:border-primary/50 transition-colors cursor-default">
                       {tech}
                    </span>
                 ))}
              </div>
           </div>
        </div>

        {/* Right Gallery & Brief Column */}
        <div className="lg:col-span-7 flex flex-col gap-8">
           {/* Main Image */}
           <div className="aspect-video w-full rounded-xl border border-primary/20 overflow-hidden relative group shadow-2xl">
              <img 
                 src={project.imageUrl} 
                 alt={project.name} 
                 className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute bottom-6 left-6 flex items-center gap-3">
                 <span className="px-2 py-1 bg-black/70 backdrop-blur-md text-[10px] text-primary border border-primary/30 rounded font-mono uppercase tracking-widest">
                    Preview_Image_01
                 </span>
              </div>
           </div>

           {/* Secondary Grid */}
           <div className="grid grid-cols-2 gap-6">
              {project.secondaryImages.map((img, idx) => (
                <div key={idx} className="aspect-video rounded-xl border border-primary/20 overflow-hidden relative group">
                   <img 
                     src={img} 
                     alt={`Sub ${idx}`} 
                     className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                   />
                   <div className="absolute top-3 right-3 p-1.5 bg-black/60 rounded cursor-pointer hover:bg-primary hover:text-black transition-all">
                      <span className="material-symbols-outlined text-sm">fullscreen</span>
                   </div>
                </div>
              ))}
              {!project.secondaryImages.length && (
                <div className="col-span-2 aspect-video flex items-center justify-center bg-surface-dark border border-dashed border-primary/20 rounded-xl">
                   <p className="text-white/20 font-mono text-xs tracking-widest italic uppercase">Waiting for further telemetry...</p>
                </div>
              )}
           </div>

           {/* Mission Brief */}
           <div className="bg-surface-dark/30 p-10 rounded-xl border border-primary/10 mt-4 relative overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                 <h3 className="text-white font-bold uppercase tracking-widest flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">description</span>
                    MISSION_BRIEF
                 </h3>
                 <span className="text-[10px] text-white/20 font-mono tracking-widest uppercase">TXT_READ_ONLY</span>
              </div>
              <p className="text-white/60 text-base leading-8 font-light italic">
                 "{project.missionBrief}"
              </p>
              <p className="text-white/40 text-sm leading-relaxed mt-6">
                 Optimization protocols were deployed across all network nodes to ensure a consistent 60fps throughput on average processing units. The visual narrative leverages high-contrast shaders to simulate an authentic terminal OS environment.
              </p>
              
              {/* Subtle background graphic */}
              <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none">
                 <span className="material-symbols-outlined text-[120px]">terminal</span>
              </div>
           </div>
        </div>
      </div>

      {/* Footer Nav */}
      <div className="mt-16 border-t border-primary/20 pt-10 flex justify-between items-center">
         <button onClick={onBack} className="group flex items-center gap-4 text-white/40 hover:text-white transition-all text-left">
            <div className="p-3 border border-primary/20 rounded group-hover:border-primary group-hover:bg-primary/10 transition-all">
               <span className="material-symbols-outlined text-xl">arrow_back</span>
            </div>
            <div className="flex flex-col">
               <span className="text-[10px] uppercase tracking-widest text-primary/40 group-hover:text-primary">Return_Main</span>
               <span className="text-sm font-bold font-mono">ARCHIVE_ROOT</span>
            </div>
         </button>
         <div className="hidden md:flex gap-2">
            <div className="size-2 rounded-full bg-primary"></div>
            <div className="size-2 rounded-full bg-white/10"></div>
            <div className="size-2 rounded-full bg-white/10"></div>
         </div>
         <button className="group flex items-center gap-4 text-white/40 hover:text-white transition-all text-right opacity-50 cursor-not-allowed">
            <div className="flex flex-col">
               <span className="text-[10px] uppercase tracking-widest text-primary/40">Next_Project</span>
               <span className="text-sm font-bold font-mono">LOCKED_FILE</span>
            </div>
            <div className="p-3 border border-white/5 rounded">
               <span className="material-symbols-outlined text-xl">lock</span>
            </div>
         </button>
      </div>
    </div>
  );
};

export default ProjectDetailScreen;
