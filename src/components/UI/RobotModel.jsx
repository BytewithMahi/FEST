import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations, Float } from '@react-three/drei';
import * as THREE from 'three';

const RobotModel = ({ mousePos }) => {
  const group = useRef();
  // Using a stable, high-quality robot model from the official Three.js examples
  const { scene, animations } = useGLTF('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/RobotExpressive/RobotExpressive.glb');
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    // Play the 'Idle' animation if it exists
    if (actions && actions['Idle']) {
      actions['Idle'].play();
    }
  }, [actions]);

  // Head tracking and floating logic
  useFrame((state) => {
    if (!group.current) return;

    // Smoothly rotate the whole robot based on mouse position
    const targetRotationY = (mousePos.x / 20) * 1.5; // Increased range and sensitivity
    const targetRotationX = -(mousePos.y / 20) * 0.8;
    
    // Smooth transition
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetRotationY, 0.1); 
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetRotationX, 0.1);
    
    // Subtle floating
    const time = state.clock.getElapsedTime();
    group.current.position.y = -1.5 + Math.sin(time * 0.5) * 0.15;
  });

  return (
    <group ref={group} dispose={null} scale={0.6}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <primitive object={scene} />
      </Float>
      
      {/* Dynamic Cyberpunk Lighting */}
      <spotLight
        position={[5, 5, 5]}
        angle={0.15}
        penumbra={1}
        intensity={10}
        color="#00f3ff"
        castShadow
      />
      <pointLight position={[-5, 5, -5]} intensity={5} color="#bc13fe" />
    </group>
  );
};

// Preload the stable model
useGLTF.preload('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/RobotExpressive/RobotExpressive.glb');

export default RobotModel;
