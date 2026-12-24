import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight, CheckCircle, Globe, Image as ImageIcon, ExternalLink, RefreshCw, X, Monitor, Maximize2 } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { cn } from '../lib/utils';
import { Magnetic } from './Magnetic';

export function Portfolio() {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [interactiveProjects, setInteractiveProjects] = useState<Record<number, boolean>>({});
  const [activeModalProject, setActiveModalProject] = useState<any | null>(null);

  const projects = [
    {
      id: 4,
      tag: t('proj-4-tag'),
      title: t('proj-4-t'),
      description: t('proj-4-d'),
      features: [t('proj-4-f1'), t('proj-4-f2')],
      url: "https://novara-whyu.vercel.app/",
      iframe: "https://novara-whyu.vercel.app/",
      image: "/assets/projects/novara.png"
    },
    {
      id: 2,
      tag: t('proj-2-tag'),
      title: t('proj-2-t'),
      description: t('proj-2-d'),
      features: [t('proj-2-f1'), t('proj-2-f2')],
      url: "https://sovereign.aldolima.dev.br/",
      iframe: "https://sovereign.aldolima.dev.br/",
      image: "/assets/projects/sovereign.png"
    },
    {
      id: 5,
      tag: t('proj-5-tag'),
      title: t('proj-5-t'),
      description: t('proj-5-d'),
      features: [t('proj-5-f1'), t('proj-5-f2')],
      url: "https://axiom-gkfd.vercel.app/",
      iframe: "https://axiom-gkfd.vercel.app/",
      image: "/assets/projects/axiom.png"
    },
    {
      id: 6,
      tag: t('proj-6-tag'),
      title: t('proj-6-t'),
      description: t('proj-6-d'),
      features: [t('proj-6-f1'), t('proj-6-f2')],
      url: "https://luxury.aldolima.dev.br/",
      iframe: "https://luxury.aldolima.dev.br/",
      image: "/assets/projects/luxury.png"
    }
  ];

  // Perspective Tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseXPct = (e.clientX - rect.left) / rect.width - 0.5;
    const mouseYPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(mouseXPct);
    y.set(mouseYPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % projects.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + projects.length) % projects.length);

  return (
    <section className="py-20 md:py-32 max-w-7xl mx-auto px-6 overflow-hidden" id="work">
      <div className="mb-16 text-center">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold font-headline mb-4 uppercase tracking-tighter text-white">
          {t('port-title')}
        </h2>
        <p className="text-on-surface-variant text-base lg:text-lg max-w-2xl mx-auto">
          {t('port-sub')}
        </p>
      </div>

      {/* MOBILE & TABLET: Vertical Stack of project cards */}
      <div className="flex flex-col gap-24 lg:hidden">
        {projects.map((project) => (
          <MobileProjectCard 
            key={project.id} 
            project={project} 
            t={t} 
            onOpenModal={() => setActiveModalProject(project)}
          />
        ))}
      </div>

      {/* DESKTOP: Horizontal Slider */}
      <div className="hidden lg:block relative">
        <div 
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {projects.map((project) => {
            const isProjectInteractive = !!interactiveProjects[project.id];
            return (
              <div key={project.id} className="min-w-full flex-shrink-0 flex flex-col items-center gap-14 px-6 md:px-0">
                <motion.div 
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                  }}
                  className="w-full max-w-5xl"
                >
                  <div 
                    style={{ transform: "translateZ(50px)" }}
                    className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#00ffff]/40 shadow-[0_0_50px_rgba(0,255,255,0.15)] group transition-transform duration-500 shine-effect bg-zinc-950"
                  >
                    {/* Mode Toggle Overlay */}
                    <div className="absolute top-6 right-6 z-30 flex items-center gap-1 bg-black/70 backdrop-blur-md rounded-full p-1 border border-white/15 text-xs font-medium shadow-xl">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setInteractiveProjects(prev => ({ ...prev, [project.id]: false }));
                        }}
                        className={cn(
                          "px-3 py-1.5 rounded-full transition-all duration-300 flex items-center gap-1.5",
                          !isProjectInteractive ? "bg-white text-black font-semibold shadow-sm" : "text-white/60 hover:text-white"
                        )}
                      >
                        <ImageIcon size={12} />
                        <span>Mockup</span>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setInteractiveProjects(prev => ({ ...prev, [project.id]: true }));
                        }}
                        className={cn(
                          "px-3 py-1.5 rounded-full transition-all duration-300 flex items-center gap-1.5",
                          isProjectInteractive ? "bg-white text-black font-semibold shadow-sm" : "text-white/60 hover:text-white"
                        )}
                      >
                        <Globe size={12} />
                        <span>Interactive</span>
                      </button>
                    </div>

                    {isProjectInteractive ? (
                      <div className="w-full h-full relative group/iframe">
                        <iframe 
                          src={project.iframe} 
                          title={project.title} 
                          className="w-full h-full border-none"
                          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                        />
                        <div className="absolute bottom-4 right-4 z-20 opacity-0 group-hover/iframe:opacity-100 transition-opacity">
                          <button
                            onClick={() => setActiveModalProject(project)}
                            className="bg-primary/90 hover:bg-primary text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg backdrop-blur-md border border-white/20 transition-all"
                          >
                            <Maximize2 size={14} />
                            <span>Abrir Simulador Completo</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <img 
                        src={project.image} 
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top lg:scale-[1.01] lg:group-hover:scale-[1.03] transition-transform duration-700 pointer-events-none"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none" />
                  </div>
                </motion.div>
                
                <div className="flex flex-col items-center text-center gap-8 max-w-3xl px-4 pb-8">
                  <motion.span 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border-white/10"
                  >
                    <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(96,165,250,0.8)]"></span>
                    <span className="text-xs font-label uppercase tracking-widest text-on-surface-variant">
                      {project.tag}
                    </span>
                  </motion.span>
                  <h3 className="text-2xl md:text-5xl font-extrabold font-headline tracking-tighter text-white">
                    {project.title}
                  </h3>
                  <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
                    {project.description}
                  </p>
                  <ul className="flex flex-col gap-2 text-sm md:text-base text-on-surface/80">
                    {project.features.map((feature, i) => (
                      <motion.li 
                        key={i} 
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3 justify-center"
                      >
                        <CheckCircle size={14} className="text-primary" />
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <div className="pt-4 flex flex-wrap gap-4 justify-center">
                    <Magnetic strength={0.4}>
                      <button 
                        onClick={() => setActiveModalProject(project)}
                        className="glass-panel text-white px-8 py-4 rounded-full hover:bg-white/15 transition-all duration-300 shadow-lg font-bold inline-flex items-center gap-2 border border-primary/40"
                      >
                        <Globe size={16} className="text-primary" />
                        <span>Testar ao Vivo (Simulador)</span>
                      </button>
                    </Magnetic>
                    <Magnetic strength={0.4}>
                      <a 
                        href={project.url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="hero-gradient text-white px-8 py-4 rounded-full hover:-translate-y-1 transition-all duration-300 shadow-lg glow-button font-bold inline-flex items-center gap-2"
                      >
                        <span>{t('btn-live')}</span>
                        <ExternalLink size={16} />
                      </a>
                    </Magnetic>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-6 md:gap-8 mt-12 md:mt-16">
          <Magnetic strength={0.6}>
            <button 
              onClick={prevSlide}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full glass-panel flex items-center justify-center text-zinc-400 hover:text-white transition-all hover:bg-white/10"
            >
              <ChevronLeft size={24} />
            </button>
          </Magnetic>
          
          <div className="flex gap-2 md:gap-3">
            {projects.map((_, i) => (
              <button 
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={cn(
                  "h-2 transition-all duration-300 rounded-full",
                  i === currentSlide ? "w-8 bg-primary" : "w-2 bg-white/20"
                )}
              />
            ))}
          </div>

          <Magnetic strength={0.6}>
            <button 
              onClick={nextSlide}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full glass-panel flex items-center justify-center text-zinc-400 hover:text-white transition-all hover:bg-white/10"
            >
              <ChevronRight size={24} />
            </button>
          </Magnetic>
        </div>
      </div>

      {/* INTERACTIVE LIVE BROWSER SIMULATOR MODAL */}
      {activeModalProject && (
        <InteractiveBrowserModal 
          project={activeModalProject} 
          onClose={() => setActiveModalProject(null)} 
        />
      )}
    </section>
  );
}

interface MobileProjectCardProps {
  project: any;
  t: any;
  onOpenModal: () => void;
  key?: React.Key;
}

function MobileProjectCard({ project, t, onOpenModal }: MobileProjectCardProps) {
  const [isInteractive, setIsInteractive] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    const mouseXPct = (touch.clientX - rect.left) / rect.width - 0.5;
    const mouseYPct = (touch.clientY - rect.top) / rect.height - 0.5;
    x.set(mouseXPct);
    y.set(mouseYPct);
  };

  const handleTouchEnd = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="flex flex-col gap-10 md:gap-14 md:max-w-3xl md:mx-auto lg:max-w-none lg:mx-0"
    >
      <motion.div 
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="w-full perspective-1000"
      >
        <div 
          style={{ transform: "translateZ(30px)" }}
          className="relative aspect-[4/5] md:aspect-[16/10] overflow-hidden rounded-[2.5rem] md:rounded-[3.5rem] border border-[#00ffff]/20 shadow-[0_20px_40px_rgba(0,0,0,0.4)] bg-zinc-950 shine-effect"
        >
          {/* Mode Toggle Overlay */}
          <div className="absolute top-6 right-6 z-30 flex items-center gap-1 bg-black/70 backdrop-blur-md rounded-full p-1 border border-white/15 text-xs font-medium shadow-xl">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsInteractive(false);
              }}
              className={cn(
                "px-3 py-1.5 rounded-full transition-all duration-300 flex items-center gap-1.5",
                !isInteractive ? "bg-white text-black font-semibold shadow-sm" : "text-white/60 hover:text-white"
              )}
            >
              <ImageIcon size={12} />
              <span>Mockup</span>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsInteractive(true);
              }}
              className={cn(
                "px-3 py-1.5 rounded-full transition-all duration-300 flex items-center gap-1.5",
                isInteractive ? "bg-white text-black font-semibold shadow-sm" : "text-white/60 hover:text-white"
              )}
            >
              <Globe size={12} />
              <span>Interactive</span>
            </button>
          </div>

          <div className="w-full h-full">
            {isInteractive ? (
              <iframe 
                src={project.iframe} 
                title={project.title} 
                className="w-full h-full border-none"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />
            ) : (
              <img 
                src={project.image} 
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-transform duration-500 pointer-events-none"
              />
            )}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent p-8 md:p-12 flex flex-col justify-end pointer-events-none">
            <span className="text-secondary text-[10px] md:text-xs font-label uppercase tracking-[0.2em] mb-2 md:mb-4 font-bold bg-white/5 w-fit px-3 py-1 md:px-4 md:py-2 rounded-full border border-white/10 backdrop-blur-md">
              {project.tag}
            </span>
            <h3 className="text-2xl md:text-4xl font-bold text-white mb-2 md:mb-3 font-headline tracking-tight">
              {project.title}
            </h3>
          </div>
        </div>
      </motion.div>
      
      <div className="flex flex-col gap-6 md:gap-8 px-4 md:px-0 text-center items-center">
        <p className="text-on-surface-variant text-sm md:text-lg leading-relaxed max-w-2xl">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 md:gap-3 justify-center">
          {project.features.map((feature: string, i: number) => (
            <span key={i} className="text-[10px] md:text-xs px-3 py-1 md:px-4 md:py-1.5 rounded-full glass-panel border-white/5 text-zinc-400 font-medium whitespace-nowrap">
              {feature}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-4 justify-center w-full">
          <button 
            onClick={onOpenModal}
            className="w-full md:w-auto px-8 py-4 rounded-xl glass-panel text-white font-bold flex items-center justify-center gap-2 border border-primary/40 hover:bg-white/10 transition-all"
          >
            <Globe size={16} className="text-primary" />
            <span>Testar ao Vivo (Simulador)</span>
          </button>
          <a 
            href={project.url} 
            target="_blank" 
            rel="noreferrer"
            className="w-full md:w-auto md:px-10 py-4 rounded-xl md:rounded-2xl bg-white text-black font-bold md:text-lg text-center flex items-center justify-center gap-2 text-sm active:scale-95 transition-transform shadow-xl"
          >
            <span>{t('btn-live')}</span>
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

function InteractiveBrowserModal({ project, onClose }: { project: any; onClose: () => void }) {
  const [isLoading, setIsLoading] = useState(true);
  const [iframeKey, setIframeKey] = useState(0);

  const handleRefresh = () => {
    setIsLoading(true);
    setIframeKey(prev => prev + 1);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-xl flex items-center justify-center p-2 md:p-6 lg:p-10"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-6xl h-[92vh] bg-zinc-900 border border-white/20 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Browser Top Bar */}
        <div className="bg-zinc-950 px-4 py-3 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button 
              onClick={onClose}
              className="w-3.5 h-3.5 rounded-full bg-red-500 hover:bg-red-600 transition-colors flex items-center justify-center group"
              title="Fechar"
            >
              <X size={10} className="text-black opacity-0 group-hover:opacity-100" />
            </button>
            <div className="w-3.5 h-3.5 rounded-full bg-yellow-500" />
            <div className="w-3.5 h-3.5 rounded-full bg-green-500" />
          </div>

          <div className="flex items-center gap-2 bg-zinc-900 px-4 py-1.5 rounded-full border border-white/10 text-xs text-zinc-300 w-full max-w-md mx-4">
            <Globe size={13} className="text-primary flex-shrink-0" />
            <span className="truncate">{project.url}</span>
            <button 
              onClick={handleRefresh}
              className="ml-auto text-zinc-400 hover:text-white transition-colors"
              title="Recarregar"
            >
              <RefreshCw size={12} className={isLoading ? "animate-spin text-primary" : ""} />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <a 
              href={project.url} 
              target="_blank" 
              rel="noreferrer"
              className="text-xs font-semibold bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
              title="Abrir em Nova Aba"
            >
              <span>Abrir Site</span>
              <ExternalLink size={12} />
            </a>
            <button 
              onClick={onClose}
              className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Browser Viewport */}
        <div className="flex-1 relative bg-zinc-950">
          {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-zinc-950/95 z-20">
              <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="text-sm text-zinc-400 font-medium">Carregando experiência interativa de {project.title}...</p>
            </div>
          )}
          <iframe 
            key={iframeKey}
            src={project.iframe} 
            title={project.title}
            onLoad={() => setIsLoading(false)}
            className="w-full h-full border-none"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
