// Platforms.js

// Documentação: Classe Platforms
export class Platforms {
    scene; // Referência à cena atual

    constructor(scene) {
        this.scene = scene;
    }

    createPlatforms() {
        // Usa this.scene.physics para criar um grupo estático na cena
        const platforms = this.scene.physics.add.staticGroup();
        
        // Chão principal (base)
        // posição na tela: x, y | largura
        platforms.create(800, 780, 'ground_level1').setScale(4, 1).refreshBody(); 
        
        // Plataformas flutuantes
        // Esquerda
        platforms.create(300, 380, 'ground_level1');
        platforms.create(300, 680, 'ground_level1');

        // Centro
        platforms.create(750, 560, 'ground_level1');
        platforms.create(750, 450, 'ground_level1').setScale(0.2, 1).refreshBody();

        // Direita
        platforms.create(1250, 660, 'ground_level1');
        platforms.create(1250, 360, 'ground_level1');
        
        return platforms;
    }
}