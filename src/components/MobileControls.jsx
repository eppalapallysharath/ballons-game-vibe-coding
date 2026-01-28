import React, { useState } from 'react';

export default function MobileControls() {
  // We need to simulate key presses for WASD and click for Shoot
  // This is tricky because PointerLockControls listens to specific events.
  // But Player.jsx listens to 'keydown'. We can dispatch synthetic events!

  const dispatchKey = (code, type) => {
    const event = new KeyboardEvent(type, { code, bubbles: true });
    document.dispatchEvent(event);
  };

  const handleMove = (direction, start) => {
    // direction: 'forward', 'backward', 'left', 'right'
    // code: ArrowUp/W, etc.
    let code = '';
    if (direction === 'forward') code = 'KeyW';
    if (direction === 'backward') code = 'KeyS';
    if (direction === 'left') code = 'KeyA';
    if (direction === 'right') code = 'KeyD';

    dispatchKey(code, start ? 'keydown' : 'keyup');
  };

  const handleShoot = () => {
    // Dispatch mousedown to trigger shoot
    const event = new MouseEvent('mousedown', { bubbles: true });
    document.dispatchEvent(event);
    
    // reset?
    setTimeout(() => {
        document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
    }, 100);
  };

  return (
    <div style={{
      position: 'absolute', bottom: '20px', left: '0', width: '100%', height: '150px',
      pointerEvents: 'none', // Allow clicks to pass through empty areas
      display: 'flex', justifyContent: 'space-between', padding: '0 20px',
      zIndex: 20
    }}>
      {/* Joystick / D-Pad */}
      <div style={{ pointerEvents: 'auto', display: 'grid', gridTemplateColumns: '50px 50px 50px', gap: '5px' }}>
         <div />
         <button onTouchStart={() => handleMove('forward', true)} onTouchEnd={() => handleMove('forward', false)} style={btnStyle}>▲</button>
         <div />
         <button onTouchStart={() => handleMove('left', true)} onTouchEnd={() => handleMove('left', false)} style={btnStyle}>◀</button>
         <button onTouchStart={() => handleMove('backward', true)} onTouchEnd={() => handleMove('backward', false)} style={btnStyle}>▼</button>
         <button onTouchStart={() => handleMove('right', true)} onTouchEnd={() => handleMove('right', false)} style={btnStyle}>▶</button>
      </div>

      {/* Fire Button */}
      <div style={{ pointerEvents: 'auto' }}>
        <button onTouchStart={handleShoot} style={{ ...btnStyle, width: '80px', height: '80px', borderRadius: '50%', background: 'red', fontSize: '24px' }}>
           🔥
        </button>
      </div>
    </div>
  );
}

const btnStyle = {
  width: '50px', height: '50px', background: 'rgba(255, 255, 255, 0.5)',
  border: 'none', borderRadius: '10px', fontSize: '20px', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center'
};
