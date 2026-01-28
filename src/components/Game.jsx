import React, { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sky, Stars } from '@react-three/drei';
import { useSelector, useDispatch } from 'react-redux';
import { addBalloon, changeLevel, setGameState, removeBalloon, tickTimer } from '../store/gameSlice';
import Player from './Player';
import Room from './Room';
import Balloon from './Balloon';
import Gun from './Gun';
import MobileControls from './MobileControls';

// Helper for random ID
const generateId = () => Math.random().toString(36).substr(2, 9);

function Spawner() {
  const dispatch = useDispatch();
  const { gameState, difficulty, level, score, timeLeft } = useSelector((state) => state.game);
  
  const timer = useRef(0);
  const gameTimer = useRef(0);
  
  useFrame((state, delta) => {
    if (gameState !== 'PLAYING') return;

    // Game Timer
    gameTimer.current += delta;
    if (gameTimer.current >= 1) {
        dispatch(tickTimer(1));
        gameTimer.current = 0;
    }

    // Level Progression Logic
    // If Time > 0 and Score >= 100 -> Win
    if (level === 1 && score >= 50) {
        dispatch(changeLevel(2));
    } else if (score >= 100) {
        // Only win if time is remaining? Yes.
        // What if they play on? Let's just win instantly.
        dispatch(changeLevel(3)); 
        dispatch(setGameState('WON'));
    }

    // Spawning Logic
    timer.current += delta;
    let spawnRate = 2.0;
    if (difficulty === 'medium') spawnRate = 1.0;
    if (difficulty === 'hard') spawnRate = 0.5;

    if (timer.current > spawnRate) {
        timer.current = 0;
        const id = generateId();
        const x = (Math.random() - 0.5) * 20;
        const z = (Math.random() - 0.5) * 20;
        const color = `hsl(${Math.random() * 360}, 100%, 50%)`;
        
        dispatch(addBalloon({
            id,
            position: [x, 9, z],
            color,
            speed: difficulty === 'hard' ? 5 : 3
        }));
    }
  });
  return null;
}



import Explosion from './Explosion';

export default function Game() {
  const { balloons, gameState } = useSelector((state) => state.game); // balloons from store
  const dispatch = useDispatch();
  const [explosions, setExplosions] = React.useState([]);

  // Handle balloon hit event
  useEffect(() => {
    const handleBalloonHit = (e) => {
        const { id, position, color } = e.detail;
        
        // Add explosion
        setExplosions(prev => [...prev, { id: generateId(), position, color }]);
        
        // Remove balloon
        dispatch(removeBalloon(id));
    };
    
    // We need to revert Player.jsx to dispatch event OR modify Player.jsx to set state here?
    // User requested "blasting effect".
    // Currently Player.jsx dispatches `removeBalloon`. We need to intercept that or just add side effect.
    // Better: Game.jsx listens to store changes? No, store doesn't have "just removed" event.
    // Let's go back to Event Bus for visuals, or Dispatch a thunk that does both?
    // Simplest: Player.jsx dispatches an event for "Hit" AND the action.
    
    window.addEventListener('balloon-hit-visual', handleBalloonHit);
    return () => window.removeEventListener('balloon-hit-visual', handleBalloonHit);
  }, [dispatch]);

  const removeExplosion = (id) => {
    setExplosions(prev => prev.filter(e => e.id !== id));
  };

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'absolute', top: 0, left: 0, zIndex: 1 }}>
      <Canvas
        camera={{ position: [0, 2, 5], fov: 75 }}
        shadows
        pointerEvents="none" 
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} castShadow />
        <Sky sunPosition={[100, 20, 100]} />
        <Stars />
        
        {/* Game Content */}
        <Room />
        <Player />
        <Gun />
        <Spawner />
        
        {balloons.map((b) => (
            <Balloon 
                key={b.id} 
                {...b} 
            />
        ))}

        {explosions.map((e) => (
            <Explosion 
                key={e.id}
                position={e.position}
                color={e.color}
                onComplete={() => removeExplosion(e.id)}
            />
        ))}

      </Canvas>
      <MobileControls />
    </div>
  );
}
