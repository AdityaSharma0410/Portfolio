"use client";

import { useRef, useMemo, Suspense, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { createCodeScreenTexture } from "@/lib/textures/createCodeScreenTexture";
import { createDeveloperPhotoTexture } from "@/lib/textures/createDeveloperPhotoTexture";

function configureTexture(texture: THREE.Texture, anisotropy = 16) {
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  texture.needsUpdate = true;
  return texture;
}

function useCodeScreenTexture() {
  const { gl } = useThree();
  return useMemo(
    () => createCodeScreenTexture(gl.capabilities.getMaxAnisotropy()),
    [gl]
  );
}

function useDeveloperTexture() {
  const { gl } = useThree();
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let active = true;
    const anisotropy = gl.capabilities.getMaxAnisotropy();
    const loader = new THREE.TextureLoader();

    loader.load(
      "/images/about/developer.jpg",
      (loaded) => {
        if (!active) {
          loaded.dispose();
          return;
        }
        setTexture(configureTexture(loaded, anisotropy));
      },
      undefined,
      () => {
        if (active) {
          setTexture(createDeveloperPhotoTexture(anisotropy));
        }
      }
    );

    return () => {
      active = false;
    };
  }, [gl]);

  return texture;
}

const darkMetal = { color: "#1a1a2e", metalness: 0.85, roughness: 0.2 };
const deskMat = { color: "#2a2a3e", metalness: 0.4, roughness: 0.6 };

function CodeScreen({
  position,
  rotation,
  size,
  codeTexture,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  size: [number, number];
  codeTexture: THREE.Texture;
}) {
  const groupRef = useRef<THREE.Group>(null);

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
      <mesh position={[0, 0, 0.026]}>
        <planeGeometry args={[size[0] - 0.06, size[1] - 0.06]} />
        <meshBasicMaterial map={codeTexture} toneMapped={false} />
      </mesh>
      <pointLight position={[0, 0, 0.15]} intensity={0.35} color="#00e5ff" distance={1.5} />
    </group>
  );
}

function Laptop({
  position,
  codeTexture,
}: {
  position: [number, number, number];
  codeTexture: THREE.Texture;
}) {
  return (
    <group position={position} rotation={[-0.3, 0.2, 0]}>
      <RoundedBox args={[0.7, 0.02, 0.45]} radius={0.005} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1e1e30" metalness={0.7} roughness={0.3} />
      </RoundedBox>
      <mesh position={[0, 0.012, 0.08]}>
        <planeGeometry args={[0.18, 0.12]} />
        <meshStandardMaterial color="#252538" metalness={0.5} roughness={0.4} />
      </mesh>
      <group position={[0, 0.22, -0.18]} rotation={[-0.8, 0, 0]}>
        <RoundedBox args={[0.68, 0.42, 0.015]} radius={0.008}>
          <meshStandardMaterial {...darkMetal} />
        </RoundedBox>
        <mesh position={[0, 0, 0.012]}>
          <planeGeometry args={[0.62, 0.36]} />
          <meshBasicMaterial map={codeTexture} toneMapped={false} />
        </mesh>
        <pointLight position={[0, 0, 0.08]} intensity={0.25} color="#5b9fd4" distance={0.8} />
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
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.008, 0.012, 0.16, 8]} />
        <meshStandardMaterial color="#333" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.16, 0]}>
        <torusGeometry args={[0.06, 0.015, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#252530" metalness={0.6} roughness={0.3} />
      </mesh>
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

function PhotoFrame({
  position,
  photoTexture,
}: {
  position: [number, number, number];
  photoTexture: THREE.Texture;
}) {
  return (
    <group position={position} rotation={[-0.08, -0.25, 0]}>
      <RoundedBox args={[0.28, 0.34, 0.018]} radius={0.008}>
        <meshStandardMaterial color="#1a1a28" metalness={0.6} roughness={0.25} />
      </RoundedBox>
      <mesh position={[0, 0, 0.012]}>
        <planeGeometry args={[0.24, 0.28]} />
        <meshBasicMaterial map={photoTexture} toneMapped={false} />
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
  const codeTexture = useCodeScreenTexture();
  const photoTexture = useDeveloperTexture();

  useFrame((s) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.12 + Math.sin(s.clock.elapsedTime * 0.15) * 0.04,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.06 + 0.35,
        0.04
      );
    }
  });

  if (!photoTexture) return null;

  return (
    <group ref={groupRef} rotation={[0.35, -0.4, 0]}>
      <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.08}>
        <group>
          <RoundedBox args={[2.4, 0.08, 1.4]} radius={0.04} position={[0, -0.04, 0]}>
            <meshStandardMaterial {...deskMat} />
          </RoundedBox>
          <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.2, 1.2]} />
            <meshStandardMaterial color="#3a3a50" metalness={0.3} roughness={0.5} transparent opacity={0.3} />
          </mesh>

          <Laptop position={[0, 0.06, 0.05]} codeTexture={codeTexture} />
          <CodeScreen
            position={[0.55, 0.35, -0.15]}
            rotation={[0, -0.15, 0]}
            size={[0.55, 0.75]}
            codeTexture={codeTexture}
          />
          <PCTower position={[-0.75, 0.18, -0.1]} />
          <Headphones position={[0.85, 0.06, -0.05]} />
          <Headphones position={[-0.75, 0.32, -0.05]} />
          <CoffeeMug position={[-0.95, 0.08, 0.25]} />
          <Phone position={[-0.3, 0.065, 0.35]} />
          <SmartDevice position={[0.2, 0.06, 0.38]} />
          <PhotoFrame position={[-0.45, 0.22, 0.15]} photoTexture={photoTexture} />
        </group>
      </Float>
    </group>
  );
}

function AmbientDust() {
  const count = 40;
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
      <pointsMaterial size={0.012} color="#5b9fd4" transparent opacity={0.35} sizeAttenuation blending={THREE.AdditiveBlending} />
    </points>
  );
}

function Scene() {
  return (
    <>
      <DeskSetup />
      <AmbientDust />
      <ambientLight intensity={0.3} />
      <pointLight position={[2, 3, 2]} intensity={0.6} color="#a78bfa" />
      <pointLight position={[-2, 2, 1]} intensity={0.4} color="#5b9fd4" />
      <pointLight position={[0, 1, 3]} intensity={0.25} color="#4ade80" />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <div
        className="absolute inset-y-0 right-0 w-full lg:w-[58%] z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 70% 45%, rgba(59,125,216,0.08) 0%, transparent 55%), linear-gradient(to left, transparent 0%, transparent 100%)",
        }}
      />
      <div className="absolute inset-y-0 right-0 w-full lg:w-[55%] z-[1] pointer-events-none">
        <Canvas
          camera={{ position: [0, 1.2, 3.2], fov: 42 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          style={{ background: "transparent", pointerEvents: "none" }}
        >
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
}
