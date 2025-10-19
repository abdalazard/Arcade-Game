// scripts/Telas/GameScene.js - CENA BÁSICA

import { MainHero } from '../Personagens/MainHero.js';
import { Platforms } from '../Objetos/Platforms.js';
import { loadGameAssets } from '../Animations/AssetsLoader.js';

// --- AJUSTE AQUI ---
// Se UIScene for exportada como 'export class UIScene', use chaves { }
import { UIScene } from './UIScene.js'; 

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
        // 1. Fundo
        // *Correção: Seu código de fundo estava dentro dos comentários. 
        // Eu o tirei para ser executável.*
        bg = this.add.image(800, 400, 'forest_level1_tiles').setDisplaySize(1600, 800);
        
        // Exemplo: Deixando o fundo FIXO (como estava no seu código original)
        // Se a imagem de fundo for pequena e você quiser que ela preencha a tela e NÃO se mova:
        bg.setScrollFactor(0); 
        
        // 2. Acessar os dados JSON (se necessário para a criação do herói)
        const heroData = this.cache.json.get('heroData');

        // 3. Criar Plataformas
        const platformManager = new Platforms(this);
        platforms = platformManager.createPlatforms();
        
        // 4. Criar Herói
        // Você pode passar heroData para o MainHero aqui:
        heroManager = new MainHero(this, heroData); 
        const heroSprite = heroManager.create(100, 850);
        heroManager.createAnimations();

        // 5. Colisão
        this.physics.add.collider(heroSprite, platforms);

        // 6. Configuração da Câmera
        this.cameras.main.startFollow(heroSprite); 
        this.cameras.main.setZoom(2); 
        this.cameras.main.setBounds(0, 0, 1600, 800);

        // 7. INICIAR A CENA DE HUD FIXA (UIScene)
        
        this.scene.launch('UIScene'); 

        console.log('Cena, Herói e Plataformas criados.');
    }

 update() {
  heroManager.update();
 }
}