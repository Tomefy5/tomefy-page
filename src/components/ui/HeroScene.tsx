"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdaptiveDpr, AdaptiveEvents } from "@react-three/drei";
import type { LineSegments, Mesh, Points } from "three";

const AdditiveBlending = 1;
const DoubleSide = 2;

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function useInViewport(ref: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return inView;
}

function NeuralWeb({ count = 35, paused }: { count?: number; paused: boolean }) {
  const lineRef = useRef<LineSegments>(null);

  const nodePositions = useMemo(() => {
    const rng = seededRandom(44);
    const pos: number[][] = [];
    for (let i = 0; i < count; i++) {
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);
      const r = 1.0 + rng() * 2.8;
      pos.push([
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi),
      ]);
    }
    return pos;
  }, [count]);

  const linePairs = useMemo(() => {
    const pairs: number[] = [];
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        const dx = nodePositions[i][0] - nodePositions[j][0];
        const dy = nodePositions[i][1] - nodePositions[j][1];
        const dz = nodePositions[i][2] - nodePositions[j][2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 2.4) {
          pairs.push(...nodePositions[i], ...nodePositions[j]);
        }
      }
    }
    return new Float32Array(pairs);
  }, [nodePositions]);

  useFrame(({ clock }) => {
    if (paused || !lineRef.current) return;
    lineRef.current.position.x =
      Math.sin(clock.elapsedTime * 0.06) * 0.08;
    lineRef.current.position.y =
      Math.cos(clock.elapsedTime * 0.05) * 0.08;
    lineRef.current.rotation.y += 0.001;
  });

  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[linePairs, 3]}
        />
      </bufferGeometry>
      <lineBasicMaterial
        color="#8b6fd6"
        transparent
        opacity={0.12}
        depthWrite={false}
      />
    </lineSegments>
  );
}

function DataParticles({ count = 50, paused }: { count?: number; paused: boolean }) {
  const meshRef = useRef<Points>(null);

  const [positions, velocities, sizes] = useMemo(() => {
    const rng = seededRandom(45);
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);
      const r = 0.5 + rng() * 3.5;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      vel[i * 3] = (rng() - 0.5) * 0.005;
      vel[i * 3 + 1] = (rng() - 0.5) * 0.005;
      vel[i * 3 + 2] = (rng() - 0.5) * 0.005;
      sz[i] = 0.008 + rng() * 0.025;
    }
    return [pos, vel, sz];
  }, [count]);

  useFrame(() => {
    if (paused || !meshRef.current) return;
    const pos = meshRef.current.geometry.attributes.position
      .array as Float32Array;
    for (let i = 0; i < count; i++) {
      pos[i * 3] += velocities[i * 3];
      pos[i * 3 + 1] += velocities[i * 3 + 1];
      pos[i * 3 + 2] += velocities[i * 3 + 2];
      const dist = Math.sqrt(
        pos[i * 3] ** 2 + pos[i * 3 + 1] ** 2 + pos[i * 3 + 2] ** 2,
      );
      if (dist > 5) {
        pos[i * 3] *= 0.97;
        pos[i * 3 + 1] *= 0.97;
        pos[i * 3 + 2] *= 0.97;
      }
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#66eeff"
        transparent
        opacity={0.5}
        sizeAttenuation
        blending={AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function AICore({ paused }: { paused: boolean }) {
  const dodecRef = useRef<Mesh>(null);
  const octaRef = useRef<Mesh>(null);
  const glowRef = useRef<Mesh>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useFrame(({ pointer, clock }) => {
    if (paused) return;
    mouseRef.current.x += (pointer.x * 0.25 - mouseRef.current.x) * 0.02;
    mouseRef.current.y += (pointer.y * 0.25 - mouseRef.current.y) * 0.02;
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;

    if (dodecRef.current) {
      dodecRef.current.rotation.x =
        Math.sin(clock.elapsedTime * 0.12) * 0.15;
      dodecRef.current.rotation.y += 0.006;
      dodecRef.current.position.x +=
        (mx * 0.18 - dodecRef.current.position.x) * 0.01;
      dodecRef.current.position.y +=
        (-my * 0.18 - dodecRef.current.position.y) * 0.01;
    }

    if (octaRef.current) {
      octaRef.current.rotation.x += 0.004;
      octaRef.current.rotation.z += 0.006;
      octaRef.current.position.x +=
        (mx * 0.1 - octaRef.current.position.x) * 0.015;
      octaRef.current.position.y +=
        (-my * 0.1 - octaRef.current.position.y) * 0.015;
    }

    if (glowRef.current) {
      const s = 1 + Math.sin(clock.elapsedTime * 0.4) * 0.07;
      glowRef.current.scale.setScalar(s);
      glowRef.current.position.x += mx * 0.005;
      glowRef.current.position.y += -my * 0.005;
    }
  });

  return (
    <>
      {/* Ambient glow */}
      <mesh ref={glowRef} position={[0, 0, -1.5]}>
        <sphereGeometry args={[1.3, 32, 32]} />
        <meshBasicMaterial
          color="#c9a9ff"
          transparent
          opacity={0.045}
          depthWrite={false}
        />
      </mesh>

      {/* Outer wireframe dodecahedron — the "AI brain" */}
      <mesh ref={dodecRef} position={[0, 0, 0]}>
        <dodecahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial
          color="#c9a9ff"
          metalness={0.6}
          roughness={0.2}
          transparent
          opacity={0.45}
          wireframe
          emissive="#8b6fd6"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Inner octahedron — the "processor core" */}
      <mesh ref={octaRef} position={[0, 0, 0]}>
        <octahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial
          color="#66eeff"
          metalness={0.8}
          roughness={0.1}
          transparent
          opacity={0.5}
          emissive="#66eeff"
          emissiveIntensity={0.15}
        />
      </mesh>
    </>
  );
}

function OrbitRing({
  radius = 1.5,
  speed = 0.3,
  color = "#66eeff",
  tiltX = 0,
  tiltZ = 0,
  paused,
}: {
  radius?: number;
  speed?: number;
  color?: string;
  tiltX?: number;
  tiltZ?: number;
  paused: boolean;
}) {
  const ringRef = useRef<Mesh>(null);
  const dotsRef = useRef<Points>(null);

  const dotPositions = useMemo(() => {
    const count = 10;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = Math.sin(angle) * radius;
      pos[i * 3 + 2] = 0;
    }
    return pos;
  }, [radius]);

  useFrame((_, delta) => {
    if (paused) return;
    if (ringRef.current) ringRef.current.rotation.z += delta * speed;
    if (dotsRef.current) dotsRef.current.rotation.z += delta * speed;
  });

  return (
    <group rotation={[tiltX, 0, tiltZ]}>
      <mesh ref={ringRef}>
        <ringGeometry args={[radius - 0.01, radius + 0.01, 64]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.1}
          depthWrite={false}
          side={DoubleSide}
        />
      </mesh>
      <points ref={dotsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dotPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color={color}
          transparent
          opacity={0.4}
          sizeAttenuation
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

function Scene({ paused }: { paused: boolean }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[2, 2, 3]} intensity={0.6} />
      <directionalLight
        position={[-2, -1, 2]}
        intensity={0.4}
        color="#c9a9ff"
      />

      <NeuralWeb count={35} paused={paused} />
      <AICore paused={paused} />
      <OrbitRing radius={1.2} speed={0.25} color="#c9a9ff" tiltX={0.4} tiltZ={0.2} paused={paused} />
      <OrbitRing radius={1.5} speed={-0.18} color="#66eeff" tiltX={-0.3} tiltZ={0.5} paused={paused} />
      <OrbitRing radius={1.9} speed={0.22} color="#c9a9ff" tiltX={0.6} tiltZ={-0.15} paused={paused} />
      <DataParticles count={50} paused={paused} />
    </>
  );
}

export default function HeroScene() {
  const [cameraZ, setCameraZ] = useState(7);
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInViewport(containerRef);

  useEffect(() => {
    const update = () => setCameraZ(window.innerWidth < 768 ? 9 : 7);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, cameraZ], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
        <Scene paused={!inView} />
      </Canvas>
    </div>
  );
}
