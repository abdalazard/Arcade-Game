// // scripts/Personagens/Hero.js - SOMENTE MOVIMENTO

// const HERO_SPEED = 300;
// const JUMP_FORCE = 400;

// export class MainHero {
//     scene;
//     sprite;
//     heroData;
//     textSprite;
    
//     // Variáveis locais para a lógica de movimento
//     cursors;

//     constructor(scene) {
//         this.scene = scene;
//         this.heroData = heroData;
//     }

//     create(x, y) {
//         // CRIA O SPRITE
//         this.sprite = this.scene.physics.add.sprite(x, y, 'hero_idle');
        
//         this.sprite.setBounce(0.2);
//         this.sprite.setCollideWorldBounds(true);
//         this.sprite.body.setSize(20, 48); // Ajusta o corpo de colisão
        
//         const level = this.heroData.initial_level || 1;
//         const name = this.heroData.name || 'Heroi';
        
//         // Define o texto flutuante (Exemplo: LVL 1 - Aventureiro)
//         const textContent = `LVL ${level} - ${name}`;
        
//         this.textSprite = this.scene.add.text(
//             x, // Posição X inicial igual ao herói
//             y - 40, // Posição Y inicial: 40px ACIMA do herói (ajuste conforme o tamanho do sprite)
//             textContent,
//             {
//                 fontSize: '10px',
//                 fill: '#FFFF00', // Cor amarela para destaque
//                 backgroundColor: '#000000A0', // Fundo semitransparente
//                 padding: { x: 3, y: 1 }
//             }
//         ).setOrigin(0.5);

//         // Captura as teclas DIRECIONAIS AQUI.
//         this.cursors = this.scene.input.keyboard.createCursorKeys();
        
//         return this.sprite;
//     }

//     createAnimations() {
//         // ANIMAÇÕES TEMPORÁRIAS (usando a spritesheet dude)
//         this.scene.anims.create({
//              key: 'run',
//             frames: this.scene.anims.generateFrameNumbers('hero_run', { start: 0, end: 4 }),
//             frameRate: 10,
//         });
//         this.scene.anims.create({
//             key: 'turn',
//             frames: this.scene.anims.generateFrameNumbers('hero_idle', { start: 0, end: 5 }),
//             frameRate: 6,
//             repeat: 0
//         });
//         this.scene.anims.create({
//             key: 'jump',
//             frames: this.scene.anims.generateFrameNumbers('hero_jump', { start: 0, end: 2 }),
//             frameRate: 3,
//             repeat: 0
//         });
//         this.scene.anims.create({
//             key: 'fall',
//             frames: this.scene.anims.generateFrameNumbers('hero_fall', { start: 0, end: 3 }),
//             frameRate: 3,
//             repeat: 0
//         });
//         this.sprite.anims.play('turn');
//     }
    
//     // Lógica de Movimento no Update
//     update() {
//         const isTouchingDown = this.sprite.body.touching.down;
//         const velocityY = this.sprite.body.velocity.y;

//         this.textSprite.x = this.sprite.x;
//         // Ajustamos para ficar acima do sprite, baseando-se no centro do sprite (this.sprite.y)
//         this.textSprite.y = this.sprite.y - (this.sprite.displayHeight / 2) - 10;
        
//         // --- 1. CONTROLE HORIZONTAL (SEMPRE ATIVO) ---
//         // A velocidade horizontal é definida INDEPENDENTEMENTE de ele estar no ar ou no chão.
//         // Isso permite 'correr' (controlar a direção) enquanto pula.
        
//         if (this.cursors.left.isDown) {
//             this.sprite.setVelocityX(-HERO_SPEED);
//             this.sprite.setFlipX(true);
//         }
//         else if (this.cursors.right.isDown) {
//             this.sprite.setVelocityX(HERO_SPEED);
//             this.sprite.setFlipX(false);
//         }
//         else {
//             // Se nenhuma tecla de direção estiver pressionada, ZERA a velocidade horizontal.
//             this.sprite.setVelocityX(0);
//         }

//         // --- 2. CONTROLE VERTICAL (Salto Limitado) ---
//         // O salto só é permitido se estiver a tocar no chão.
//         if (this.cursors.up.isDown && isTouchingDown) {
//             this.sprite.setVelocityY(-JUMP_FORCE);
//         }
        
//         // --- 3. LÓGICA DA ANIMAÇÃO (Depende do estado do corpo) ---
        
//         // NO AR (Pulo ou Queda)
//         if (!isTouchingDown) {
//             if (velocityY < 0) {
//                 // A subir
//                 this.sprite.anims.play('jump', true);
//             }
//             else if (velocityY > 0) {
//                 // A descer
//                 this.sprite.anims.play('fall', true); // Assumindo que você criou a animação 'fall'
//             }
            
//             // NOTA: Não mudamos a animação horizontal ('run') no ar. Se o personagem
//             // estava a correr quando saltou, ele continua a usar o sprite de 'jump'
//             // ou 'fall' mas mantém o movimento horizontal.
//         }
        
//         // NO CHÃO
//         else {
//             if (this.sprite.body.velocity.x !== 0) {
//                 // Correr/Andar
//                 this.sprite.anims.play('run', true);
//             }
//             else {
//                 // Parado
//                 this.sprite.anims.play('turn', true); // Usamos 'turn' ou 'idle' dependendo do seu createAnimations()
//             }
//         }

//         // Salto Limitado (UP)
//         if (this.cursors.up.isDown && this.sprite.body.touching.down) {
//             this.sprite.setVelocityY(-JUMP_FORCE);
//             // Não é necessário tocar a animação aqui, pois a lógica "if (!this.sprite.body.touching.down)" acima trata disso.
//         }
//     }
// }

// scripts/Personagens/Hero.js - SOMENTE MOVIMENTO

const HERO_SPEED = 300;
const JUMP_FORCE = 400;

export class MainHero {
    scene;
    sprite;
    heroData;
    textSprite;
 
    // Variáveis locais para a lógica de movimento
    cursors;

    // --- CORREÇÃO APLICADA AQUI ---
    // O construtor deve receber 'heroData' como argumento
    constructor(scene, heroData) {
        this.scene = scene;
        this.heroData = heroData; // Agora this.heroData está corretamente definido
    }

    create(x, y) {
        // CRIA O SPRITE
        this.sprite = this.scene.physics.add.sprite(x, y, 'hero_idle');
  
        this.sprite.setBounce(0.2);
        this.sprite.setCollideWorldBounds(true);
        this.sprite.body.setSize(20, 48); // Ajusta o corpo de colisão
  
        // Os dados JSON agora são acessíveis
        const level = this.heroData.initial_level || 1;
        const name = this.heroData.name || 'Heroi';
  
        // Define o texto flutuante (Exemplo: LVL 1 - Aventureiro)
        const textContent = `LVL ${level} - ${name}`;
  
        this.textSprite = this.scene.add.text(
            x,
            y - 40,
            textContent,
            {
                fontSize: '10px',
                fill: '#FFFF00',
                backgroundColor: '#000000A0',
                padding: { x: 3, y: 1 }
            }
        ).setOrigin(0.5);

        // Captura as teclas DIRECIONAIS AQUI.
        this.cursors = this.scene.input.keyboard.createCursorKeys();
  
        return this.sprite;
    }

    createAnimations() {
        // ... (Sem alterações)
        this.scene.anims.create({
            key: 'run',
            frames: this.scene.anims.generateFrameNumbers('hero_run', { start: 0, end: 4 }),
            frameRate: 10,
        });
        this.scene.anims.create({
            key: 'turn',
            frames: this.scene.anims.generateFrameNumbers('hero_idle', { start: 0, end: 5 }),
            frameRate: 6,
            repeat: 0
        });
        this.scene.anims.create({
            key: 'jump',
            frames: this.scene.anims.generateFrameNumbers('hero_jump', { start: 0, end: 2 }),
            frameRate: 3,
            repeat: 0
        });
        this.scene.anims.create({
            key: 'fall',
            frames: this.scene.anims.generateFrameNumbers('hero_fall', { start: 0, end: 3 }),
            frameRate: 3,
            repeat: 0
        });
        this.sprite.anims.play('turn');
    }
 
    // Lógica de Movimento no Update
       update() {
        const isTouchingDown = this.sprite.body.touching.down;
        const velocityY = this.sprite.body.velocity.y;

        this.textSprite.x = this.sprite.x;
        // Ajustamos para ficar acima do sprite, baseando-se no centro do sprite (this.sprite.y)
        this.textSprite.y = this.sprite.y - (this.sprite.displayHeight / 2) - 10;
        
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