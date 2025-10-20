// scripts/Telas/HUD.js

export class HUD {
    scene;
    healthText; 
    manaText;   

    constructor(scene) {
        this.scene = scene;
    }

    create() {
        const HUD_X_POS = 20;
        const FONT_STYLE = { 
            fontSize: '24px', 
            fontFamily: 'Arial', 
            stroke: '#000000', 
            strokeThickness: 4
        };
        
        this.scene.add.text(this.scene.scale.width - 20, 20, 'I am nobody', {
            fontSize: '18px',
            fill: '#ffffff'
        }).setOrigin(1, 0).setScrollFactor(0); 
        
        this.healthText = this.scene.add.text(HUD_X_POS, 20, 'HP: 100', { 
            ...FONT_STYLE,
            fill: '#ff0000', 
        });        
        
        this.manaText = this.scene.add.text(HUD_X_POS, 50, 'MP: 50', { 
            ...FONT_STYLE,
            fill: '#0000ff', 
        });
        
        this.healthText.setScrollFactor(0);
        this.manaText.setScrollFactor(0);
    }

    
    updateStatus(health, maxHealth, mana, maxMana) {
        
        this.healthText.setText(`HP: ${health}/${maxHealth}`);
                
        this.manaText.setText(`MP: ${mana}/${maxMana}`);
    }
}