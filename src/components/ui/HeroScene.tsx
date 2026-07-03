"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdaptiveDpr, AdaptiveEvents } from "@react-three/drei";
import * as THREE from "three";

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function Particles({ count = 80 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const [positions, sizes] = useMemo(() => {
    const rng = seededRandom(42);
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);
      const r = 3 + rng() * 4;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      sz[i] = 0.008 + rng() * 0.02;
    }
    return [pos, sz];
  }, [count]);

  useFrame(({ pointer }) => {
    mouseRef.current.x += (pointer.x * 0.3 - mouseRef.current.x) * 0.02;
    mouseRef.current.y += (pointer.y * 0.3 - mouseRef.current.y) * 0.02;
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.0004;
      meshRef.current.rotation.y += 0.0006;
      meshRef.current.position.x = mouseRef.current.x * 0.2;
      meshRef.current.position.y = -mouseRef.current.y * 0.2;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#c9a9ff"
        transparent
        opacity={0.5}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function Scene() {
  const torusRef = useRef<THREE.Mesh>(null);
  const icosaRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useFrame((_state, delta) => {
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;

    if (torusRef.current) {
      torusRef.current.rotation.x += delta * 0.12;
      torusRef.current.rotation.y += delta * 0.18;
      torusRef.current.position.x += (mx * 0.25 - torusRef.current.position.x) * 0.015;
      torusRef.current.position.y += (-my * 0.25 - torusRef.current.position.y) * 0.015;
    }

    if (icosaRef.current) {
      icosaRef.current.rotation.x += delta * 0.08;
      icosaRef.current.rotation.z += delta * 0.1;
      icosaRef.current.position.x += (mx * 0.12 - icosaRef.current.position.x) * 0.015;
      icosaRef.current.position.y += (-my * 0.12 - icosaRef.current.position.y) * 0.015;
    }

    if (glowRef.current) {
      const s = 1 + Math.sin(_state.clock.elapsedTime * 0.5) * 0.08;
      glowRef.current.scale.setScalar(s);
      glowRef.current.position.x += (mx * 0.08) * 0.01;
      glowRef.current.position.y += (-my * 0.08) * 0.01;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[2, 2, 3]} intensity={0.6} />
      <directionalLight position={[-2, -1, 2]} intensity={0.4} color="#c9a9ff" />

      {/* Ambient glow sphere */}
      <mesh ref={glowRef} position={[0, 0, -2]}>
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshBasicMaterial
          color="#c9a9ff"
          transparent
          opacity={0.04}
          depthWrite={false}
        />
      </mesh>

      {/* Main torus knot */}
      <mesh ref={torusRef} position={[-2.2, 0.5, 0]}>
        <torusKnotGeometry args={[0.55, 0.2, 128, 24]} />
        <meshStandardMaterial
          color="#c9a9ff"
          metalness={0.6}
          roughness={0.2}
          transparent
          opacity={0.55}
          emissive="#c9a9ff"
          emissiveIntensity={0.08}
        />
      </mesh>

      {/* Wireframe icosahedron */}
      <mesh ref={icosaRef} position={[2, -0.8, -1]}>
        <icosahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial
          color="#8b6fd6"
          metalness={0.3}
          roughness={0.3}
          transparent
          opacity={0.35}
          wireframe
          emissive="#8b6fd6"
          emissiveIntensity={0.04}
        />
      </mesh>

      {/* Floating particles */}
      <Particles count={100} />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
        <Scene />
      </Canvas>
    </div>
  );
}
