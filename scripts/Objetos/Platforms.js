// Platforms.js

export class Platforms {
    scene; 
    constructor(scene) {
        this.scene = scene;
    }
    createPlatforms() {
        
        const platforms = this.scene.physics.add.staticGroup();        
        
        platforms.create(800, 780, 'ground_level1').setScale(4, 1).refreshBody();         
        
        platforms.create(300, 380, 'ground_level1');
        platforms.create(300, 680, 'ground_level1');
        
        platforms.create(750, 560, 'ground_level1');
        platforms.create(750, 450, 'ground_level1').setScale(0.2, 1).refreshBody();
        
        platforms.create(1250, 660, 'ground_level1');
        platforms.create(1250, 360, 'ground_level1');
        
        return platforms;
    }
}