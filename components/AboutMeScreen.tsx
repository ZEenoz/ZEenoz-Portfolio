
import React from 'react';
// Added motion import from framer-motion to fix 'Cannot find name motion' error
import { motion } from 'framer-motion';
import { SKILLS } from '../constants';

const AboutMeScreen: React.FC = () => {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 flex flex-col gap-10">
           {/* Terminal Identity Header */}
           <div className="bg-surface-dark border border-primary/20 p-8 rounded-xl relative overflow-hidden group">
              <div className="flex flex-col md:flex-row gap-10 items-start relative z-10">
                 <div className="w-full md:w-56 aspect-square rounded-lg border border-primary/30 overflow-hidden relative bg-black">
                    <img 
                       src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3Com61mDOat9vGdflIDuFfQSv5Kcoke0yFOn1-PyeOyggvTfIOaslpnqD2Wan02cQ2hJObLbS-EwUIOvsIH03GkxdZ3q1WNVSb8CMoySlsrVoreRmYym3mOIcVSV0SVA6ieny6OASvaITCnTH1Qt7pLQlt1FO5SlP2ov02laC-5uo31MVPum31v3rfH5uUC9zAqpakpoKw_jCtICf8P4C8H1fYdyfMm4ZIXID0kRnO0ACYB39wq3IB0vAGyq-3CHsYCZvwdQo_g" 
                       className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                       alt="Operator Zeno"
                    />
                    <div className="absolute inset-0 border-[8px] border-black/20 pointer-events-none"></div>
                    <div className="absolute bottom-2 right-2 bg-primary text-black text-[9px] px-2 py-0.5 rounded font-bold uppercase font-mono">
                       ACTIVE_NODE
                    </div>
                 </div>
                 <div className="flex flex-col flex-1 gap-4">
                    <div className="space-y-1">
                       <p className="text-primary font-mono text-[10px] uppercase tracking-[0.3em]">Identity_Detected</p>
                       <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight">Zeno <span className="text-primary">"ZEenoz"</span> Architect</h1>
                    </div>
                    <p className="text-white/60 font-mono text-sm leading-relaxed">
                       A cyber-centric architect of digital realms. Specializing in high-performance web systems and interactive 3D ecosystems.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                       {['FULL_STACK', '3D_RENDERER', 'SEC_OPERATIONS', 'UIX_SPECIALIST'].map(tag => (
                          <span key={tag} className="text-[10px] bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded font-mono">
                             {tag}
                          </span>
                       ))}
                    </div>
                 </div>
              </div>
              <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                 <span className="material-symbols-outlined text-[120px]">fingerprint</span>
              </div>
           </div>

           {/* Professional History / Story */}
           <div className="space-y-8">
              <h2 className="text-white text-xl font-bold tracking-widest border-b border-primary/20 pb-4 flex items-center gap-3 uppercase">
                 <span className="text-primary font-mono">&gt;</span> LOGS: BIOGRAPHICAL_DATA
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="bg-surface-dark/40 p-6 rounded-lg border border-white/5 space-y-4">
                    <h3 className="text-primary font-mono text-xs uppercase tracking-widest">Early_Inception</h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                       Started in the early 2010s, reverse-engineering terminal interfaces and building lightweight browsers. Transitioned from script-kiddie to full-system architect within the first 5 years of active deployment.
                    </p>
                 </div>
                 <div className="bg-surface-dark/40 p-6 rounded-lg border border-white/5 space-y-4">
                    <h3 className="text-primary font-mono text-xs uppercase tracking-widest">Core_Philosophy</h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                       Systems should be immersive. Code is poetry, and the UI is its delivery system. I prioritize aesthetics and performance equally to create digital experiences that feel tangible.
                    </p>
                 </div>
              </div>
              <div className="bg-surface-dark/40 p-8 rounded-lg border border-white/5 font-mono text-xs leading-8 text-white/40">
                 <span className="text-primary">0x001:</span> Investigating WebGL potential for enterprise dashboards.<br/>
                 <span className="text-primary">0x002:</span> Deployed several high-traffic commerce platforms with brutalist design.<br/>
                 <span className="text-primary">0x003:</span> Current focus: Bridging LLM capabilities with interactive 3D terminals.
              </div>
           </div>
        </div>

        {/* Right Stats Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-8">
           <div className="bg-surface-dark/60 backdrop-blur-md rounded-xl border border-primary/20 p-8 space-y-8 sticky top-24">
              <h3 className="text-white text-sm font-bold uppercase tracking-widest flex items-center gap-2 border-b border-primary/10 pb-4">
                 <span className="material-symbols-outlined text-primary text-lg">assessment</span>
                 ATTR_MATRICES
              </h3>
              <div className="space-y-6">
                 {SKILLS.map(skill => (
                    <div key={skill.name} className="space-y-2">
                       <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest text-white/70">
                          <span>{skill.name}</span>
                          <span className="text-primary">{skill.level}%</span>
                       </div>
                       <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden border border-primary/10">
                          <motion.div 
                             initial={{ width: 0 }}
                             animate={{ width: `${skill.level}%` }}
                             transition={{ duration: 1.5, ease: "easeOut" }}
                             className="h-full bg-primary shadow-[0_0_10px_#13ec5b]"
                          />
                       </div>
                    </div>
                 ))}
              </div>

              <div className="pt-6 border-t border-primary/10">
                 <p className="text-[10px] text-white/30 uppercase tracking-widest font-mono mb-4">Hardware_Specs:</p>
                 <div className="grid grid-cols-2 gap-4 text-[10px] font-mono">
                    <div className="text-white/50">CPU: <span className="text-primary">M3_MAX</span></div>
                    <div className="text-white/50">MEM: <span className="text-primary">128GB</span></div>
                    <div className="text-white/50">OS: <span className="text-primary">ARCH_KRNL</span></div>
                    <div className="text-white/50">CON: <span className="text-primary">GIGABIT</span></div>
                 </div>
              </div>

              <div className="p-4 bg-primary/5 border border-dashed border-primary/20 rounded-lg text-center">
                 <p className="text-[10px] text-primary/60 font-mono uppercase tracking-widest">Awaiting_Neural_Handshake</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMeScreen;
