// scripts/Telas/GameScene.js - CENA BÁSICA

import { MainHero } from '../Personagens/MainHero.js';
import { Platforms } from '../Objetos/Platforms.js';

let heroManager; 
let platforms;

export class GameScene extends Phaser.Scene {

    constructor() {
        super('GameScene'); 
    }

    preload() {
        // Carrega um fundo e chão
        this.load.image('forest_level1_tiles', '/assets/cenarios/forest_level1_tiles.png'); 
        this.load.image('ground_level1', '/assets/objetos/platform.png');

        // Carrega o sprite do Herói
        this.load.spritesheet('heroSprite', 
            '/assets/sprites/char/hero.png', 
            { frameWidth: 32, frameHeight: 48 }
        );
        
        // Garante que o recurso externo foi carregado
        this.load.once('complete', () => {
            console.log('Todos os assets carregados com sucesso!');
        });
    }

    create() {
        // 1. Fundo
        this.add.image(1600/2, 400, 'forest_level1_tiles').setDisplaySize(1600, 800);
        
        // 2. Criar Plataformas
        const platformManager = new Platforms(this);
        platforms = platformManager.createPlatforms();
        
        // 3. Criar Herói
        heroManager = new MainHero(this); 
        const heroSprite = heroManager.create(100, 450); // O Sprite
        heroManager.createAnimations();

        // 4. Colisão
        this.physics.add.collider(heroSprite, platforms);

        console.log('Cena, Herói e Plataformas criados.');
    }

    update() {
        // 1. Lógica de Atualização do Herói
        heroManager.update();
        
        // 2. Outras lógicas de jogo (virão aqui)
    }
}