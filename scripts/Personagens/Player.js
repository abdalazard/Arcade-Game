// scripts/Personagens/Player.js - MOVIMENTO E AÇÕES (MODULARIZADO)

import { InputControl } from '../Controls/InputControl.js';

const HERO_SPEED = 300;
const JUMP_FORCE = 400;
const FAST_FALL_SPEED = 600;
const DASH_SPEED = 600;
const DOUBLE_TAP_TIME = 200;

export class Player {
    scene;
    sprite;
    heroData;
    textSprite;
    userNameText;
    controls;

    // Estados
    isAttacking = false;
    wasOnGround = false;
    isDashing = false;
    jumpCount = 0;

    // Configurações
    MAX_JUMPS = 2;
    defaultBodySize = { width: 32, height: 43 };
    lastDirectionTapTime = { left: 0, right: 0 };

    constructor(scene, heroData) {
        this.scene = scene;
        this.heroData = heroData;
        this.controls = new InputControl(scene);

        if (heroData.animations?.idle) {
            this.defaultBodySize = {
                width: heroData.animations.idle.frameWidth,
                height: heroData.animations.idle.frameHeight
            };
        }
    }

    create(x, y) {
        this._createSprite(x, y);
        this._createTexts(x, y);
        return this.sprite;
    }

    _createSprite(x, y) {
        this.sprite = this.scene.physics.add.sprite(x, y, 'hero_idle');
        this.sprite.setBounce(0.1);
        this.sprite.setCollideWorldBounds(true);
        this.sprite.body.setSize(this.defaultBodySize.width, this.defaultBodySize.height);
        this.sprite.body.setOffset(0, 0);

    }

    _createTexts(x, y) {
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
    }

    createAnimations() {
        this._createMovementAnimations();
        this._createAttackAnimations();
        this.sprite.anims.play('turn');
    }

    _createMovementAnimations() {
        const anims = [
            { key: 'run', sprite: 'hero_run', start: 0, end: 4, frameRate: 10 },
            { key: 'turn', sprite: 'hero_idle', start: 0, end: 4, frameRate: 6 },
            { key: 'jump', sprite: 'hero_jump', start: 0, end: 2, frameRate: 3, repeat: 0 },
            { key: 'fall', sprite: 'hero_fall', start: 0, end: 3, frameRate: 3, repeat: 0 }
            // Removido 'atack1' daqui para evitar duplicata/conflito
        ];

        anims.forEach(anim => {
            this.scene.anims.create({
                key: anim.key,
                frames: this.scene.anims.generateFrameNumbers(anim.sprite, { start: anim.start, end: anim.end }),
                frameRate: anim.frameRate || 5,
                repeat: anim.repeat || 0
            });
        });
    }

    _createAttackAnimations() {
        // CORREÇÃO CRÍTICA: Use optional chaining e verificação de dados.
        // Se 'attacks' ou 'attack1' for undefined, ele atribui 'null'.
        const attack1Data = this.heroData.attacks?.attack1;

        // Se os dados estiverem faltando, não criamos a animação e saímos.
        if (!attack1Data || !attack1Data.key) {
            console.warn("Aviso: Dados para animação 'atack1' ausentes ou incompletos no JSON. Animação não criada.");
            return;
        }

        this.scene.anims.create({
            key: 'atack1',
            frames: this.scene.anims.generateFrameNumbers(attack1Data.key, { start: 0, end: attack1Data.endFrame }),
            frameRate: 8,
            repeat: 0,
        });

        this.sprite.on('animationcomplete-atack1', () => this._onAttackComplete());
    }

    _onAttackComplete() {
        this.isAttacking = false;
        this._restoreBodySize();

        // CORREÇÃO DE SEGURANÇA: Garante que a gravidade volte
        this.sprite.body.allowGravity = true;

        this.sprite.anims.play('turn');
    }


    _handleAttackState(isTouchingDown) {
        if (this.wasOnGround) {
            this.sprite.body.allowGravity = false;
            this.sprite.setVelocityY(0);
        }
    }

    _handleAttackInput(isTouchingDown) {
        if (!this.controls.checkAttackDown() || this.isAttacking) return false;

        // CORREÇÃO SIMPLIFICADA: Checamos se a animação existe antes de tocá-la.
        const attackAnim = this.scene.anims.get('atack1');

        if (!attackAnim) {
            console.error("ERRO CRÍTICO: Animação 'atack1' não encontrada. Verifique o carregamento do asset.");
            return false;
        }

        this.isAttacking = true;
        this.wasOnGround = isTouchingDown;

        const attack1Data = this.heroData.attacks.attack1;

        // ... (Lógica de hitbox e offset permanece) ...

        this.sprite.body.setSize(attack1Data.frameWidth, attack1Data.frameHeight);
        const offsetX = (attack1Data.frameWidth - this.defaultBodySize.width) / 2;
        this.sprite.body.setOffset(offsetX, 0);

        this.sprite.anims.play('atack1', true);
        return true;
    }

    update() {
        const isTouchingDown = this.sprite.body.touching.down;
        const velocityY = this.sprite.body.velocity.y;
        const movement = this.controls.getMovementState();

        // 1. Estados e Textos
        this._updateTexts();
        this._resetJumpCount(isTouchingDown);

        // 2. Estado de Ataque (Imobiliza e Prioriza)
        if (this.isAttacking) {
            this._handleAttackState(isTouchingDown);
            return;
        }

        // 3. Reativa Gravidade (Se o ataque parou e a gravidade estava desligada)
        if (!this.sprite.body.allowGravity) {
            this.sprite.body.allowGravity = true;
        }

        // 4. Input de Ataque (INICIA ATAQUE)
        if (this._handleAttackInput(isTouchingDown)) { // Assume que _handleAttackInput retorna true
            return;
        }

        // 5. Drop-Through (Descer plataforma)
        if (this._handleDropThrough(movement, isTouchingDown)) {
            return;
        }

        // 6. Jump (Salto Duplo)
        this._handleJump(movement, isTouchingDown);

        // 7. Movement (Corrida/Dash)
        this._handleMovement(movement, isTouchingDown, velocityY);

        // 8. Animations
        this._handleAnimations(isTouchingDown, velocityY);
    }

    _updateTexts() {
        this.textSprite.x = this.sprite.x;
        this.userNameText.x = this.sprite.x;
        this.textSprite.y = this.sprite.y - (this.sprite.displayHeight / 2) - 10;
        this.userNameText.y = this.sprite.y - (this.sprite.displayHeight / 2) + 55;
    }

    _resetJumpCount(isTouchingDown) {
        if (isTouchingDown) {
            this.jumpCount = 0;
            this.sprite.body.checkCollision.down = true;
        }
    }

    _handleDropThrough(movement, isTouchingDown) {
        if (movement.down && isTouchingDown) {
            this.sprite.body.checkCollision.down = false;
            this.scene.time.delayedCall(150, () => {
                this.sprite.body.checkCollision.down = true;
            });
        }
    }

    _handleJump(movement, isTouchingDown) {
        const canDoubleJump = !isTouchingDown && this.jumpCount < this.MAX_JUMPS;

        // Unificado: usa justDown para pulo simples e duplo (evita pulos automáticos ao segurar)
        if (this.controls.checkJumpJustDown() && (isTouchingDown || canDoubleJump)) {
            this.sprite.setVelocityY(-JUMP_FORCE);
            this.jumpCount++;
        }
    }

    _handleMovement(movement, isTouchingDown, velocityY) {
        // Movimento horizontal
        if (movement.left) {
            this.sprite.setVelocityX(-HERO_SPEED);
            this.sprite.setFlipX(true);
        }
        else if (movement.right) {
            this.sprite.setVelocityX(HERO_SPEED);
            this.sprite.setFlipX(false);
        }
        else {
            this.sprite.setVelocityX(0);
        }

        // Queda rápida
        if (movement.down && !isTouchingDown && velocityY >= 0) {
            this.sprite.setVelocityY(FAST_FALL_SPEED);
        }
    }

    _handleAnimations(isTouchingDown, velocityY) {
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
                this._applyRunAnimation();
            }
            else {
                this._restoreBodySize();
                this.sprite.anims.play('turn', true);
            }
        }
    }

    _applyRunAnimation() {
        const runData = this.heroData.animations.run;

        if (runData && this.sprite.anims.currentAnim?.key !== 'run') {
            this.sprite.body.setSize(runData.frameWidth, runData.frameHeight);
            const offsetX = (runData.frameWidth - this.defaultBodySize.width) / 4;
            this.sprite.body.setOffset(-offsetX, 0);
        }

        this.sprite.anims.play('run', true);
    }

    _restoreBodySize() {
        this.sprite.body.setSize(this.defaultBodySize.width, this.defaultBodySize.height);
        this.sprite.body.setOffset(0, 0);
    }
}