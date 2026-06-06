"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Float } from "@react-three/drei";
import * as THREE from "three";

function Sphere({ variant }: { variant?: "loader" | "default" }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const isLoader = variant === "loader";

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.12;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={meshRef} scale={isLoader ? 2.2 : 1.8}>
        <boxGeometry args={[1, 1, 0.3]} />
        <MeshDistortMaterial
          color={isLoader ? "#1a1a18" : "#00A3FF"}
          emissive={isLoader ? "#333" : "#00A3FF"}
          emissiveIntensity={isLoader ? 0.1 : 0.3}
          distort={0.15}
          speed={1.5}
          roughness={0.3}
          metalness={0.9}
        />
      </mesh>
    </Float>
  );
}

export function WebGLSphere({ variant = "default" }: { variant?: "loader" | "default" }) {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 45 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-3, -2, 2]} intensity={0.4} color="#00A3FF" />
      <Sphere variant={variant} />
    </Canvas>
  );
}
