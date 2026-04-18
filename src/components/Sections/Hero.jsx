import React, { useCallback, useState, useEffect, Suspense } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import { ChevronDown, Cpu, Activity, Globe, Zap, Shield, Database, Terminal as TerminalIcon } from 'lucide-react';
import Terminal from '../Terminal/Terminal';
import JarvisCore from '../UI/JarvisCore';
import { Canvas } from '@react-three/fiber';

const Hero = ({ onTerminalCommand }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring configuration for parallax
  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Parallax transforms for different layers
  const coreX = useTransform(smoothX, [-500, 500], [-30, 30]);
  const coreY = useTransform(smoothY, [-500, 500], [-30, 30]);
  const textX = useTransform(smoothX, [-500, 500], [-15, 15]);
  const textY = useTransform(smoothY, [-500, 500], [-15, 15]);
  const bgX = useTransform(smoothX, [-500, 500], [10, -10]);
  const bgY = useTransform(smoothY, [-500, 500], [10, -10]);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e) => {
    const x = e.clientX - window.innerWidth / 2;
    const y = e.clientY - window.innerHeight / 2;
    mouseX.set(x);
    mouseY.set(y);
    setMousePos({ x: x / 20, y: y / 20 });
  }, [mouseX, mouseY]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  const particlesInit = useCallback(async engine => {
    await loadSlim(engine);
  }, []);

  return (
    <section className="relative h-[90vh] w-full flex flex-col overflow-hidden bg-[#02060a]">
      {/* Background Parallax Layer */}
      <motion.div 
        style={{ x: bgX, y: bgY }}
        className="absolute inset-0 z-0 opacity-30"
      >
        <div className="hud-grid absolute inset-0" />
        <Particles
          id="tsparticles"
          init={particlesInit}
          options={{
            background: { color: { value: "transparent" } },
            particles: {
              color: { value: "#00f6ff" },
              links: { color: "#00f6ff", distance: 150, enable: true, opacity: 0.1 },
              move: { enable: true, speed: 0.5 },
              number: { value: 30 },
            }
          }}
          className="w-full h-full"
        />
      </motion.div>

      {/* HUD Content Area */}
      <div className="flex-1 relative z-10 p-6 flex gap-6 overflow-hidden mt-10">
        
        {/* 1. Left HUD Panel (Circular Status & Modules) */}
        <motion.div 
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden xl:flex w-80 flex-col gap-6"
        >
          <div className="tech-hud-panel p-6">
            <div className="hud-bracket-tl" /> <div className="hud-bracket-br" />
            <div className="hud-section-label">CORE_STATUS</div>
            
            <div className="relative h-40 flex items-center justify-center">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle cx="64" cy="64" r="60" className="stroke-white/5 fill-none" strokeWidth="2" />
                <motion.circle 
                  cx="64" cy="64" r="60" 
                  className="stroke-hud-primary fill-none" 
                  strokeWidth="2" 
                  strokeDasharray="377"
                  initial={{ strokeDashoffset: 377 }}
                  animate={{ strokeDashoffset: 120 }}
                  transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-hud-primary">SYNC</span>
                <span className="text-[7px] text-hud-primary/60 tracking-widest uppercase">STABLE_CONNECT</span>
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <div className="stark-data-row"><span className="stark-label">UP_TIME</span> <span className="stark-value text-hud-primary">00:15:22:42</span></div>
              <div className="stark-data-row"><span className="stark-label">TRAFFIC</span> <span className="stark-value text-hud-primary">OPTIMAL</span></div>
            </div>
          </div>

          <div className="tech-hud-panel flex-1 p-6">
            <div className="hud-section-label">ACTIVE_MODULES</div>
            <div className="space-y-3">
              {['VIRTUAL_ENV', 'BLOCKCHAIN_SYNC', 'ROBO_CONTROL', 'HACK_DETECTOR'].map((mod) => (
                <div key={mod} className="flex items-center gap-3 group cursor-default">
                  <div className="w-1 h-3 bg-hud-primary/30 group-hover:bg-hud-primary transition-all shadow-[0_0_8px_rgba(0,210,255,0.4)]" />
                  <span className="text-[10px] font-mono text-gray-500 group-hover:text-hud-primary transition-all tracking-wider">{mod}</span>
                  <div className="ml-auto w-1 h-1 rounded-full bg-hud-primary/20 group-hover:bg-hud-primary" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 2. Center HUD Area (The Parallax Part) */}
        <div className="flex-1 relative flex flex-col items-center justify-center">
          
          <motion.div 
            style={{ x: coreX, y: coreY }}
            className="w-full h-[450px] mb-[-50px]"
          >
            <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
              <Suspense fallback={null}>
                <JarvisCore mousePos={mousePos} />
              </Suspense>
            </Canvas>
          </motion.div>

          <motion.div 
            style={{ x: textX, y: textY }}
            className="text-center z-20"
          >
            <div className="relative inline-block px-12 py-6">
              <div className="hud-bracket-tl w-10 h-10 border-hud-primary/40" /> 
              <div className="hud-bracket-tr w-10 h-10 border-hud-primary/40" />
              <div className="hud-bracket-bl w-10 h-10 border-hud-primary/40" /> 
              <div className="hud-bracket-br w-10 h-10 border-hud-primary/40" />
              <div className="hud-scanning-line opacity-20" />

              <span className="text-hud-primary font-orbitron text-xs tracking-[0.8em] uppercase opacity-40 mb-4 block">TECHETC_FEST</span>
              <h1 className="text-hud-primary font-orbitron text-7xl md:text-9xl font-black neon-glow-blue leading-none tracking-tighter drop-shadow-[0_0_30px_rgba(0,210,255,0.3)]">
                2K26
              </h1>
              <div className="mt-8 flex justify-center gap-4">
                 <button className="hud-button">REGISTER_GATE</button>
                 <button className="hud-button border-white/10 text-white/40 hover:text-white">EVENT_DATA</button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3. Right HUD Panel (Metrics & Status) */}
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden xl:flex w-80 flex-col gap-6"
        >
          <div className="tech-hud-panel p-6">
            <div className="hud-section-label">SYSTEM_METRICS</div>
            <div className="space-y-5">
              {[
                { label: 'BANDWIDTH', val: '840 Mbps' },
                { label: 'LATENCY', val: '12ms' },
                { label: 'REGISTRATIONS', val: '2,482' }
              ].map((res) => (
                <div key={res.label} className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-hud-primary/60">{res.label}</span>
                    <span className="text-hud-primary">{res.val}</span>
                  </div>
                  <div className="h-0.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "70%" }}
                      className="h-full bg-hud-primary shadow-[0_0_5px_#00d2ff]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="tech-hud-panel flex-1 p-6 relative">
            <div className="hud-section-label">GATEWAY_STATUS</div>
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
               <div className="w-16 h-16 rounded-full border border-hud-primary/20 flex items-center justify-center">
                  <Globe className="text-hud-primary/40" size={32} />
               </div>
               <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest leading-relaxed">
                  Global_Access_Granted <br/>
                  <span className="text-hud-primary">Protocols_Enabled</span>
               </p>
               <div className="w-full h-px bg-gradient-to-r from-transparent via-hud-primary/20 to-transparent my-2" />
               <p className="text-[8px] font-mono text-hud-primary/20 italic">
                  Node_Location: Hooghly_District_WB
               </p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
         <div className="text-[9px] font-mono text-hud-primary/30 uppercase tracking-[0.4em]">Initialize_Scroll</div>
         <motion.div 
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-hud-primary/40 cursor-pointer"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <ChevronDown size={28} strokeWidth={1} />
          </motion.div>
      </div>
    </section>
  );
};

export default Hero;
