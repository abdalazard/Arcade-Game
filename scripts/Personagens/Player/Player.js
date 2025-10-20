import { InputControl } from '../../Controls/InputControl.js';
import * as Attributes from './PlayerAttributes.js';
import { createPlayerAnimations, setupAttackAnimationListener } from './PlayerAnimator.js';
import { handlePlayerUpdate } from './PlayerMovement.js';

export class Player {
    scene;
    sprite;
    heroData;
    textSprite;
    userNameText;
    controls;

    // --- PROPRIEDADES DE ESTADO ---
    isAttacking = Attributes.InitialStatus.isAttacking;
    wasOnGround = Attributes.InitialStatus.wasOnGround;
    jumpCount = Attributes.InitialStatus.jumpCount;
    isDashing = Attributes.InitialStatus.isDashing;
    lastDirectionTapTime = Attributes.InitialStatus.lastDirectionTapTime;
    defaultBodySize = Attributes.InitialStatus.defaultBodySize;
    MAX_JUMPS = Attributes.MAX_JUMPS;

    constructor(scene, heroData) {
        this.scene = scene;
        this.heroData = heroData;
        this.controls = new InputControl(scene);

        // Inicializa o defaultBodySize baseado nos dados (se existirem)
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

        // createSprite()
    }

    createAnimations() {
        createPlayerAnimations(this.scene, this.heroData);
        setupAttackAnimationListener(this);
        this.sprite.anims.play('turn');
    }

    update() {
        this.textSprite.x = this.sprite.x;
        this.userNameText.x = this.sprite.x;

        this.textSprite.y = this.sprite.y - (this.sprite.displayHeight / 2) - 10;
        this.userNameText.y = this.sprite.y - (this.sprite.displayHeight / 2) + 55;

        // Verifica se está tocando o chão
        const isTouchingDown = this.sprite.body.touching.down || this.sprite.body.blocked.down;

        // 2. LÓGICA DE ATAQUE (DEVE FICAR AQUI, POIS TEM ALTA PRIORIDADE E MUDA O ESTADO)
        if (this.isAttacking && this.controls.checkAttackDown()) {
            this.isAttacking = true;
            this.wasOnGround = isTouchingDown;

            const attack1Data = this.heroData.attacks.attack1;
            this.sprite.body.setSize(attack1Data.frameWidth, attack1Data.frameHeight);

            const offsetX = (attack1Data.frameWidth - this.defaultBodySize.width) / 20;
            this.sprite.body.setOffset(-offsetX, 0);

            this.sprite.anims.play('attack1', true);
            return;
        }

        if (!this.sprite.body.allowGravity) {
            this.sprite.body.allowGravity = true;
        }

        // 3. MOVIMENTO E ANIMAÇÃO: CHAMA O MÓDULO EXTERNO
        handlePlayerUpdate(this);
    }

    // Métodos de Ação (Dash, Receber Dano, etc. - MANTIDOS AQUI)
    // O startDash deve ser movido para PlayerActions.js no futuro!

    // ... (Coloque o método startDash(speed) aqui, se você precisar dele novamente no futuro) ...

    createSprite() {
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
}