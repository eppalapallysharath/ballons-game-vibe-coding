import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

export default function Gun() {
  const { camera } = useThree();
  const gunRef = useRef();
  const flashRef = useRef();
  
  // Animation state
  const recoil = useRef(0);
  const flashIntensity = useRef(0);
  const recoilDuration = 0.1; // seconds

  React.useEffect(() => {
    const handleShoot = () => {
        recoil.current = 1.0;
        flashIntensity.current = 1.0;
        console.log("Gun Fired!"); // Debug
    };
    
    document.addEventListener('mousedown', handleShoot);
    return () => document.removeEventListener('mousedown', handleShoot);
  }, []);

  useFrame((state, delta) => {
    // Recoil decay
    if (recoil.current > 0) {
        recoil.current -= delta / recoilDuration;
        if (recoil.current < 0) recoil.current = 0;
    }
    
    // Flash decay
    if (flashIntensity.current > 0) {
        flashIntensity.current -= delta * 10; // Fade out fast
        if (flashIntensity.current < 0) flashIntensity.current = 0;
    }

    if (gunRef.current) {
        // Base Sway
        const swayY = Math.sin(state.clock.elapsedTime * 2) * 0.005;
        const swayX = Math.cos(state.clock.elapsedTime * 1.5) * 0.005;
        
        // Recoil Offset
        const kickback = recoil.current * 0.2;
        const kickUp = recoil.current * 0.1; // More upward kick

        // Position: Right(0.25), Down(-0.25), Forward(-0.6) - Moved closer to center and further out
        const baseOffset = new THREE.Vector3(0.25 + swayX, -0.25 + swayY + kickUp, -0.6 + kickback);
        
        baseOffset.applyQuaternion(camera.quaternion);
        gunRef.current.position.copy(camera.position).add(baseOffset);
        
        gunRef.current.quaternion.copy(camera.quaternion);
        gunRef.current.rotateX(recoil.current * 0.2); // More rotation
    }
    
    // Update Flash Visibility/Scale
    if (flashRef.current) {
        flashRef.current.visible = flashIntensity.current > 0;
        const s = 1 + Math.random(); // Randomize size slightly
        flashRef.current.scale.set(s, s, s);
        flashRef.current.material.opacity = flashIntensity.current;
    }
  });

  return (
    <group ref={gunRef}>
      {/* Gun Body */}
      <mesh renderOrder={1}>
        <boxGeometry args={[0.08, 0.08, 0.5]} />
        <meshStandardMaterial color="#444" depthTest={false} depthWrite={false} />
      </mesh>
      
      {/* Muzzle Flash */}
      <mesh ref={flashRef} position={[0, 0, -0.3]} renderOrder={2}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshBasicMaterial color="#ffff00" transparent opacity={0.0} depthTest={false} depthWrite={false} />
      </mesh>
    </group>
  );
}
