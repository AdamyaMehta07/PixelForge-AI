"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, RoundedBox, Text } from "@react-three/drei";
import { EffectComposer, DepthOfField } from "@react-three/postprocessing";

const cards = [
  { position: [-2.6, 0.4, 0], rotation: [0, 0.35, 0.08] },
  { position: [0.6, -0.2, 0.8], rotation: [0, -0.15, -0.05] },
  { position: [2.8, 0.7, -1], rotation: [0, -0.4, 0.1] },
];

function Scene({ reduced, progress }) {
  const { viewport } = useThree();
  const scale = Math.min(1, viewport.width / 8);

  useFrame(({ camera, pointer }) => {
    if (reduced) return;
    camera.position.x += (pointer.x * 0.6 - camera.position.x) * 0.05;
    camera.position.y += (pointer.y * 0.3 - camera.position.y) * 0.05;
    camera.position.z += (7 - progress.current * 3 - camera.position.z) * 0.08;
    camera.lookAt(0, 0, 0);
  });

  return (
    <group scale={scale}>
      <Text position={[0, 0.5, -2]} fontSize={1.8} color="#fff0dc">
        PIXELFORGE
      </Text>

      {cards.map((card, i) => (
        <Float key={i} speed={reduced ? 0 : 2} floatIntensity={0.6}>
          <RoundedBox args={[1.8, 2.4, 0.1]} radius={0.05} {...card}>
            <meshPhysicalMaterial
              color="#fff0dc"
              transmission={1}
              roughness={0.2}
              thickness={0.5}
              ior={1.4}
              clearcoat={1}
            />
          </RoundedBox>
        </Float>
      ))}
    </group>
  );
}

export default function HeroScene({ progress }) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = window.matchMedia("(max-width: 768px)").matches;

  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, 1.5]}>
      <color attach="background" args={["#790b13"]} />
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 4, 5]} intensity={2.5} />
      <Scene reduced={reduced} progress={progress} />
      {!mobile && (
        <EffectComposer>
          <DepthOfField target={[0, 0, 0]} worldFocusRange={3} bokehScale={3} />
        </EffectComposer>
      )}
    </Canvas>
  );
}