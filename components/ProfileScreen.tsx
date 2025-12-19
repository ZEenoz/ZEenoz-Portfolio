
import React from 'react';

const ProfileScreen: React.FC = () => {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Profile Info */}
        <div className="lg:col-span-7 flex flex-col gap-10">
           {/* Code-style header */}
           <div className="border-l-4 border-primary bg-surface-dark/40 p-6 rounded-r-lg">
              <h1 className="text-white text-4xl md:text-5xl font-black font-mono tracking-tighter mb-2">
                 <span className="text-primary">const</span> WHO_AM_I = <span className="text-yellow-400">"ZEenoz"</span>;
              </h1>
              <p className="text-white/50 text-sm font-mono flex items-center gap-2">
                 <span className="size-2 rounded-full bg-primary animate-pulse"></span>
                 // System Status: Online | Synchronizing User Data...
              </p>
           </div>

           {/* Profile Card */}
           <div className="bg-surface-dark border border-border-dark rounded-xl p-8 shadow-2xl relative overflow-hidden group">
              <div className="flex flex-col md:flex-row gap-10 items-start relative z-10">
                 <div className="w-full md:w-48 aspect-square rounded-lg border border-primary/20 overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 bg-black">
                    <img 
                       src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3Com61mDOat9vGdflIDuFfQSv5Kcoke0yFOn1-PyeOyggvTfIOaslpnqD2Wan02cQ2hJObLbS-EwUIOvsIH03GkxdZ3q1WNVSb8CMoySlsrVoreRmYym3mOIcVSV0SVA6ieny6OASvaITCnTH1Qt7pLQlt1FO5SlP2ov02laC-5uo31MVPum31v3rfH5uUC9zAqpakpoKw_jCtICf8P4C8H1fYdyfMm4ZIXID0kRnO0ACYB39wq3IB0vAGyq-3CHsYCZvwdQo_g" 
                       className="w-full h-full object-cover"
                       alt="Zeno"
                    />
                    <div className="absolute bottom-2 right-2 bg-black/80 text-primary text-[10px] px-2 py-0.5 rounded border border-primary/30 font-mono">
                       IMG_01
                    </div>
                 </div>
                 <div className="flex flex-col flex-1 gap-6">
                    <div>
                       <h2 className="text-3xl font-bold text-white mb-2 uppercase tracking-tight">Zeno "ZEenoz" Architect</h2>
                       <p className="text-primary font-mono text-sm uppercase tracking-widest">Full Stack Engineer // Creative Technologist</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                       {['Lvl. 99 Coder', 'San Francisco, CA', 'UTC-8'].map(tag => (
                          <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded text-xs text-white/70 font-mono">
                             {tag}
                          </span>
                       ))}
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                       <button className="flex items-center justify-center gap-2 border border-primary/40 text-primary px-8 py-3 rounded font-bold text-sm tracking-widest uppercase hover:bg-primary/10 transition-all font-mono">
                          VIEW_SOURCE
                       </button>
                    </div>
                 </div>
              </div>
              <div className="absolute -right-20 -top-20 size-64 bg-primary/5 rounded-full blur-3xl"></div>
           </div>

           {/* Summary Log */}
           <div className="bg-surface-dark/60 p-8 rounded-xl border border-border-dark space-y-6">
              <h3 className="text-primary font-mono text-sm uppercase tracking-widest flex items-center gap-2">
                 <span className="material-symbols-outlined text-sm">terminal</span>
                 // SUMMARY_LOG
              </h3>
              <p className="text-white/80 text-xl font-light leading-relaxed">
                 A multidisciplinary developer specializing in high-performance 3D web ecosystems. Blending complex architecture with retro-futuristic aesthetics to bridge the gap between imagination and usability.
              </p>
              <p className="text-white/50 text-sm leading-relaxed max-w-2xl">
                 Expertise in React-Three-Fiber, GPU-accelerated graphics, and scalable microservices. Driven by a mission to craft digital experiences that feel like living software.
              </p>
           </div>

           {/* Tech Stack Chips */}
           <div className="space-y-4">
              <p className="text-white/40 text-xs font-mono uppercase tracking-widest">// DEPENDENCIES & CORE_SKILLS</p>
              <div className="flex flex-wrap gap-4">
                 {['React', 'Three.js', 'Node.js', 'WebGL', 'Python', 'CyberSec'].map(skill => (
                    <div key={skill} className="bg-surface-dark border border-border-dark px-5 py-3 rounded-lg flex items-center gap-3 hover:border-primary/50 transition-colors group cursor-default">
                       <span className="material-symbols-outlined text-primary text-lg group-hover:animate-spin">code</span>
                       <span className="text-white font-mono text-sm">['{skill}']</span>
                    </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Right Contact Terminal */}
        <div className="lg:col-span-5 h-full">
           <div className="bg-[#0c120e] border border-border-dark rounded-xl overflow-hidden shadow-2xl flex flex-col h-full min-h-[600px]">
              <div className="bg-surface-dark px-4 py-2 border-b border-border-dark flex items-center justify-between">
                 <div className="flex gap-2">
                    <div className="size-3 rounded-full bg-red-500/50"></div>
                    <div className="size-3 rounded-full bg-yellow-500/50"></div>
                    <div className="size-3 rounded-full bg-green-500/50"></div>
                 </div>
                 <div className="text-[10px] text-white/40 font-mono tracking-widest">bash -- restricted</div>
              </div>
              
              <div className="p-8 flex flex-col gap-8 flex-1 font-mono">
                 <div className="space-y-1">
                    <p className="text-primary/70 text-xs">Last login: Today from 127.0.0.1</p>
                    <p className="text-primary/70 text-xs">Type "help" for available protocols.</p>
                 </div>

                 <div>
                    <h2 className="text-white text-xl font-bold mb-1 uppercase tracking-tighter glow-text">// INITIATE_TRANSMISSION</h2>
                    <p className="text-white/30 text-[10px] uppercase">Secure handshake established. Enter payload parameters.</p>
                 </div>

                 <form className="flex flex-col gap-6">
                    <div className="space-y-1.5">
                       <label className="text-primary text-xs flex gap-2">var <span className="text-white">sender_name</span> =</label>
                       <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-white/30 text-lg">person</span>
                          <input 
                            type="text" 
                            placeholder='"Your Name"' 
                            className="w-full bg-black/40 border border-border-dark rounded p-2.5 pl-10 text-white text-sm focus:ring-1 focus:ring-primary outline-none font-mono placeholder:text-white/10"
                          />
                       </div>
                    </div>
                    <div className="space-y-1.5">
                       <label className="text-primary text-xs flex gap-2">var <span className="text-white">sender_email</span> =</label>
                       <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-white/30 text-lg">alternate_email</span>
                          <input 
                            type="email" 
                            placeholder='"user@example.com"' 
                            className="w-full bg-black/40 border border-border-dark rounded p-2.5 pl-10 text-white text-sm focus:ring-1 focus:ring-primary outline-none font-mono placeholder:text-white/10"
                          />
                       </div>
                    </div>
                    <div className="space-y-1.5">
                       <label className="text-primary text-xs flex gap-2">function <span className="text-white">message_payload()</span> {"{"}</label>
                       <textarea 
                         rows={5}
                         placeholder="// Type your transmission here..."
                         className="w-full bg-black/40 border border-border-dark rounded p-3 text-white text-sm focus:ring-1 focus:ring-primary outline-none font-mono placeholder:text-white/10 resize-none"
                       />
                       <span className="text-white text-xs">{"}"}</span>
                    </div>

                    <button className="w-full mt-4 bg-primary/10 border border-primary/40 text-primary py-4 rounded font-bold uppercase tracking-[0.2em] text-xs hover:bg-primary hover:text-background-dark transition-all duration-300 shadow-lg shadow-primary/10 group">
                       &gt; EXECUTE_SEND <span className="material-symbols-outlined text-sm align-middle ml-2 group-hover:translate-x-1 transition-transform">send</span>
                    </button>
                 </form>

                 <div className="mt-auto pt-8 border-t border-border-dark flex flex-col gap-4">
                    <p className="text-center text-[10px] text-white/30 uppercase tracking-widest font-mono">Connect via external nodes</p>
                    <div className="flex justify-center gap-6">
                       {['code', 'work', 'terminal'].map(icon => (
                          <a key={icon} href="#" className="size-12 rounded bg-surface-dark border border-border-dark flex items-center justify-center text-white/40 hover:text-primary hover:border-primary transition-all">
                             <span className="material-symbols-outlined">{icon}</span>
                          </a>
                       ))}
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;
