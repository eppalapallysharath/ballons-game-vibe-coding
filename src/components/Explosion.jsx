import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Explosion({ position, color, onComplete }) {
  const particles = useRef([]);
  // Create particles once
  if (particles.current.length === 0) {
    for (let i = 0; i < 20; i++) {
      particles.current.push({
        position: new THREE.Vector3(0, 0, 0),
        velocity: new THREE.Vector3((Math.random() - 0.5) * 5, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 5),
        scale: Math.random() * 0.5 + 0.1,
        life: 1.0
      });
    }
  }

  const group = useRef();

  useFrame((state, delta) => {
    let alive = false;
    particles.current.forEach(p => {
      p.life -= delta * 2; // Fade out speed
      if (p.life > 0) {
        alive = true;
        p.position.addScaledVector(p.velocity, delta);
      }
    });
    
    if (group.current) {
        // Update mesh positions manually or just re-render?
        // Re-rendering instances is cleaner with InstanceMesh but simple mesh array is easier for 20 particles.
    }

    if (!alive) {
      onComplete();
    }
  });

  return (
    <group position={position} ref={group}>
      {particles.current.map((p, i) => (
        p.life > 0 && (
          <mesh key={i} position={p.position} scale={[p.scale, p.scale, p.scale]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={color} transparent opacity={p.life} />
          </mesh>
        )
      ))}
    </group>
  );
}
