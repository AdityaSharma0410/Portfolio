"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, RoundedBox, useTexture } from "@react-three/drei";
import * as THREE from "three";

/* ── Materials ── */
const darkMetal = { color: "#1a1a2e", metalness: 0.85, roughness: 0.2 };
const deskMat = { color: "#2a2a3e", metalness: 0.4, roughness: 0.6 };
const screenBg = { color: "#0a0f1a", emissive: "#0d1f35", emissiveIntensity: 0.5 };

function CodeScreen({ position, rotation, size }: {
  position: [number, number, number];
  rotation?: [number, number, number];
  size: [number, number];
}) {
  const groupRef = useRef<THREE.Group>(null);
  const lines = useMemo(() =>
    Array.from({ length: 8 }, (_, i) => ({
      y: 0.35 - i * 0.09,
      w: 0.3 + Math.random() * 0.5,
      color: i % 3 === 0 ? "#00e5ff" : i % 3 === 1 ? "#a78bfa" : "#4ade80",
    })), []);

  useFrame((s) => {
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(s.clock.elapsedTime * 0.8 + position[0]) * 0.004;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation || [0, 0, 0]}>
      <RoundedBox args={[size[0], size[1], 0.04]} radius={0.015}>
        <meshStandardMaterial {...darkMetal} />
      </RoundedBox>
      <mesh position={[0, 0, 0.025]}>
        <planeGeometry args={[size[0] - 0.06, size[1] - 0.06]} />
        <meshStandardMaterial {...screenBg} />
      </mesh>
      {lines.map((l, i) => (
        <mesh key={i} position={[-(size[0] - 0.1) / 2 + l.w / 2, l.y, 0.03]}>
          <planeGeometry args={[l.w, 0.018]} />
          <meshStandardMaterial color={l.color} emissive={l.color} emissiveIntensity={1.2} transparent opacity={0.85} />
        </mesh>
      ))}
      {/* Status dots */}
      {[0, 1, 2].map((d) => (
        <mesh key={d} position={[size[0] / 2 - 0.08, 0.38 - d * 0.06, 0.03]}>
          <circleGeometry args={[0.012, 8]} />
          <meshStandardMaterial
            color={["#ef4444", "#f59e0b", "#4ade80"][d]}
            emissive={["#ef4444", "#f59e0b", "#4ade80"][d]}
            emissiveIntensity={1.5}
          />
        </mesh>
      ))}
      <pointLight position={[0, 0, 0.15]} intensity={0.4} color="#00e5ff" distance={1.5} />
    </group>
  );
}

function Laptop({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} rotation={[-0.3, 0.2, 0]}>
      {/* Base */}
      <RoundedBox args={[0.7, 0.02, 0.45]} radius={0.005} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1e1e30" metalness={0.7} roughness={0.3} />
      </RoundedBox>
      {/* Trackpad */}
      <mesh position={[0, 0.012, 0.08]}>
        <planeGeometry args={[0.18, 0.12]} />
        <meshStandardMaterial color="#252538" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* Screen */}
      <group position={[0, 0.22, -0.18]} rotation={[-0.8, 0, 0]}>
        <RoundedBox args={[0.68, 0.42, 0.015]} radius={0.008}>
          <meshStandardMaterial {...darkMetal} />
        </RoundedBox>
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[0.62, 0.36]} />
          <meshStandardMaterial color="#0a0f1a" emissive="#1a1040" emissiveIntensity={0.6} />
        </mesh>
        {/* Purple keyboard glow reflection */}
        <mesh position={[0, -0.15, 0.012]}>
          <planeGeometry args={[0.5, 0.04]} />
          <meshStandardMaterial color="#a78bfa" emissive="#a78bfa" emissiveIntensity={0.8} transparent opacity={0.3} />
        </mesh>
      </group>
    </group>
  );
}

function PCTower({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (ref.current) {
      (ref.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        0.6 + Math.sin(s.clock.elapsedTime * 2) * 0.3;
    }
  });
  return (
    <group position={position}>
      <RoundedBox args={[0.18, 0.28, 0.18]} radius={0.02}>
        <meshStandardMaterial color="#141420" metalness={0.8} roughness={0.2} />
      </RoundedBox>
      <mesh ref={ref} position={[0, 0, 0.095]}>
        <circleGeometry args={[0.05, 16]} />
        <meshStandardMaterial color="#a78bfa" emissive="#a78bfa" emissiveIntensity={0.8} />
      </mesh>
    </group>
  );
}

function Headphones({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Stand */}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.008, 0.012, 0.16, 8]} />
        <meshStandardMaterial color="#333" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.16, 0]}>
        <torusGeometry args={[0.06, 0.015, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#252530" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Ear cups */}
      <mesh position={[-0.06, 0.14, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.04, 0.025, 12]} />
        <meshStandardMaterial color="#1a1a28" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0.06, 0.14, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.04, 0.025, 12]} />
        <meshStandardMaterial color="#1a1a28" metalness={0.5} roughness={0.4} />
      </mesh>
    </group>
  );
}

function PhotoFrame({ position }: { position: [number, number, number] }) {
  const texture = useTexture("/images/about/developer.jpg");
  return (
    <group position={position} rotation={[-0.1, -0.3, 0]}>
      <RoundedBox args={[0.22, 0.28, 0.015]} radius={0.008}>
        <meshStandardMaterial color="#1a1a28" metalness={0.6} roughness={0.3} />
      </RoundedBox>
      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[0.18, 0.22]} />
        <meshBasicMaterial map={texture} />
      </mesh>
    </group>
  );
}

function SmartDevice({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (ref.current) {
      (ref.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        1 + Math.sin(s.clock.elapsedTime * 3) * 0.5;
    }
  });
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.045, 0.055, 0.025, 16]} />
        <meshStandardMaterial color="#1a1a28" metalness={0.7} roughness={0.2} />
      </mesh>
      <mesh ref={ref} position={[0, 0.014, 0]}>
        <circleGeometry args={[0.025, 16]} />
        <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
}

function CoffeeMug({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.035, 0.03, 0.07, 12]} />
        <meshStandardMaterial color="#7eb8d8" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.03, 0.028, 0.04, 12]} />
        <meshStandardMaterial color="#5c3d2e" roughness={0.8} />
      </mesh>
    </group>
  );
}

function Phone({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0.3]}>
      <boxGeometry args={[0.06, 0.1, 0.005]} />
      <meshStandardMaterial color="#111118" metalness={0.8} roughness={0.2} />
    </mesh>
  );
}

function DeskSetup() {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((s) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.15 + Math.sin(s.clock.elapsedTime * 0.15) * 0.05,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.08 + 0.35,
        0.04
      );
    }
  });

  return (
    <group ref={groupRef} rotation={[0.35, -0.4, 0]}>
      {/* Floating desk platform */}
      <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.08}>
        <group>
          <RoundedBox args={[2.4, 0.08, 1.4]} radius={0.04} position={[0, -0.04, 0]}>
            <meshStandardMaterial {...deskMat} />
          </RoundedBox>
          {/* Desk surface highlight */}
          <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.2, 1.2]} />
            <meshStandardMaterial color="#3a3a50" metalness={0.3} roughness={0.5} transparent opacity={0.3} />
          </mesh>

          <Laptop position={[0, 0.06, 0.05]} />
          <CodeScreen position={[0.55, 0.35, -0.15]} rotation={[0, -0.15, 0]} size={[0.55, 0.75]} />
          <PCTower position={[-0.75, 0.18, -0.1]} />
          <Headphones position={[0.85, 0.06, -0.05]} />
          <Headphones position={[-0.75, 0.32, -0.05]} />
          <CoffeeMug position={[-0.95, 0.08, 0.25]} />
          <Phone position={[-0.3, 0.065, 0.35]} />
          <SmartDevice position={[0.2, 0.06, 0.38]} />
          <PhotoFrame position={[-0.45, 0.2, 0.15]} />
        </group>
      </Float>
    </group>
  );
}

function AmbientDust() {
  const count = 60;
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 4;
      p[i * 3 + 1] = (Math.random() - 0.5) * 3;
      p[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return p;
  }, []);

  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.012} color="#00e5ff" transparent opacity={0.4} sizeAttenuation blending={THREE.AdditiveBlending} />
    </points>
  );
}

function Scene() {
  return (
    <>
      <DeskSetup />
      <AmbientDust />
      <ambientLight intensity={0.25} />
      <pointLight position={[2, 3, 2]} intensity={0.8} color="#a78bfa" />
      <pointLight position={[-2, 2, 1]} intensity={0.5} color="#00e5ff" />
      <pointLight position={[0, 1, 3]} intensity={0.3} color="#4ade80" />
      <spotLight position={[0, 4, 0]} angle={0.5} penumbra={1} intensity={0.4} color="#ffffff" />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 65% 45%, transparent 0%, var(--background) 75%)",
        }}
      />
      <div className="absolute inset-0 lg:left-[40%]">
        <Canvas
          camera={{ position: [0, 1.2, 3.2], fov: 42 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          style={{ background: "transparent" }}
        >
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
}
