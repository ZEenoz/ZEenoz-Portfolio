
import React from 'react';

const ContactScreen: React.FC = () => {
  return (
    <div className="max-w-[1000px] mx-auto px-6 py-12 flex flex-col items-center">
       <div className="w-full text-center mb-16 space-y-4">
          <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter glow-text">CONTACT_NODE</h1>
          <p className="text-primary font-mono text-sm tracking-[0.3em] uppercase">Ready for secure transmission uplink.</p>
       </div>

       <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Form Side */}
          <div className="md:col-span-7 bg-[#0c120e] border border-primary/20 rounded-xl overflow-hidden shadow-2xl flex flex-col font-mono relative">
             <div className="bg-surface-dark px-4 py-3 border-b border-primary/20 flex items-center justify-between">
                <div className="flex gap-2">
                   <div className="size-2.5 rounded-full bg-red-500/30"></div>
                   <div className="size-2.5 rounded-full bg-yellow-500/30"></div>
                   <div className="size-2.5 rounded-full bg-green-500/30"></div>
                </div>
                <div className="text-[9px] text-white/30 tracking-widest uppercase">bash --secure_transmission</div>
             </div>
             
             <div className="p-8 flex flex-col gap-8">
                <div className="space-y-1">
                   <p className="text-primary/70 text-[10px] uppercase">Handshake_Status: ESTABLISHED</p>
                   <p className="text-primary/70 text-[10px] uppercase">Encryption: RSA-4096 / AES-256</p>
                </div>

                <form className="flex flex-col gap-6">
                   <div className="space-y-2">
                      <label className="text-primary text-xs flex gap-2">var <span className="text-white">sender</span> =</label>
                      <input 
                        type="text" 
                        placeholder='"Your Name"' 
                        className="w-full bg-black/40 border border-primary/10 rounded p-3 text-white text-sm focus:ring-1 focus:ring-primary outline-none font-mono placeholder:text-white/10"
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-primary text-xs flex gap-2">var <span className="text-white">reply_to</span> =</label>
                      <input 
                        type="email" 
                        placeholder='"user@nexus.io"' 
                        className="w-full bg-black/40 border border-primary/10 rounded p-3 text-white text-sm focus:ring-1 focus:ring-primary outline-none font-mono placeholder:text-white/10"
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-primary text-xs flex gap-2">function <span className="text-white">payload()</span> {"{"}</label>
                      <textarea 
                        rows={6}
                        placeholder="// Type your transmission here..."
                        className="w-full bg-black/40 border border-primary/10 rounded p-3 text-white text-sm focus:ring-1 focus:ring-primary outline-none font-mono placeholder:text-white/10 resize-none"
                      />
                      <span className="text-white text-xs">{"}"}</span>
                   </div>

                   <button className="w-full mt-4 bg-primary text-black py-4 rounded font-bold uppercase tracking-[0.2em] text-xs hover:bg-[#34f073] transition-all duration-300 shadow-lg shadow-primary/20 group">
                      &gt; EXECUTE_SEND_REQUEST
                   </button>
                </form>
             </div>
             {/* Corner decorative borders */}
             <div className="absolute top-0 left-0 size-2 border-t border-l border-primary/40"></div>
             <div className="absolute bottom-0 right-0 size-2 border-b border-r border-primary/40"></div>
          </div>

          {/* Connect Side */}
          <div className="md:col-span-5 flex flex-col gap-8">
             <div className="bg-surface-dark p-8 rounded-xl border border-white/5 space-y-6">
                <h3 className="text-white text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                   <span className="material-symbols-outlined text-primary">router</span>
                   EXTERNAL_NODES
                </h3>
                <div className="space-y-4">
                   {[
                      { name: 'GitHub', user: 'ZEenoz', icon: 'code', url: 'https://github.com/ZEenoz' },
                      { name: 'LinkedIn', user: 'Naphat Em-ong', icon: 'badge', url: 'https://www.linkedin.com/in/naphat-em-ong/' },
                      { name: 'Instagram', user: 'zeenoz.06', icon: 'photo_camera', url: 'https://www.instagram.com/zeenoz.06/' },
                      { name: 'Facebook', user: 'Naphat Em-ong', icon: 'public', url: 'https://www.facebook.com/zeenoz.06/' }
                   ].map(node => (
                      <a 
                        key={node.name}
                        href={node.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 p-4 rounded-lg bg-black/20 border border-white/5 hover:border-primary/40 transition-all group"
                      >
                         <div className="size-10 flex items-center justify-center bg-primary/5 rounded border border-primary/10 group-hover:bg-primary/20">
                            <span className="material-symbols-outlined text-primary text-xl">{node.icon}</span>
                         </div>
                         <div>
                            <p className="text-[10px] text-white/30 uppercase tracking-widest font-mono">{node.name}</p>
                            <p className="text-sm text-white font-mono group-hover:text-primary transition-colors">{node.user}</p>
                         </div>
                      </a>
                   ))}
                </div>
             </div>

             <div className="bg-primary/5 border border-primary/20 p-6 rounded-xl space-y-3">
                <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase font-mono">
                   <span className="material-symbols-outlined text-base">warning</span>
                   Latency_Warning
                </div>
                <p className="text-white/50 text-[10px] font-mono leading-relaxed">
                   Response times may vary based on sector traffic and current computation load. Expected handshake delay: ~12-24 hours.
                </p>
             </div>
          </div>
       </div>
    </div>
  );
};

export default ContactScreen;
