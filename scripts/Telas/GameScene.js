// scripts/Telas/GameScene.js - CENA BÁSICA

import { MainHero } from '../Personagens/MainHero.js';
import { Platforms } from '../Objetos/Platforms.js';

let heroManager; 
let platforms;
let bg;

export class GameScene extends Phaser.Scene {

    constructor() {
        super('GameScene'); 
    }

    preload() {
        // Carrega fundo e chão
        this.load.image('forest_level1_tiles', '/assets/cenarios/forest_level1_tiles.png');
        

        this.load.image('ground_level1', '/assets/objetos/ground_level1.png');

        // Carrega as spritesheets do herói
        this.load.spritesheet('hero_idle', '/assets/sprites/char/hero_idle_sheet.png', { 
            frameWidth: 32, 
            frameHeight: 48,
            endFrame: 5
        });
        this.load.spritesheet('hero_run', '/assets/sprites/char/hero_run_sheet.png', { 
            frameWidth: 56, 
            frameHeight: 48,
        });
        this.load.spritesheet('hero_jump', '/assets/sprites/char/hero_jump_sheet.png', { 
            frameWidth: 32, 
            frameHeight: 48 
        });
        this.load.spritesheet('hero_fall', '/assets/sprites/char/hero_fall_sheet.png', { 
            frameWidth: 32, 
            frameHeight: 48 
        });
        
        this.load.once('complete', () => {
            console.log('Todos os assets carregados com sucesso!');
        });
    }

    create() {
        // 1. Fundo
        bg = this.add.image(800, 400, 'forest_level1_tiles').setDisplaySize(1600, 800);
        bg.setScrollFactor(0);
        // 2. Criar Plataformas
        const platformManager = new Platforms(this);
        platforms = platformManager.createPlatforms();
        
        // 3. Criar Herói
        heroManager = new MainHero(this); 
        const heroSprite = heroManager.create(100, 850);
        heroManager.createAnimations();

        // 4. Colisão
        this.physics.add.collider(heroSprite, platforms);

        this.cameras.main.startFollow(heroSprite); // Câmera segue o herói
        this.cameras.main.setZoom(2); // Zoom 2x (ajuste conforme necessário: 1.5, 2, 2.5)
        this.cameras.main.setBounds(0, 0, 1600, 800);

        console.log('Cena, Herói e Plataformas criados.');
    }

    update() {
        heroManager.update();
    }
}