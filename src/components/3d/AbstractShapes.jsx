import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';

function MovingShapes() {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.05;
      groupRef.current.rotation.x = Math.sin(t * 0.1) * 0.1;
      
      // Gentle parallax with mouse
      const mouseX = (state.pointer.x * Math.PI) / 10;
      const mouseY = (state.pointer.y * Math.PI) / 10;
      groupRef.current.position.x += (mouseX - groupRef.current.position.x) * 0.05;
      groupRef.current.position.y += (mouseY - groupRef.current.position.y) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central big Torus Knot */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[2, 0, -5]} scale={0.7}>
          <torusKnotGeometry args={[1, 0.3, 128, 16]} />
          <meshStandardMaterial color="#58a6ff" wireframe opacity={0.15} transparent depthWrite={false} />
        </mesh>
      </Float>

      {/* Floating Icosahedrons */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[-4, 2, -8]} scale={0.5}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color="#7ee787" wireframe opacity={0.1} transparent />
        </mesh>
      </Float>

      <Float speed={1} rotationIntensity={0.8} floatIntensity={1.5}>
        <mesh position={[4, -3, -10]} scale={0.8}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color="#d2a8ff" wireframe opacity={0.1} transparent />
        </mesh>
      </Float>
      
      <Float speed={2.5} rotationIntensity={1.5} floatIntensity={2}>
        <mesh position={[-5, -4, -12]} scale={0.6}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#0ea5e9" wireframe opacity={0.15} transparent />
        </mesh>
      </Float>
    </group>
  );
}

const AbstractShapes = () => {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: -1, /* Stay completely in background behind CinematicBackground */
      pointerEvents: 'none'
    }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        <MovingShapes />
      </Canvas>
    </div>
  );
};

export default AbstractShapes;
