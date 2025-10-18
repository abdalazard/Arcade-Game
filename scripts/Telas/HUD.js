// scripts/Telas/HUD.js

export class HUD {
    scene;
    healthText; // Objeto de texto para o HP
    manaText;   // Objeto de texto para o MP

    constructor(scene) {
        this.scene = scene;
    }

    create() {
        const HUD_X_POS = 20;
        const FONT_STYLE = { 
            fontSize: '24px', 
            fontFamily: 'Arial', // Fonte genérica para compatibilidade
            stroke: '#000000', 
            strokeThickness: 4
        };

        // --- Título do Jogo (Opcional, mas útil para branding)
        this.scene.add.text(this.scene.scale.width - 20, 20, 'I am nobody', {
            fontSize: '18px',
            fill: '#ffffff'
        }).setOrigin(1, 0).setScrollFactor(0); // setOrigin(1, 0) alinha à direita

        // --- Texto do HP
        this.healthText = this.scene.add.text(HUD_X_POS, 20, 'HP: 100', { 
            ...FONT_STYLE,
            fill: '#ff0000', // Vermelho para HP
        });
        
        // --- Texto do MP
        this.manaText = this.scene.add.text(HUD_X_POS, 50, 'MP: 50', { 
            ...FONT_STYLE,
            fill: '#0000ff', // Azul para MP
        });
        
        // Documentação: setScrollFactor(0)
        // ESSENCIAL: Garante que os textos não se movem com o mundo/câmera.
        this.healthText.setScrollFactor(0);
        this.manaText.setScrollFactor(0);
    }

    // Método principal para ser chamado a cada frame no GameScene.update()
    updateStatus(health, maxHealth, mana, maxMana) {
        // Atualiza o texto do HP
        this.healthText.setText(`HP: ${health}/${maxHealth}`);
        
        // Atualiza o texto do MP
        this.manaText.setText(`MP: ${mana}/${maxMana}`);
    }
}