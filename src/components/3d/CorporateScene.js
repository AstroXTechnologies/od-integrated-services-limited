'use client';
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

function ConnectedMesh() {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Slow elegant rotation
    meshRef.current.rotation.y = t * 0.05;
    meshRef.current.rotation.x = t * 0.02;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} scale={1.8}>
        <icosahedronGeometry args={[1, 1]} />
        {/* Wireframe for "Blueprint/Construction" feel */}
        <meshStandardMaterial 
            color="#00e5ff" 
            wireframe 
            transparent 
            opacity={0.15} 
        />
        {/* Inner glow */}
        <mesh>
            <icosahedronGeometry args={[1, 0]} />
            <meshBasicMaterial color="#0a1929" transparent opacity={0.9} />
        </mesh>
      </mesh>
    </Float>
  );
}

function Particles() {
    // Subtle background dust reflecting "Cleaning/Environment"
    return (
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
    )
}

export default function CorporateScene() {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}>
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ff9100" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#00e5ff" />
        <ConnectedMesh />
        <Particles />
      </Canvas>
    </div>
  );
}