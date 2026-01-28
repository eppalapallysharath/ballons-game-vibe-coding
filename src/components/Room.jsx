import React from 'react';
import { useTexture } from '@react-three/drei';
import { useSelector } from 'react-redux';

export default function Room() {
  const level = useSelector((state) => state.game.level);

  // Simple Box Room
  // Size: 30x10x30
  const width = 30;
  const height = 10;
  const depth = 30;

  const wallColor = level === 1 ? "#aaa" : (level === 2 ? "#dcb" : "#88f");


  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} userData={{ type: 'floor' }}>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color="#444" />
      </mesh>

      {/* Roof */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, height, 0]} userData={{ type: 'roof' }}>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color="#888" />
      </mesh>

      {/* Walls - Front/Back/Left/Right */}
      {/* Back */}
      <mesh position={[0, height / 2, -depth / 2]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial color={wallColor} />
      </mesh>
      {/* Front */}
      <mesh position={[0, height / 2, depth / 2]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial color={wallColor} />
      </mesh>
      {/* Left */}
      <mesh position={[-width / 2, height / 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[depth, height]} />
        <meshStandardMaterial color={wallColor} />
      </mesh>
      {/* Right */}
      <mesh position={[width / 2, height / 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[depth, height]} />
        <meshStandardMaterial color={wallColor} />
      </mesh>
    </group>
  );
}
