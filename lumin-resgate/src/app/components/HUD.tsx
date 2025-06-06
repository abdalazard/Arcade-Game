// src/components/HUD.tsx

import { GameState } from "../game/core/GameLoop";

interface HUDProps {
  gameState: GameState;
}

const HUD = ({ gameState }: HUDProps) => {
  return (
    <>
      <div className="info">
        <span>Nível: <strong id="levelDisplay">{gameState.level}</strong></span>
        <span>Placar: <strong id="scoreDisplay">{gameState.score}</strong></span>
        <span>Vidas: <strong id="livesDisplay">{gameState.lives}</strong></span>
        <span>Pulso: <strong id="pulseCooldownDisplay">{gameState.pulseCooldown}</strong></span>
      </div>
      <div className="controls">
        <p>Use <span className="key-hint">Setas</span> para mover, <span className="key-hint">Espaço</span> para pular.</p>
        <p>Pressione <span className="key-hint">X</span> para Pulso de Luz.</p>
      </div>
      {/* Futuramente, você pode adicionar botões de "Game Over" aqui,
        tornando-os visíveis com base em uma propriedade do gameState, por exemplo:
        {gameState.isGameOver && (
          <div>
            <button id="resetButton">Jogar Novamente</button>
            <button id="mainMenuButton">Menu Principal</button>
          </div>
        )}
      */}
    </>
  );
};

export default HUD;