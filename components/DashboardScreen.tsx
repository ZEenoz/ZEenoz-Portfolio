
import React from 'react';
import { Project } from '../types';
import { PROJECTS, SKILLS } from '../constants';

interface DashboardScreenProps {
  onViewProject: (p: Project) => void;
  onViewProfile: () => void;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({ onViewProject, onViewProfile }) => {
  return (
    <div className="relative min-h-screen">
      {/* Background Perspective Grid */}
      <div className="fixed inset-0 z-0 bg-grid-pattern bg-perspective-grid pointer-events-none opacity-20"></div>
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-8 flex flex-col lg:flex-row gap-8">
        {/* Left Sidebar */}
        <aside className="w-full lg:w-72 flex flex-col gap-6 shrink-0 order-2 lg:order-1">
          {/* System Status */}
          <div className="bg-surface-dark/70 backdrop-blur-xl rounded-lg border border-primary/20 p-5 flex flex-col gap-4 shadow-xl">
             <div className="flex items-center justify-between border-b border-primary/10 pb-3">
                <h3 className="text-sm font-bold text-white tracking-wider flex items-center gap-2">
                   <span className="material-symbols-outlined text-primary text-lg">dns</span>
                   SYS_STATUS
                </h3>
                <div className="size-2 rounded-full bg-primary animate-pulse"></div>
             </div>
             <div className="space-y-4">
                <div className="bg-background-dark/50 p-3 rounded border border-primary/10">
                   <p className="text-[10px] text-white/50 uppercase mb-1 font-mono">Uptime</p>
                   <div className="flex items-end justify-between">
                      <p className="text-xl font-bold text-white font-mono">99.9<span className="text-primary text-sm">%</span></p>
                      <span className="text-primary text-[10px] bg-primary/10 px-1 rounded">+0.1%</span>
                   </div>
                </div>
                <div className="bg-background-dark/50 p-3 rounded border border-primary/10">
                   <p className="text-[10px] text-white/50 uppercase mb-1 font-mono">Memory Load</p>
                   <div className="flex items-end justify-between">
                      <p className="text-xl font-bold text-white font-mono">12<span className="text-white/50 text-sm">%</span></p>
                      <span className="text-primary/70 text-[10px] font-mono">stable</span>
                   </div>
                   <div className="w-full bg-white/10 h-1 mt-2 rounded-full overflow-hidden">
                      <div className="bg-primary h-full w-[12%]"></div>
                   </div>
                </div>
             </div>
          </div>

          {/* Quick Stats Matrix */}
          <div className="bg-surface-dark/70 backdrop-blur-xl rounded-lg border border-primary/20 overflow-hidden shadow-xl">
             <div className="bg-[#0b140e] px-4 py-2 border-b border-primary/20 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-sm">bolt</span>
                <span className="text-[10px] text-primary/70 font-mono">core_vitality.env</span>
             </div>
             <div className="p-5 font-mono text-xs space-y-4">
                {SKILLS.slice(0, 3).map(skill => (
                  <div key={skill.name} className="space-y-1.5">
                     <div className="flex justify-between text-white/80">
                        <span>{skill.name}</span>
                        <span className="text-primary">{skill.level}%</span>
                     </div>
                     <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                        <div 
                          className="bg-primary h-full shadow-[0_0_8px_#13ec5b]"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        </aside>

        {/* Main Center Area */}
        <main className="flex-1 flex flex-col gap-8 order-1 lg:order-2">
           {/* Welcome Hero Section */}
           <div className="bg-surface-dark/70 backdrop-blur-xl rounded-lg border border-primary/20 overflow-hidden shadow-2xl flex flex-col md:flex-row">
              <div className="md:w-1/3 relative min-h-[240px] border-b md:border-b-0 md:border-r border-primary/20 bg-black">
                 <div 
                   className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-luminosity"
                   style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAHQGYb7LEUaPATsOMU8qcPTPdLAWLPhGo7R9dtF8JA5UnAcv_gFl5ask_fZTEopGu3TUfaPRf6RfjXFBQkgYJcpCKT3oJVodUkaDWJuVCmrn24PIkBStShMqKBV7I4L3no8_pOaaTijxhzfZNV8Ank70pbsbeFrI_9__MIF2rFioZKUeXSB7uIQD5SRA573iQh1YEPKyiDyH1_6SGH8zL9ZGpbUl0Z_ffTc7PdJsh_sv9VS2lT7V6_VH0hqtsUeCiyzYfUw5JRFg')` }}
                 ></div>
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                 <div className="absolute bottom-4 left-4 font-mono text-[10px] text-primary animate-pulse uppercase tracking-widest">
                    &gt; UPLINK_SYNCED
                 </div>
              </div>
              <div className="md:w-2/3 p-8 md:p-12 flex flex-col justify-center bg-[#050a07]/80">
                 <h1 className="text-white text-4xl md:text-5xl font-black leading-tight tracking-tight mb-4 uppercase">
                    SYSTEM <span className="text-primary">ACTIVE</span>
                 </h1>
                 <p className="text-white/70 text-sm md:text-base font-mono leading-relaxed border-l-2 border-primary/50 pl-4 mb-6 italic">
                    Accessing mainframe ZEenoz_v2.4.0...<br/>
                    Remote handshake initialized.<br/>
                    <span className="text-primary font-bold uppercase">&gt; AUTH_SUCCESS</span>
                 </p>
                 <div className="flex flex-wrap gap-4">
                    <button 
                      onClick={onViewProfile}
                      className="h-11 px-8 bg-primary text-background-dark text-xs font-bold tracking-widest hover:bg-[#34f073] hover:shadow-[0_0_20px_rgba(19,236,91,0.5)] transition-all uppercase rounded"
                    >
                      READ_ABOUT_ME
                    </button>
                    <button 
                       className="h-11 px-8 border border-primary/30 text-primary text-xs font-bold tracking-widest hover:bg-primary/10 hover:border-primary transition-all uppercase rounded font-mono"
                    >
                      DIAGNOSTICS
                    </button>
                 </div>
              </div>
           </div>

           {/* Projects Header */}
           <div className="flex items-center justify-between border-b border-primary/20 pb-4">
              <h2 className="text-white text-xl font-bold tracking-tight flex items-center gap-3">
                 <span className="text-primary font-mono">&gt;</span> RECENT_NODES
              </h2>
              <span className="text-xs font-mono text-white/40 hidden sm:block uppercase">directory: root/projects/*</span>
           </div>

           {/* Project Grid */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECTS.slice(0, 2).map(project => (
                <div 
                  key={project.id}
                  onClick={() => onViewProject(project)}
                  className="group cursor-pointer bg-background-dark/60 backdrop-blur-md border border-primary/20 rounded-lg p-4 hover:border-primary/60 hover:shadow-[0_0_30px_rgba(19,236,91,0.1)] transition-all duration-300"
                >
                  <div className="aspect-video w-full rounded border border-white/10 overflow-hidden relative mb-4">
                     <img 
                       src={project.imageUrl} 
                       alt={project.name}
                       className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                     />
                     <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <div className="space-y-2">
                     <div className="flex justify-between items-start">
                        <h4 className="text-white font-bold text-lg group-hover:text-primary transition-colors">{project.name}</h4>
                        <span className={`text-[9px] uppercase border px-1.5 py-0.5 rounded font-bold ${
                          project.status === 'DEPLOYED' ? 'border-primary text-primary bg-primary/10' :
                          project.status === 'BETA' ? 'border-blue-500 text-blue-500 bg-blue-500/10' :
                          'border-yellow-500 text-yellow-500 bg-yellow-500/10'
                        }`}>
                           {project.status}
                        </span>
                     </div>
                     <p className="text-white/50 text-xs line-clamp-2 leading-relaxed">{project.tagline}</p>
                  </div>
                </div>
              ))}
           </div>
           
           <button 
             onClick={() => onViewProfile()} // Redirecting to show "More" feel
             className="w-full py-4 border border-dashed border-primary/20 text-primary/50 text-xs font-mono tracking-widest hover:border-primary/60 hover:text-primary transition-all uppercase flex items-center justify-center gap-3"
           >
              <span>ACCESS_FULL_ARCHIVE_NODE</span>
              <span className="material-symbols-outlined text-sm">open_in_new</span>
           </button>
        </main>
      </div>
    </div>
  );
};

export default DashboardScreen;
