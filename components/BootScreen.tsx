
import React, { useState, useEffect } from 'react';

interface BootScreenProps {
  onComplete: () => void;
}

const BootScreen: React.FC<BootScreenProps> = ({ onComplete }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [bootReady, setBootReady] = useState(false);

  const rawLogs = [
    "> [sys] allocating_memory_blocks: OK",
    "> [net] establishing_secure_handshake: OK",
    "> [sys] loading_module: \"portfolio_core_v1\"",
    "> [gfx] rendering_3d_assets... done",
    "> ROOT ACCESS: PENDING...",
    "> CHECKING INTEGRITY... 100%",
  ];

  useEffect(() => {
    let logIndex = 0;
    const logInterval = setInterval(() => {
      if (logIndex < rawLogs.length) {
        setLogs(prev => [...prev, rawLogs[logIndex]]);
        logIndex++;
      } else {
        clearInterval(logInterval);
      }
    }, 400);

    const progInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progInterval);
          setBootReady(true);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    return () => {
      clearInterval(logInterval);
      clearInterval(progInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-background-dark z-[200] flex items-center justify-center p-8 overflow-hidden">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Visual Feedback */}
        <div className="relative flex items-center justify-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
             {/* Decorative Circles */}
            <div className="absolute inset-0 rounded-full border border-primary/20 animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute inset-4 rounded-full border border-dashed border-primary/40 animate-[spin_15s_linear_infinite_reverse]"></div>
            
            <div className="absolute inset-8 rounded-full bg-black/40 border border-primary/50 shadow-[0_0_30px_rgba(19,236,91,0.3)] overflow-hidden flex items-center justify-center">
               <div 
                 className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-screen"
                 style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAsfrZE1fmXDYa7XMd6Ley9FcfhtiirWLGJalTvp7CC25Zzqho_izPip7JS4NsghCpBV1SrctqpItmrDpM6Otc70YD8QH7hoJ4QCS_Na-jsRLpzoRWvcl_4R16GqaPvsn680Fn5vQ0CUPlVSJqRzdmjRkDO6DWBpICALgCroVQsZbIiAVIZ4efwCH1hOMakg6CoF6W09rPxbJIV65KpTv9sYMfXyWC1wcKBRXPTgjREoPFMFPI97uOwCaL6REJUOvtBzzJoRr_xrw')` }}
               ></div>
               <span className="material-symbols-outlined text-6xl text-primary animate-pulse z-10 relative">terminal</span>
            </div>

            <div className="absolute -right-4 top-1/4 bg-surface-dark border border-primary/30 p-2 rounded text-[10px] text-primary/80 font-mono">
                CPU: <span className="text-white">34%</span>
            </div>
            <div className="absolute -left-4 bottom-1/4 bg-surface-dark border border-primary/30 p-2 rounded text-[10px] text-primary/80 font-mono">
                MEM: <span className="text-white">128TB</span>
            </div>
          </div>
        </div>

        {/* Right Terminal Text */}
        <div className="flex flex-col gap-8">
           <div>
              <h1 className="text-white text-5xl md:text-7xl font-bold tracking-tighter uppercase glow-text mb-2">
                 ZE<span className="text-primary">enoz</span>
              </h1>
              <h2 className="text-primary/80 text-sm md:text-base font-medium tracking-[0.2em] flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                SYSTEM READY. AWAITING INPUT.
              </h2>
           </div>

           <div className="h-px w-full bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0"></div>

           <div className="font-mono text-sm md:text-base h-[180px] overflow-hidden flex flex-col justify-end gap-1 text-primary/70">
              {logs.map((log, i) => (
                <p key={i} className={`transition-opacity duration-300 ${i === logs.length - 1 ? 'text-white' : 'opacity-40'}`}>
                   {log}
                </p>
              ))}
              <div className="flex items-center gap-2 text-primary font-bold">
                <span>&gt; _</span>
                <span className="w-2.5 h-5 bg-primary animate-blink inline-block"></span>
              </div>
           </div>

           <div className="flex flex-col gap-2 w-full max-w-md">
              <div className="flex justify-between items-end text-xs uppercase tracking-wider font-bold text-primary">
                <span>Decrypting Data</span>
                <span>[ {progress}% ]</span>
              </div>
              <div className="relative h-2 w-full bg-surface-dark rounded border border-primary/20 overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-primary shadow-[0_0_10px_#13ec5b] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                >
                  <div className="w-full h-full opacity-30" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(0,0,0,0.5) 5px, rgba(0,0,0,0.5) 10px)' }}></div>
                </div>
              </div>
           </div>

           <div>
              <button 
                onClick={onComplete}
                disabled={!bootReady}
                className={`group relative overflow-hidden rounded px-8 py-4 transition-all focus:outline-none w-full md:w-auto ${bootReady ? 'bg-primary cursor-pointer hover:bg-primary/90' : 'bg-primary/20 cursor-not-allowed text-primary/40 opacity-50'}`}
              >
                <div className="relative z-10 flex items-center justify-center gap-3">
                  <span className="material-symbols-outlined text-background-dark font-bold group-hover:animate-bounce">terminal</span>
                  <span className="text-background-dark font-bold tracking-widest text-lg">ENTER MAINFRAME</span>
                </div>
                {bootReady && (
                   <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-white/20 transition-transform duration-300 skew-x-12"></div>
                )}
              </button>
           </div>
        </div>
      </div>

      <div className="absolute bottom-0 w-full p-4 border-t border-primary/10 text-[10px] text-primary/40 flex justify-between items-center font-mono uppercase tracking-widest">
         <div className="flex gap-4">
            <span>LAT: 34.0522 N</span>
            <span>LON: 118.2437 W</span>
         </div>
         <div className="flex gap-4">
            <span>SESSION: 0x8F42A</span>
            <span>ENCRYPTION: AES-256</span>
         </div>
      </div>
    </div>
  );
};

export default BootScreen;
