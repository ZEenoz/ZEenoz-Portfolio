
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Screen, Project } from './types';
import BootScreen from './components/BootScreen';
import DashboardScreen from './components/DashboardScreen';
import AboutMeScreen from './components/AboutMeScreen';
import ArchiveScreen from './components/ArchiveScreen';
import ContactScreen from './components/ContactScreen';
import ProjectDetailScreen from './components/ProjectDetailScreen';
import { PROJECTS } from './constants';

const screenVariants: Variants = {
  initial: { 
    opacity: 0, 
    filter: 'blur(20px) brightness(1.5)',
    scale: 1.05,
    y: 10
  },
  animate: { 
    opacity: 1, 
    filter: 'blur(0px) brightness(1)',
    scale: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  },
  exit: { 
    opacity: 0, 
    filter: 'blur(10px) brightness(0.5)',
    scale: 0.98,
    y: -10,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.BOOT);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isLowPower, setIsLowPower] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const toggleLowPower = () => {
    const newState = !isLowPower;
    setIsLowPower(newState);
    if (newState) {
      document.body.classList.add('low-power');
    } else {
      document.body.classList.remove('low-power');
    }
  };

  const navigateTo = (screen: Screen, project?: Project) => {
    if (project) setSelectedProject(project);
    setCurrentScreen(screen);
    setIsProfileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { label: 'HOME', screen: Screen.DASHBOARD },
    { label: 'ABOUT_ME', screen: Screen.ABOUT_ME },
    { label: 'ARCHIVE', screen: Screen.ARCHIVE },
    { label: 'CONTACT', screen: Screen.CONTACT },
  ];

  return (
    <div className="min-h-screen bg-background-dark overflow-x-hidden relative">
      <AnimatePresence mode="wait">
        {currentScreen === Screen.BOOT ? (
          <motion.div
            key="boot"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: 'brightness(2) blur(10px)' }}
            transition={{ duration: 0.8 }}
          >
            <BootScreen onComplete={() => navigateTo(Screen.DASHBOARD)} />
          </motion.div>
        ) : (
          <motion.div 
            key="main-layout"
            className="flex flex-col min-h-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md border-b border-primary/20">
              <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
                <div 
                  className="flex items-center gap-3 text-primary cursor-pointer group"
                  onClick={() => navigateTo(Screen.DASHBOARD)}
                >
                  <span className="material-symbols-outlined text-2xl animate-pulse group-hover:scale-110 transition-transform">terminal</span>
                  <h2 className="text-white text-lg font-bold tracking-tight uppercase">ZEenoz_System <span className="text-xs text-primary/50 ml-2">[v2.4.0]</span></h2>
                </div>
                
                <nav className="hidden md:flex items-center gap-6 text-[11px] font-mono tracking-widest">
                  {navItems.map((item) => (
                    <button 
                      key={item.label}
                      onClick={() => navigateTo(item.screen)}
                      className={`relative px-2 py-1 transition-colors ${currentScreen === item.screen ? 'text-primary' : 'text-white/60 hover:text-primary'}`}
                    >
                      [{item.label}]
                      {currentScreen === item.screen && (
                        <motion.div 
                          layoutId="nav-underline"
                          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary shadow-[0_0_8px_#13ec5b]" 
                        />
                      )}
                    </button>
                  ))}
                </nav>

                <div className="flex items-center gap-4 relative">
                   <button 
                    onClick={toggleLowPower}
                    className={`flex items-center gap-2 h-9 px-4 border rounded text-[10px] font-bold uppercase tracking-wider transition-all ${isLowPower ? 'bg-orange-500/20 border-orange-500 text-orange-500' : 'bg-primary/10 hover:bg-primary/20 border-primary/30 text-primary'}`}
                   >
                      <span className="material-symbols-outlined text-base">{isLowPower ? 'battery_saver' : 'bolt'}</span>
                      <span>{isLowPower ? 'PWR_SAVING' : 'LOW_PWR'}</span>
                  </button>

                  <div className="relative">
                    <button 
                      onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                      className="size-10 rounded-full border border-primary/30 bg-cover bg-center cursor-pointer hover:border-primary transition-all shadow-[0_0_10px_rgba(19,236,91,0.2)]" 
                      style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDgMFu3zCejMA6mlNCA2YU1-cu_VxhdrMDGuxBfM-UMh_WiSZSUPHlyxSBj7SiaYv0Rp4XNUCwkp0AcBMlCRAcednKXZuaH5OmmPfmE64cZEi2FpAJ2LZ2f1nZISAjfyeM0ZwApm3bEmOMWIbzANg1vn2Sly0iqXY4G205sA2cec6FQaruR2z5W_si3i7qZr7iiBSKX353jMOOcBAvUVE8TQ0x9bhUzRy10znqLD2Uv63Aht8eYkZ71rURz2386rYXWIcsVDuH8tQ')` }}
                    />
                    
                    <AnimatePresence>
                      {isProfileMenuOpen && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          className="absolute right-0 mt-4 w-64 bg-surface-dark border border-primary/30 rounded-lg shadow-2xl overflow-hidden z-[100] font-mono"
                        >
                          <div className="bg-primary/10 p-4 border-b border-primary/20">
                            <p className="text-[10px] text-primary/70 uppercase tracking-widest">Neural_Link_Status</p>
                            <h4 className="text-white text-sm font-bold flex items-center gap-2">
                              <span className="size-2 rounded-full bg-primary animate-pulse"></span>
                              CONNECTED: ZEenoz
                            </h4>
                          </div>
                          <div className="p-2 flex flex-col gap-1">
                            {[
                              { label: 'VIEW_IDENTITY', icon: 'person', action: () => navigateTo(Screen.ABOUT_ME) },
                              { label: 'SYSTEM_REBOOT', icon: 'restart_alt', action: () => navigateTo(Screen.BOOT), color: 'text-red-400' },
                            ].map((item, idx) => (
                              <button 
                                key={idx}
                                onClick={item.action}
                                className={`flex items-center gap-3 w-full p-3 rounded text-[11px] uppercase tracking-wider text-left hover:bg-primary/10 transition-colors group ${item.color || 'text-white/70'}`}
                              >
                                <span className="material-symbols-outlined text-lg">{item.icon}</span>
                                <span className="group-hover:text-primary transition-colors">{item.label}</span>
                              </button>
                            ))}
                          </div>
                          <div className="bg-black/40 p-3 border-t border-primary/10 text-[9px] text-white/30 text-center">
                            KERNEL_VERSION: 2.4.0-stable
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </header>

            <main className="flex-grow relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentScreen + (selectedProject?.id || '')}
                  variants={screenVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="w-full"
                >
                  {currentScreen === Screen.DASHBOARD && (
                    <DashboardScreen 
                      onViewProject={(p) => navigateTo(Screen.PROJECT_DETAIL, p)}
                      onViewProfile={() => navigateTo(Screen.ABOUT_ME)}
                    />
                  )}
                  {currentScreen === Screen.ABOUT_ME && <AboutMeScreen />}
                  {currentScreen === Screen.ARCHIVE && (
                    <ArchiveScreen onViewProject={(p) => navigateTo(Screen.PROJECT_DETAIL, p)} />
                  )}
                  {currentScreen === Screen.CONTACT && <ContactScreen />}
                  {currentScreen === Screen.PROJECT_DETAIL && selectedProject && (
                    <ProjectDetailScreen project={selectedProject} onBack={() => navigateTo(Screen.ARCHIVE)} />
                  )}
                </motion.div>
              </AnimatePresence>
            </main>

            <footer className="border-t border-primary/10 py-8 px-6 bg-background-dark/90 mt-auto">
               <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between text-xs text-white/40 font-mono gap-4">
                  <div className="flex items-center gap-4">
                     <div className="flex items-center gap-2">
                        <span className={`size-2 rounded-full animate-pulse ${isLowPower ? 'bg-orange-500' : 'bg-primary'}`}></span>
                        <span>UPTIME: 489d 12h 32m</span>
                     </div>
                     <span className="hidden md:inline">NODE: US-EAST-1</span>
                     {isLowPower && <span className="text-orange-500/60 font-bold">[LOW_POWER_ACTIVE]</span>}
                  </div>
                  <div className="text-center">© 2024 ZEenoz_System // CORE_PORTFOLIO</div>
                  <div className="flex gap-4">
                     <a href="#" className="hover:text-primary transition-colors">./privacy</a>
                     <a href="#" className="hover:text-primary transition-colors">./terms</a>
                  </div>
               </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
