
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function ParticleSphere() {
  const purpleRef = useRef<THREE.Points>(null);
  const cyanRef = useRef<THREE.Points>(null);

  const purplePositions = useMemo(() => {
    const count = 1200;
    const data = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const radius = 1.8 + Math.random() * 0.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      data[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      data[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      data[i * 3 + 2] = radius * Math.cos(phi);
    }

    return data;
  }, []);

  const cyanPositions = useMemo(() => {
    const count = 700;
    const data = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const radius = 2 + Math.random() * 0.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      data[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      data[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      data[i * 3 + 2] = radius * Math.cos(phi);
    }

    return data;
  }, []);

  useFrame((state, delta) => {
    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;

    [purpleRef, cyanRef].forEach((ref, index) => {
      if (!ref.current) return;

      ref.current.rotation.y += delta * (index === 0 ? 0.12 : -0.08);
      ref.current.rotation.x += delta * 0.04;

      ref.current.rotation.y += (mouseX * 0.15 - ref.current.rotation.y * 0.02) * delta;
      ref.current.position.y +=
        (mouseY * 0.12 - ref.current.position.y) * delta * 0.5;
    });
  });

  return (
    <>
      <Points ref={purpleRef} positions={purplePositions} stride={3}>
        <PointMaterial
          transparent
          color="#a855f7"
          size={0.026}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.9}
        />
      </Points>

      <Points ref={cyanRef} positions={cyanPositions} stride={3}>
        <PointMaterial
          transparent
          color="#22d3ee"
          size={0.018}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.8}
        />
      </Points>
    </>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-80">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ParticleSphere />
      </Canvas>
    </div>
  );
}
