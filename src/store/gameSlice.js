import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  score: 0,
  level: 1, // 1: Hall, 2: Room2, etc.
  difficulty: 'easy', // easy, medium, hard
  gameState: 'MENU', // MENU, PLAYING, WON, LOST
  balloons: [], // { id, x, y, z, speed, color }
  health: 100,
  timeLeft: 40, // 40 seconds timer
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    startGame: (state) => {
      state.score = 0;
      state.level = 1;
      state.gameState = 'PLAYING';
      state.balloons = [];
      state.health = 100;
      state.timeLeft = 40;
    },
    tickTimer: (state, action) => {
      state.timeLeft -= action.payload;
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        // Game Over logic handled in component or here? 
        // Let's do it in component to check score thresholds, or here if we want strict logic.
        // User said: "in 40sec user should get at least 100pts if not show failed".
        if (state.score < 100) {
            state.gameState = 'LOST';
        } else {
            state.gameState = 'WON';
        }
      }
    },
    setDifficulty: (state, action) => {
      state.difficulty = action.payload;
    },
    addScore: (state, action) => {
      state.score += action.payload;
    },
    removeBalloon: (state, action) => {
      // action.payload is the balloon ID
      state.balloons = state.balloons.filter(b => b.id !== action.payload);
    },
    addBalloon: (state, action) => {
        state.balloons.push(action.payload);
    },
    decreaseScore: (state, action) => {
      state.score -= action.payload;
      if (state.score < 0) state.score = 0; // Prevent negative score? Or allow it?
    },
    setGameState: (state, action) => {
      state.gameState = action.payload;
    },
    changeLevel: (state, action) => {
      state.level = action.payload;
    },
  },
});

export const { startGame, setDifficulty, addScore, decreaseScore, setGameState, changeLevel, removeBalloon, addBalloon, tickTimer } = gameSlice.actions;
export default gameSlice.reducer;
