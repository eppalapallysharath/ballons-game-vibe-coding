import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { startGame, setDifficulty } from '../store/gameSlice';

export default function UI() {
  const { score, gameState, difficulty, timeLeft } = useSelector((state) => state.game);
  const dispatch = useDispatch();

  if (gameState === 'MENU') {
    return (
      <div style={{
        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(0,0,0,0.8)', color: 'white', zIndex: 10
      }}>
        <h1>Balloon Shooter FPV</h1>
        <p>Goal: Score 100 points in 40 seconds!</p>
        <div style={{ margin: '20px' }}>
          <label>Difficulty: </label>
          <select value={difficulty} onChange={(e) => dispatch(setDifficulty(e.target.value))} style={{ padding: '5px' }}>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
        <button onClick={() => dispatch(startGame())} style={{ padding: '10px 20px', fontSize: '20px', cursor: 'pointer' }}>
          Start Game
        </button>
      </div>
    );
  }

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10 }}>
      {/* HUD */}
      <div style={{ position: 'absolute', top: '20px', left: '20px', color: 'white', fontSize: '24px', fontWeight: 'bold' }}>
        Score: {score} <br />
        Time: {timeLeft}s
      </div>
      
      {/* Crosshair */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%', width: '20px', height: '20px',
        border: '2px solid red', borderRadius: '50%', transform: 'translate(-50%, -50%)'
      }} />

      {gameState === 'WON' && (
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'green', padding: '20px', color: 'white', textAlign: 'center', pointerEvents: 'auto' }}>
          <h1>YOU WIN!</h1>
          <button onClick={() => dispatch(startGame())} style={{ marginTop: '20px', padding: '10px 20px', fontSize: '20px', cursor: 'pointer' }}>
            Restart Game
          </button>
        </div>
      )}
      {gameState === 'LOST' && (
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'red', padding: '20px', color: 'white', textAlign: 'center', pointerEvents: 'auto' }}>
          <h1>GAME OVER</h1>
          <button onClick={() => dispatch(startGame())} style={{ marginTop: '20px', padding: '10px 20px', fontSize: '20px', cursor: 'pointer' }}>
            Restart Game
          </button>
        </div>
      )}
    </div>
  );
}
