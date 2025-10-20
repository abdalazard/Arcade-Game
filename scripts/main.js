// scripts/main.js

import { GameScene } from './Telas/GameScene.js';
import { UIScene } from './Telas/UIScene.js';

// --- CONFIGURAÇÃO DO JOGO ---
const config = {
    type: Phaser.AUTO,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 1600, 
        height: 750  
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 600 }, 
            debug: true
        }
    },
    scene: [GameScene, UIScene] 
};

const game = new Phaser.Game(config);