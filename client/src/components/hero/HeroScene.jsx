"use client";

import { memo, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";

const RED = "#790b13";
const CREAM = "#efd9b4";

const cards = [
  { position: [-1.9, 0.2, -0.8], rotation: [0, 0.4, 0.08], fade: 0.5 },
  { position: [0, -0.1, 0.6], rotation: [0, -0.15, -0.05], fade: 1 },
  { position: [1.9, 0.4, -0.2], rotation: [0, -0.4, 0.1], fade: 0.8 },
];

function Card({ position, rotation, fade, reduced }) {
  return (
    <Float speed={reduced ? 0 : 2} floatIntensity={0.5}>
      <group position={position} rotation={rotation}>
        <RoundedBox args={[1.7, 2.3, 0.08]} radius={0.04}>
          <meshPhysicalMaterial color={CREAM} transparent opacity={0.25 * fade} roughness={0.1} clearcoat={1} />
        </RoundedBox>
        <mesh position={[0, 0.2, 0.06]}>
          <planeGeometry args={[1.4, 1.5]} />
          <meshBasicMaterial color={CREAM} transparent opacity={fade} />
        </mesh>
        <mesh position={[0.3, 0.55, 0.07]}>
          <circleGeometry args={[0.18, 32]} />
          <meshBasicMaterial color={RED} transparent opacity={fade} />
        </mesh>
        <mesh position={[-0.15, -0.21, 0.07]} rotation={[0, 0, Math.PI / 2]}>
          <circleGeometry args={[0.65, 3]} />
          <meshBasicMaterial color={RED} transparent opacity={fade} />
        </mesh>
        <mesh position={[-0.2, -0.85, 0.06]}>
          <planeGeometry args={[1, 0.1]} />
          <meshBasicMaterial color={CREAM} transparent opacity={fade} />
        </mesh>
      </group>
    </Float>
  );
}

function Scene({ reduced, progress }) {
  const { viewport } = useThree();
  const wide = viewport.width > 8;

  useFrame(({ camera, pointer }) => {
    if (reduced) return;
    camera.position.x += (pointer.x * 0.4 - camera.position.x) * 0.05;
    camera.position.z += (7 - progress.current * 2.5 - camera.position.z) * 0.08;
    camera.lookAt(0, 0, 0);
  });

  return (
    <group position={[wide ? 1.6 : 0, 0.2, 0]} scale={Math.min(1, viewport.width / 6)}>
      {cards.map((card, i) => (
        <Card key={i} {...card} reduced={reduced} />
      ))}
    </group>
  );
}

function HeroScene({ progress }) {
  const box = useRef(null);
  const [visible, setVisible] = useState(true);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className="h-full w-full">
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, 1.25]} frameloop={visible ? "always" : "never"}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[3, 4, 5]} intensity={2} />
        <Scene reduced={reduced} progress={progress} />
      </Canvas>
    </div>
  );
}

export default memo(HeroScene);