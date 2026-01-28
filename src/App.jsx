import React from 'react';
import Game from './components/Game';
import UI from './components/UI';

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <UI />
      <Game />
    </div>
  );
}
