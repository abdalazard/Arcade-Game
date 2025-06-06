// src/game/objects/Player.ts

import { PLAYER_HEIGHT, PLAYER_WIDTH } from "../utils/constants";

export class Player {
  x: number;
  y: number;
  width: number;
  height: number;
  // ... outras propriedades

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.width = PLAYER_WIDTH;
    this.height = PLAYER_HEIGHT;
  }

  update(/* recebe o estado do input, plataformas, etc */) {
    // Lógica de movimento, pulo, gravidade...
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = '#4ade80'; // Cor do jogador
    ctx.fillRect(this.x, this.y, this.width, this.height);
    // Desenhar rastro, etc.
  }
}