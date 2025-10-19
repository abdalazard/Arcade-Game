
export class UIScene extends Phaser.Scene {

    constructor() {
        super('UIScene');
    }

    create() {
        // Obter os dados JSON
        const hudData = this.cache.json.get('hudData');
        const heroData = this.cache.json.get('heroData');
        
        const classe = heroData.classe;
        const labelVida = hudData.hud_text.health_label;
        const labelMana = hudData.hud_text.mana_label;
        const initialHealth = heroData.initial_health;
        const initialMana = heroData.initial_mana;


        this.healthText = this.add.text(10, 10, `Classe:  ${classe}`, {
            fontSize: '16px',
            fill: '#FFF',
            backgroundColor: '#00000080',
            padding: { x: 5, y: 5 }
        });
        // Posição (X=10, Y=10) refere-se ao canto superior da tela do jogo
        this.healthText = this.add.text(10, 40, `${labelVida} ${initialHealth}`, {
            fontSize: '16px',
            fill: '#FFF',
            backgroundColor: '#00000080',
            padding: { x: 5, y: 5 }
        });

        this.manaText = this.add.text(10, 70, `${labelMana} ${initialMana}`, {
            fontSize: '16px',
            fill: '#FFF',
            backgroundColor: '#00000080',
            padding: { x: 5, y: 5 }
        });

        // NOTA: Não é necessário usar setScrollFactor(0) aqui, 
        // pois a câmera desta cena (UIScene) nunca se move.

        console.log('HUD criado na UIScene.');
    }
}