import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import type * as THREE from 'three';

function RotatingCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.3;
      meshRef.current.rotation.y = t * 0.4;
    }
    if (wireRef.current) {
      wireRef.current.rotation.x = Math.cos(t * 0.2) * 0.4;
      wireRef.current.rotation.y = t * 0.3;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.2, 1]} />
        <MeshDistortMaterial
          color="#3b82f6"
          emissive="#1d4ed8"
          emissiveIntensity={0.15}
          wireframe
          speed={2}
          distort={0.3}
          radius={1.2}
          transparent
          opacity={0.3}
        />
      </mesh>
      <mesh ref={wireRef}>
        <octahedronGeometry args={[1.0, 0]} />
        <meshStandardMaterial
          color="#60a5fa"
          wireframe
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  );
}

const PARTICLE_COUNT = 40;
const particlePositions = new Float32Array(PARTICLE_COUNT * 3);
for (let i = 0; i < PARTICLE_COUNT; i++) {
  particlePositions[i * 3] = (Math.random() - 0.5) * 6;
  particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 6;
  particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 3;
}

function FloatingParticles() {
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={PARTICLE_COUNT}
          array={particlePositions}
          itemSize={3}
          args={[particlePositions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#93c5fd"
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

export function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
      dpr={[1, 1.5]}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={0.6} color="#3b82f6" />
      <pointLight position={[-3, -2, -2]} intensity={0.3} color="#1d4ed8" />
      <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
        <RotatingCore />
      </Float>
      <FloatingParticles />
    </Canvas>
  );
}
