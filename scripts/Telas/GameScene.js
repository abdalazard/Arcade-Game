import { MainHero } from '../Personagens/MainHero.js';
import { Platforms } from '../Objetos/Platforms.js';
import { loadGameAssets } from '../Animations/AssetsLoader.js';

let heroManager; 
let platforms;
let bg;
 
export class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene'); 
    }

    preload() {
        loadGameAssets(this);
        this.load.once('complete', () => {
            console.log('Todos os assets carregados com sucesso!');
        });
    }

    create() {
        bg = this.add.image(800, 400, 'forest_level1_tiles').setDisplaySize(1600, 800);
        bg.setScrollFactor(0); 

        const heroData = this.cache.json.get('heroData');
        heroManager = new MainHero(this, heroData); 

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

    update() {
        heroManager.update();
    }
}