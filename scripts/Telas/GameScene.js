import { Player } from '../Personagens/Player.js';
import { Platforms } from '../Objetos/Platforms.js';
import { loadGameAssets } from '../Animations/AssetsLoader.js';
// É preciso importar a UIScene e o LoadManager se você usa a estrutura de 2 fases
// import { UIScene } from './UIScene.js'; 
// import { loadDependentHeroAssets } from '../Utils/LoadManager.js'; 


let heroManager;
let platforms;
let bg;

export class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
    }

    preload() {
        // 1. Inicia o carregamento do Lote 1 (Base e JSONs)
        loadGameAssets(this);

        // --- FASE 2: ORQUESTRAÇÃO DO SEGUNDO CARREGAMENTO (AJUSTE CRUCIAL AQUI) ---
        // Usamos 'once' para o Lote 1 e 'on' para o Lote 2.
        this.load.once('complete', () => {
            // Este bloco roda assim que o JSON é carregado
            const heroData = this.cache.json.get('heroData');
            const attack1Data = heroData.attacks.attack1;

            // Carrega o asset de ataque com os dados do JSON
            this.load.spritesheet(attack1Data.key, attack1Data.path, {
                frameWidth: attack1Data.frameWidth,
                frameHeight: attack1Data.frameHeight,
                endFrame: attack1Data.endFrame
            });

            // Inicia o carregamento do Lote 2
            this.load.start();
        });
    }

    // ---

    create() {
        bg = this.add.image(800, 400, 'forest_level1_tiles').setDisplaySize(1600, 800);
        bg.setScrollFactor(0.3);

        const heroData = this.cache.json.get('heroData');
        heroManager = new Player(this, heroData);

        const platformManager = new Platforms(this);
        platforms = platformManager.createPlatforms();

        const heroSprite = heroManager.create(100, 850);
        heroManager.createAnimations();

        this.physics.add.collider(heroSprite, platforms);

        this.cameras.main.startFollow(heroSprite);
        this.cameras.main.setZoom(2);
        this.cameras.main.setBounds(0, 0, 1600, 800);

        this.scene.launch('UIScene');

        console.log('Cena, Herói e Plataformas criados.');
    }

    // ---

    update() {
        heroManager.update();
    }
}