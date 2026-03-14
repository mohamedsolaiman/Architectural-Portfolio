import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges, MeshDistortMaterial, Float, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

function Building({ position, scale, rotation }: { position: [number, number, number], scale: [number, number, number], rotation?: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
      // Gentle floating
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.1;
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      scale={scale}
      rotation={rotation || [0, 0, 0]}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial 
        color={hovered ? "#333" : "#f5f2ed"} 
        transparent 
        opacity={0.8}
        roughness={0.2}
        metalness={0.8}
      />
      <Edges scale={1} threshold={15} color="#1a1a1a" />
    </mesh>
  );
}

function AbstractShape() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={[2, 0, -2]}>
        <icosahedronGeometry args={[1.5, 0]} />
        <meshStandardMaterial color="#f5f2ed" transparent opacity={0.5} roughness={0.1} metalness={0.5} />
        <Edges scale={1} threshold={15} color="#1a1a1a" />
      </mesh>
    </Float>
  );
}

export default function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={45} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} />
      
      <group position={[3, -1, -1]}>
        {/* Central structure */}
        <Building position={[0, 0, 0]} scale={[2, 4, 2]} />
        
        {/* Surrounding blocks */}
        <Building position={[-2.5, -0.5, 1]} scale={[1.5, 3, 1.5]} />
        <Building position={[2.5, -1, -1]} scale={[1.5, 2, 1.5]} />
        <Building position={[-1, -1.5, 3]} scale={[1, 1, 1]} />
        <Building position={[1.5, -0.5, 2.5]} scale={[1, 3, 1]} />
        
        {/* Abstract element */}
        <AbstractShape />
      </group>
    </>
  );
}
