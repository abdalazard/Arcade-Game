// scripts/Personagens/Player.js - MOVIMENTO E AÇÕES

import { InputControl } from '../../Controls/InputControl.js';

const HERO_SPEED = 300;
const JUMP_FORCE = 400;
const FAST_FALL_SPEED = 600;
const DASH_SPEED = 600;
const DOUBLE_TAP_TIME = 200
export class Player {
    scene;
    sprite;
    heroData;
    textSprite;
    userNameText;
    isAttacking = false;
    wasOnGround = false;
    defaultBodySize = { width: 32, height: 48 };

    controls;

    jumpCount = 0;
    MAX_JUMPS = 2;

    lastDirectionTapTime = { left: 0, right: 0 };
    isDashing = false;

    constructor(scene, heroData) {
        this.scene = scene;
        this.heroData = heroData;
        this.controls = new InputControl(scene);

        if (heroData.animations && heroData.animations.idle) {
            this.defaultBodySize = {
                width: heroData.animations.idle.frameWidth,
                height: heroData.animations.idle.frameHeight
            };
        }
    }

    create(x, y) {
        this.sprite = this.scene.physics.add.sprite(x, y, 'hero_idle');

        this.sprite.setBounce(0.1);
        this.sprite.setCollideWorldBounds(true);
        this.sprite.body.setSize(this.defaultBodySize.width, this.defaultBodySize.height);

        const level = this.heroData.initial_level || 1;
        const name = this.heroData.classe || 'Heroi';
        const userName = this.heroData.userName || 'Player1';

        const textContent = `LVL ${level} - ${name}`;

        this.textSprite = this.scene.add.text(
            x, y - 40, textContent,
            { fontSize: '10px', fill: '#FFFF00', backgroundColor: '#000000A0', padding: { x: 3, y: 1 } }
        ).setOrigin(0.5);

        this.userNameText = this.scene.add.text(
            x, y - 60, userName,
            { fontSize: '10px', fill: '#FFFFFF', backgroundColor: '#000000A0', padding: { x: 3, y: 1 } }
        ).setOrigin(0.5);

        return this.sprite;
    }

    createAnimations() {
        this.scene.anims.create({
            key: 'run',
            frames: this.scene.anims.generateFrameNumbers('hero_run', { start: 0, end: 4 }),
            frameRate: 10
        });
        this.scene.anims.create({
            key: 'turn',
            frames: this.scene.anims.generateFrameNumbers('hero_idle', { start: 0, end: 5 }),
            frameRate: 6,
            repeat: -1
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

        const attack1Data = this.heroData.attacks.attack1;
        this.scene.anims.create({
            key: 'atack1',
            frames: this.scene.anims.generateFrameNumbers(attack1Data.key, { start: 0, end: attack1Data.endFrame }),
            frameRate: 8,
            repeat: 0
        });

        this.sprite.on('animationcomplete-atack1', () => {
            this.isAttacking = false;

            // Restaura o corpo primeiro
            this.sprite.body.setSize(this.defaultBodySize.width, this.defaultBodySize.height);
            this.sprite.body.setOffset(0, 0);

            // Só reativa a gravidade se NÃO estava no chão quando atacou
            if (!this.wasOnGround) {
                this.sprite.body.allowGravity = true;
            }

            this.sprite.anims.play('turn');
        }, this);

        this.sprite.anims.play('turn');
    }

    update() {
        const isTouchingDown = this.sprite.body.touching.down;
        const velocityY = this.sprite.body.velocity.y;
        const movement = this.controls.getMovementState();
        let targetVelocityX = 0;
        let isMovingHorizontally = false;

        if (isTouchingDown) {
            this.jumpCount = 0;
            this.sprite.body.checkCollision.down = true;
        }

        // --- Atualização do Texto ---
        this.textSprite.x = this.sprite.x;
        this.userNameText.x = this.sprite.x;

        this.textSprite.y = this.sprite.y - (this.sprite.displayHeight / 2) - 10;
        this.userNameText.y = this.sprite.y - (this.sprite.displayHeight / 2) + 55;

        // --- Durante o ataque ---
        if (this.isAttacking) {
            // this.sprite.setVelocityX(0);

            // Se estava no chão, desativa gravidade e zera velocidade Y
            if (this.wasOnGround) {
                this.sprite.body.allowGravity = false;
                this.sprite.setVelocityY(0);
            }

            return;
        }

        if (movement.down && isTouchingDown) {
            this.sprite.body.checkCollision.down = false;

            this.scene.time.delayedCall(150, () => {
                this.sprite.body.checkCollision.down = true;
            }, [], this);
        }

        // Reativa gravidade após o ataque (se estava desligada)
        if (!this.sprite.body.allowGravity) {
            this.sprite.body.allowGravity = true;
        }

        // Inicia ataque
        if (!this.isAttacking && this.controls.checkAttackDown()) {
            this.isAttacking = true;
            this.wasOnGround = isTouchingDown;

            const attack1Data = this.heroData.attacks.attack1;
            this.sprite.body.setSize(attack1Data.frameWidth, attack1Data.frameHeight);

            const offsetX = (attack1Data.frameWidth - this.defaultBodySize.width) / 20;
            this.sprite.body.setOffset(-offsetX, 0);

            this.sprite.anims.play('atack1', true);
            return;
        }

        // -----------------------------------------------------------------
        // --- 4. Salto Duplo ---
        // -----------------------------------------------------------------
        const canDoubleJump = !isTouchingDown && this.jumpCount > 0 && this.jumpCount < this.MAX_JUMPS;

        // A lógica de input 'JustDown' deve estar no InputControl para modularização
        if (this.controls.checkJumpJustDown && this.controls.checkJumpJustDown() && (isTouchingDown || canDoubleJump)) {

            this.sprite.setVelocityY(-JUMP_FORCE);
            this.jumpCount++;
        }

        // --- Movimento ---
        if (movement.left) {
            this.sprite.setVelocityX(-HERO_SPEED);
            this.sprite.setFlipX(true);
            isMovingHorizontally = true;
        }
        else if (movement.right) {
            this.sprite.setVelocityX(HERO_SPEED);
            this.sprite.setFlipX(false);
            isMovingHorizontally = true;
        }
        else {
            this.sprite.setVelocityX(0);
        }

        if (movement.up && isTouchingDown) {
            this.sprite.setVelocityY(-JUMP_FORCE);
        }

        if (movement.down && !isTouchingDown && velocityY >= 0) {
            this.sprite.setVelocityY(FAST_FALL_SPEED);
        }

        if (movement.down && isTouchingDown) {
            this.sprite.body.checkCollision.down = false;

            this.scene.time.delayedCall(150, () => {
                this.sprite.body.checkCollision.down = true;
            }, [], this);

            // Previne a queda rápida para evitar conflito com o 'drop-through'
            return;
        }

        // --- Animações ---
        if (!isTouchingDown) {
            if (velocityY < 0) {
                this.sprite.anims.play('jump', true);
            }
            else if (velocityY > 0) {
                this.sprite.anims.play('fall', true);
            }
        }
        else {
            if (this.sprite.body.velocity.x !== 0) {
                const runData = this.heroData.animations.run;
                if (runData && this.sprite.anims.currentAnim?.key !== 'run') {
                    this.sprite.body.setSize(runData.frameWidth, runData.frameHeight);
                    const offsetX = (runData.frameWidth - this.defaultBodySize.width) / 4;
                    this.sprite.body.setOffset(-offsetX, 0);
                }

                this.sprite.anims.play('run', true);
            }
            else {
                this.sprite.body.setSize(this.defaultBodySize.width, this.defaultBodySize.height);
                this.sprite.body.setOffset(0, 0);

                this.sprite.anims.play('turn', true);
            }
        }
    }
}