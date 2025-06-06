// src/game/core/GameLoop.ts

import { levelsData } from "../scenes/levels";

export interface GameState {
  score: number;
  lives: number;
  level: number;
  pulseCooldown: string;
}

export class GameLoop {
  private ctx: CanvasRenderingContext2D;
  private levelIndex: number;
  private gameState: GameState;
  private onStateUpdate: (state: GameState) => void;
  private gameRunning = false;
  private animationFrameId: number = 0;

  // Arrays para os objetos do jogo
  // private player: Player;
  // private umbras: Umbra[];
  // ... etc

  constructor(
    ctx: CanvasRenderingContext2D,
    levelIndex: number,
    onStateUpdate: (state: GameState) => void
  ) {
    this.ctx = ctx;
    this.levelIndex = levelIndex;
    this.onStateUpdate = onStateUpdate;
    this.gameState = { score: 0, lives: 3, level: levelIndex + 1, pulseCooldown: 'Pronto' };
  }

  private initLevel() {
    const levelData = levelsData[this.levelIndex];
    // Aqui você vai criar as instâncias do Player, Umbras, etc.
    // Ex: this.player = new Player(...);
    // Ex: this.umbras = levelData.umbraConfigs.map(config => new Umbra(config));
    console.log(`Initializing level ${this.levelIndex + 1}`);
  }

  private update() {
    // Chame os métodos de update de cada objeto
    // this.player.update();
    // this.umbras.forEach(umbra => umbra.update(this.player));
    
    // Verifique colisões
    // Verifique condições de vitória/derrota
    
    // Atualize o estado para a HUD
    this.onStateUpdate(this.gameState);
  }

  private draw() {
    this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
    // Chame os métodos de draw de cada objeto
    // this.player.draw(this.ctx);
    // this.umbras.forEach(umbra => umbra.draw(this.ctx));
  }

  private loop = () => {
    if (!this.gameRunning) return;

    this.update();
    this.draw();

    this.animationFrameId = requestAnimationFrame(this.loop);
  };

  public init() {
    this.initLevel();
    const start = () => {
      this.gameRunning = true;
      this.loop();
    };
    const stop = () => {
      this.gameRunning = false;
      cancelAnimationFrame(this.animationFrameId);
    };
    return { start, stop };
  }
}