import React, { useEffect, useRef } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { PointerLockControls } from '@react-three/drei';
import * as THREE from 'three';
import { useDispatch, useSelector } from 'react-redux';
import { addScore, decreaseScore, removeBalloon } from '../store/gameSlice';

export default function Player() {
  const { camera, scene } = useThree();
  const dispatch = useDispatch();
  const gameState = useSelector((state) => state.game.gameState);
  
  // Controls Ref
  const controlsRef = useRef();

  // Movement state
  const moveForward = useRef(false);
  const moveBackward = useRef(false);
  const moveLeft = useRef(false);
  const moveRight = useRef(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      switch (event.code) {
        case 'ArrowUp':
        case 'KeyW': moveForward.current = true; break;
        case 'ArrowLeft':
        case 'KeyA': moveLeft.current = true; break;
        case 'ArrowDown':
        case 'KeyS': moveBackward.current = true; break;
        case 'ArrowRight':
        case 'KeyD': moveRight.current = true; break;
      }
    };

    const handleKeyUp = (event) => {
      switch (event.code) {
        case 'ArrowUp':
        case 'KeyW': moveForward.current = false; break;
        case 'ArrowLeft':
        case 'KeyA': moveLeft.current = false; break;
        case 'ArrowDown':
        case 'KeyS': moveBackward.current = false; break;
        case 'ArrowRight':
        case 'KeyD': moveRight.current = false; break;
      }
    };

    const handleClick = () => {
      if (gameState !== 'PLAYING') return;

      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
      const intersects = raycaster.intersectObjects(scene.children, true);
      const hit = intersects.find(hit => hit.object.userData && hit.object.userData.type === 'balloon');

      if (hit) {
        const balloonData = hit.object.userData;
        const yPos = hit.object.position.y;

        // Check floor height directly (0.5 is radius, so center is at 0.5 when on floor)
        // Give a small buffer, e.g., < 0.6 means it's on floor
        const isOnFloor = yPos <= 0.6;

        if (!isOnFloor) {
           dispatch(addScore(10));
           // Trigger explosion visual
           window.dispatchEvent(new CustomEvent('balloon-hit-visual', { 
             detail: { 
               id: balloonData.id, 
               position: hit.object.position.clone(), 
               color: hit.object.material.color 
             } 
           }));
        } else {
           dispatch(decreaseScore(5));
        }

        // Trigger immediate visual removal via store
        dispatch(removeBalloon(balloonData.id));
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    document.addEventListener('mousedown', handleClick);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
      document.removeEventListener('mousedown', handleClick);
    };
  }, [camera, scene, gameState, dispatch]);

  useFrame((state, delta) => {
    if (gameState !== 'PLAYING' || !controlsRef.current) return;

    const speed = 10.0 * delta;

    if (moveForward.current) controlsRef.current.moveForward(speed);
    if (moveBackward.current) controlsRef.current.moveForward(-speed);
    if (moveRight.current) controlsRef.current.moveRight(speed);
    if (moveLeft.current) controlsRef.current.moveRight(-speed);

    // Boundary check (Simple clamping)
    const bounds = 14;
    camera.position.x = Math.max(-bounds, Math.min(bounds, camera.position.x));
    camera.position.z = Math.max(-bounds, Math.min(bounds, camera.position.z));
    camera.position.y = 2; // Locked height
  });

  return (
    <PointerLockControls ref={controlsRef} selector="#root" />
  );
}
