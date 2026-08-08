import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

const generateSpherePoints = (count, radius) => {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const phi = Math.acos(-1 + (2 * i) / count);
    const theta = Math.sqrt(count * Math.PI) * phi;
    positions[i * 3]     = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }
  return positions;
};

const generateRandomPoints = (count, spread) => {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * spread;
  }
  return positions;
};

// Rotating wireframe globe
const TechGlobe = () => {
  const groupRef = useRef();
  const pointsRef = useRef();
  const spherePoints = useMemo(() => generateSpherePoints(3000, 3.5), []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.06;
      groupRef.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <group ref={groupRef} position={[3.5, 0, -4]}>
      {/* Wireframe sphere shell */}
      <mesh>
        <sphereGeometry args={[3.48, 40, 40]} />
        <meshBasicMaterial color="#58a6ff" wireframe transparent opacity={0.06} />
      </mesh>
      {/* Data points */}
      <Points ref={pointsRef} positions={spherePoints} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#58a6ff"
          size={0.04}
          sizeAttenuation
          depthWrite={false}
          opacity={0.6}
        />
      </Points>
    </group>
  );
};

// Ambient floating particles
const StarField = () => {
  const ref = useRef();
  const positions = useMemo(() => generateRandomPoints(2000, 25), []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.01;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#ffffff"
        size={0.015}
        sizeAttenuation
        depthWrite={false}
        opacity={0.2}
      />
    </Points>
  );
};

// Camera parallax on mouse move + scroll zoom
const CameraRig = () => {
  useFrame((state) => {
    // Mouse parallax
    const target = {
      x: state.mouse.x * 1.5,
      y: state.mouse.y * 0.8,
    };
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, target.x, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, target.y, 0.04);

    // Scroll-driven zoom — feels like flying through space
    const scrollMax = Math.max(document.body.scrollHeight - window.innerHeight, 1);
    const progress = window.scrollY / scrollMax;
    const targetZ = 8 - progress * 12;
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.04);

    state.camera.lookAt(0, 0, -2);
  });
  return null;
};

const Scene = () => {
  return (
    <>
      <color attach="background" args={['#0d1117']} />
      <fog attach="fog" args={['#0d1117', 8, 22]} />

      <CameraRig />
      <StarField />
      <TechGlobe />

      <EffectComposer disableNormalPass>
        <Bloom luminanceThreshold={0.05} mipmapBlur intensity={2.0} />
        <Vignette eskil={false} offset={0.15} darkness={1.2} />
      </EffectComposer>
    </>
  );
};

export default Scene;
