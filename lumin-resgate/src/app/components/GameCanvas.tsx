// src/components/GameCanvas.tsx
import { useRef, useEffect } from 'react';
import { GameLoop, GameState } from '../game/core/GameLoop';

interface GameCanvasProps {
  levelIndex: number;
  onGameOver: () => void;
  onStateUpdate: (state: GameState) => void;
}

const GameCanvas = ({ levelIndex, onGameOver, onStateUpdate }: GameCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Inicializa o jogo
    const game = new GameLoop(ctx, levelIndex, onStateUpdate);
    const { start, stop } = game.init();

    start(); // Inicia o loop do jogo

    // Função de limpeza para parar o loop quando o componente for desmontado
    return () => {
      stop();
    };
  }, [levelIndex, onStateUpdate]); // Reinicia se o nível mudar

  return <canvas ref={canvasRef} id="gameCanvas" width="800" height="400" />;
};

export default GameCanvas;