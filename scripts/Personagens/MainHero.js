// scripts/Personagens/Hero.js - SOMENTE MOVIMENTO

const HERO_SPEED = 300;
const JUMP_FORCE = 400;

export class MainHero {
    scene; 
    sprite; 
    
    // Variáveis locais para a lógica de movimento
    cursors;

    constructor(scene) {
        this.scene = scene;
    }

    create(x, y) {
        // CRIA O SPRITE
        this.sprite = this.scene.physics.add.sprite(x, y, 'heroSprite');
        
        this.sprite.setBounce(0.2); 
        this.sprite.setCollideWorldBounds(true); 
        this.sprite.body.setSize(20, 48); // Ajusta o corpo de colisão
        
        // Captura as teclas DIRECIONAIS AQUI.
        this.cursors = this.scene.input.keyboard.createCursorKeys();
        
        return this.sprite;
    }

    createAnimations() {
        // ANIMAÇÕES TEMPORÁRIAS (usando a spritesheet dude)
        this.scene.anims.create({ 
            key: 'left', 
            frames: this.scene.anims.generateFrameNumbers('heroSprite', { start: 0, end: 3 }), 
            frameRate: 10, 
            repeat: -1 
        });
        this.scene.anims.create({ 
            key: 'turn', 
            frames: [ { key: 'heroSprite', frame: 4 } ], 
            frameRate: 20 
        });
        this.scene.anims.create({ 
            key: 'right', 
            frames: this.scene.anims.generateFrameNumbers('heroSprite', { start: 5, end: 8 }), 
            frameRate: 10, 
            repeat: -1 
        });
        this.sprite.anims.play('turn');
    }
    
    // Lógica de Movimento no Update
    update() {
        const isTouchingDown = this.sprite.body.touching.down;
        const velocityY = this.sprite.body.velocity.y;
        
        // --- 1. CONTROLE HORIZONTAL (SEMPRE ATIVO) ---
        // A velocidade horizontal é definida INDEPENDENTEMENTE de ele estar no ar ou no chão.
        // Isso permite 'correr' (controlar a direção) enquanto pula.
        
        if (this.cursors.left.isDown) {
            this.sprite.setVelocityX(-HERO_SPEED);
            this.sprite.setFlipX(true); 
        } 
        else if (this.cursors.right.isDown) {
            this.sprite.setVelocityX(HERO_SPEED);
            this.sprite.setFlipX(false); 
        } 
        else {
            // Se nenhuma tecla de direção estiver pressionada, ZERA a velocidade horizontal.
            this.sprite.setVelocityX(0);
        }

        // --- 2. CONTROLE VERTICAL (Salto Limitado) ---
        // O salto só é permitido se estiver a tocar no chão.
        if (this.cursors.up.isDown && isTouchingDown) {
            this.sprite.setVelocityY(-JUMP_FORCE);
        }
        
        // --- 3. LÓGICA DA ANIMAÇÃO (Depende do estado do corpo) ---
        
        // NO AR (Pulo ou Queda)
        if (!isTouchingDown) {
            if (velocityY < 0) {
                // A subir
                this.sprite.anims.play('jump', true);
            }
            else if (velocityY > 0) {
                // A descer
                this.sprite.anims.play('fall', true); // Assumindo que você criou a animação 'fall'
            }
            
            // NOTA: Não mudamos a animação horizontal ('run') no ar. Se o personagem 
            // estava a correr quando saltou, ele continua a usar o sprite de 'jump' 
            // ou 'fall' mas mantém o movimento horizontal.
        } 
        
        // NO CHÃO
        else { 
            if (this.sprite.body.velocity.x !== 0) {
                // Correr/Andar
                this.sprite.anims.play('run', true); 
            } 
            else {
                // Parado
                this.sprite.anims.play('turn', true); // Usamos 'turn' ou 'idle' dependendo do seu createAnimations()
            }
        }

        // Salto Limitado (UP)
        if (this.cursors.up.isDown && this.sprite.body.touching.down) {
            this.sprite.setVelocityY(-JUMP_FORCE);
            // Não é necessário tocar a animação aqui, pois a lógica "if (!this.sprite.body.touching.down)" acima trata disso.
        }
    }
}