// src/app/page.tsx
'use client'; // Necessário para usar hooks como useState e useEffect

import { useState } from 'react';
import GameCanvas from './components/GameCanvas';
import { GameState } from './game/core/GameLoop';
import MainMenu from './components/MainMenu';
import HUD from './components/HUD';

export default function Home() {
  const [currentLevel, setCurrentLevel] = useState<number | null>(null);
  const [gameState, setGameState] = useState<GameState | null>(null);

  const handleStartGame = (levelIndex: number) => {
    setCurrentLevel(levelIndex);
  };

  const handleBackToMenu = () => {
    setCurrentLevel(null);
    setGameState(null);
  };

  if (currentLevel === null) {
    return <MainMenu onStartGame={handleStartGame} />;
  }

  return (
    <div id="gameContainer">
      {gameState && <HUD gameState={gameState} />}
      <GameCanvas
        levelIndex={currentLevel}
        onGameOver={handleBackToMenu} // Ou poderia mostrar uma tela de "Game Over"
        onStateUpdate={setGameState}
      />
      {/* Botões de controle podem ser adicionados aqui ou dentro do HUD */}
    </div>
  );
}