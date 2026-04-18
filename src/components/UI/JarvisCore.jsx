import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, Ring, Torus, Icosahedron } from '@react-three/drei';
import * as THREE from 'three';

const JarvisCore = ({ mousePos }) => {
  const innerRingRef = useRef();
  const outerRingRef = useRef();
  const middleRingRef = useRef();
  const hexCoreRef = useRef();
  const dataRingRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Smooth mouse follow logic
    if (hexCoreRef.current) {
      hexCoreRef.current.rotation.y = time * 0.2 + (mousePos.x * 0.01);
      hexCoreRef.current.rotation.x = (mousePos.y * 0.01);
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = time * 0.5;
      innerRingRef.current.rotation.x = Math.sin(time * 0.3) * 0.1;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = -time * 0.2;
      outerRingRef.current.rotation.y = Math.cos(time * 0.4) * 0.15;
    }
    if (middleRingRef.current) {
      middleRingRef.current.rotation.z = time * 0.8;
      middleRingRef.current.rotation.x = Math.PI / 2 + (mousePos.y * 0.005);
    }
    if (dataRingRef.current) {
      dataRingRef.current.rotation.z = -time * 1.2;
    }
  });

  return (
    <group>
      <Float speed={2.5} rotationIntensity={0.5} floatIntensity={1.5}>
        {/* Central Geometric Core (Icosahedron for tech feel) */}
        <Icosahedron ref={hexCoreRef} args={[1, 1]}>
          <meshPhongMaterial
            color="#00f6ff"
            emissive="#00d2ff"
            emissiveIntensity={1}
            wireframe
            transparent
            opacity={0.8}
          />
        </Icosahedron>
        
        <Sphere args={[0.6, 32, 32]}>
          <MeshDistortMaterial
            color="#00f6ff"
            speed={4}
            distort={0.4}
            radius={0.6}
            emissive="#00d2ff"
            emissiveIntensity={3}
          />
        </Sphere>

        {/* Multi-layered HUD Rings */}
        <Ring ref={innerRingRef} args={[1.4, 1.42, 64]} rotation={[Math.PI / 2, 0, 0]}>
          <meshBasicMaterial color="#00f6ff" side={THREE.DoubleSide} transparent opacity={0.6} />
        </Ring>

        <Ring ref={middleRingRef} args={[1.7, 1.75, 3]} rotation={[Math.PI / 2, 0, 0]}>
          <meshBasicMaterial color="#ff3c00" side={THREE.DoubleSide} transparent opacity={0.3} />
        </Ring>

        {/* Data Readout Ring (Thin dots) */}
        <Torus ref={dataRingRef} args={[2.0, 0.01, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
          <meshBasicMaterial color="#00d2ff" transparent opacity={0.4} />
        </Torus>

        {/* Outer Fragmented Rings */}
        <group ref={outerRingRef}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Ring
              key={i}
              args={[2.4, 2.42, 32, 1, (i * Math.PI) / 3, Math.PI / 6]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <meshBasicMaterial color="#00d2ff" side={THREE.DoubleSide} transparent opacity={0.4} />
            </Ring>
          ))}
        </group>

        {/* Ambient Lights */}
        <pointLight color="#00f6ff" intensity={10} distance={15} />
        <spotLight position={[5, 5, 5]} angle={0.3} penumbra={1} intensity={2} color="#00d2ff" />
      </Float>
    </group>
  );
};

export default JarvisCore;
