import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Balloon({ position, color, id, speed, onMiss }) {
  const mesh = useRef();
  const [landed, setLanded] = useState(false);

  useFrame((state, delta) => {
    if (!mesh.current || landed) return;

    // Fall down
    mesh.current.position.y -= speed * delta;

    // Check floor collision
    if (mesh.current.position.y <= 0.5) {
      mesh.current.position.y = 0.5;
      setLanded(true);
      // Update userData to reflect it's no longer falling
      mesh.current.userData.isFalling = false;
      // Maybe trigger 'missed' event if we want to penalize strictly?
      // User requested: shoot on floor = -points. So safe to just sit there.
    } else {
      mesh.current.userData.isFalling = true;
    }
  });

  return (
    <mesh
      ref={mesh}
      position={position}
      userData={{ type: 'balloon', id, isFalling: true }}
    >
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
