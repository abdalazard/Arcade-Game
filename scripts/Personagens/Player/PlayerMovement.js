// scripts/Utils/PlayerMovement.js

import { HERO_SPEED, JUMP_FORCE, FAST_FALL_SPEED, MAX_JUMPS } from './PlayerAttributes.js';

/**
 * Lógica central de movimento, salto, queda e animação (o corpo do update).
 * @param player Instância da classe Player.
 */
export function handlePlayerUpdate(player) {
    const isTouchingDown = player.sprite.body.touching.down;
    const velocityY = player.sprite.body.velocity.y;
    const movement = player.controls.getMovementState();

    // --------------------------------------------------
    // 1. GESTÃO DE ESTADO NO CHÃO (RESET)
    // --------------------------------------------------
    if (isTouchingDown) {
        player.jumpCount = 0;
        player.sprite.body.checkCollision.down = true;
    }

    // ... (Logica de Texto, Gravidade e Ataque - Movida para Player.js update) ...

    // --------------------------------------------------
    // 2. MOVIMENTO HORIZONTAL E FLIP
    // --------------------------------------------------
    let targetVelocityX = 0;

    if (movement.left) {
        targetVelocityX = -HERO_SPEED;
        player.sprite.setFlipX(true);
    } else if (movement.right) {
        targetVelocityX = HERO_SPEED;
        player.sprite.setFlipX(false);
    } else {
        targetVelocityX = 0;
    }

    player.sprite.setVelocityX(targetVelocityX);

    // --------------------------------------------------
    // 3. SALTO E QUEDA RÁPIDA
    // --------------------------------------------------
    const canDoubleJump = !isTouchingDown && player.jumpCount > 0 && player.jumpCount < MAX_JUMPS;

    if (player.controls.checkJumpJustDown() && (isTouchingDown || canDoubleJump)) {
        player.sprite.setVelocityY(-JUMP_FORCE);
        player.jumpCount++;
    }

    if (movement.down && !isTouchingDown && velocityY >= 0) {
        player.sprite.setVelocityY(FAST_FALL_SPEED);
    }

    // Lógica para 'drop-through' de plataformas (se aplicável, usando checkCollision)
    if (movement.down && isTouchingDown) {
        player.sprite.body.checkCollision.down = false;
        player.scene.time.delayedCall(150, () => { player.sprite.body.checkCollision.down = true; }, [], player);
        return;
    }

    // --------------------------------------------------
    // 4. ANIMAÇÕES
    // --------------------------------------------------
    if (!isTouchingDown) {
        if (velocityY < 0) {
            player.sprite.anims.play('jump', true);
        } else if (velocityY > 0) {
            player.sprite.anims.play('fall', true);
        }
    } else {
        if (player.sprite.body.velocity.x !== 0) {
            player.sprite.anims.play('run', true);
        } else {
            player.sprite.anims.play('turn', true);
        }
    }
}