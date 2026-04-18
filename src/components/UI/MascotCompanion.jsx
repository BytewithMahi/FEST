import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import RobotModel from './RobotModel';

const MascotCompanion = ({ isFixed = false }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const containerClasses = isFixed 
    ? "fixed inset-0 pointer-events-none z-40 overflow-hidden" 
    : "relative w-full h-full min-h-[400px] flex items-center justify-center";

  return (
    <div className={containerClasses}>
      <motion.div
        animate={{
          x: [null, mousePos.x * 0.5],
          y: [null, mousePos.y * 0.5],
        }}
        transition={{ type: 'spring', stiffness: 100, damping: 30 }}
        className="relative w-full h-full max-w-[500px] max-h-[500px] flex items-center justify-center"
      >
        {/* HUD Elements around Mascot */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border border-cyber-green/20 rounded-full border-dashed scale-110"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute inset-4 border border-cyber-cyan/10 rounded-full border-dotted scale-125"
        />
        
        {/* Reticle Brackets */}
        <div className="absolute inset-8 flex justify-between items-start pointer-events-none opacity-40 scale-125">
           <div className="w-8 h-8 border-t-2 border-l-2 border-cyber-green" />
           <div className="w-8 h-8 border-t-2 border-r-2 border-cyber-green" />
        </div>
        <div className="absolute inset-8 flex justify-between items-end pointer-events-none opacity-40 scale-125">
           <div className="w-8 h-8 border-b-2 border-l-2 border-cyber-green" />
           <div className="w-8 h-8 border-b-2 border-r-2 border-cyber-green" />
        </div>

        {/* 3D Robot Canvas */}
        <div className="relative z-10 w-full h-full pointer-events-auto">
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} />
            
            <React.Suspense fallback={null}>
              <RobotModel mousePos={mousePos} />
              <Environment preset="city" />
              <ContactShadows 
                position={[0, -1.5, 0]} 
                opacity={0.4} 
                scale={10} 
                blur={2.5} 
                far={1} 
              />
            </React.Suspense>
          </Canvas>
        </div>
        
        {/* Scanning Line Effect */}
        <motion.div
          animate={{ top: ['10%', '90%', '10%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute left-10 right-10 h-[2px] bg-cyber-green/30 blur-[1px] z-20 pointer-events-none"
        />

        {/* Status Text HUD */}
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-[10px] font-mono text-cyber-green opacity-60 tracking-wider uppercase text-center w-full">
          MASCOT_v2.0 // SYSTEM_STABLE // 3D_CORE_ACTIVE
        </div>
      </motion.div>
    </div>
  );
};

export default MascotCompanion;
