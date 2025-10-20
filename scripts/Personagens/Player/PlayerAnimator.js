// scripts/Animations/PlayerAnimator.js

export function createPlayerAnimations(scene, heroData) {
    // 1. ANIMAÇÕES BASE
    const attack1Data = heroData.attacks.attack1;

    const anims = [
        { key: 'run', endFrame: 4, rate: 10, sheetKey: 'hero_run', repeat: -1 },
        { key: 'turn', endFrame: 5, rate: 6, sheetKey: 'hero_idle', repeat: -1 },
        { key: 'jump', endFrame: 2, rate: 3, sheetKey: 'hero_jump', repeat: 0 },
        { key: 'fall', endFrame: 3, rate: 3, sheetKey: 'hero_fall', repeat: 0 },
        { key: 'attack1', endFrame: attack1Data.endFrame, rate: 8, sheetKey: attack1Data.key, repeat: 0 },
    ];

    anims.forEach(data => {
        scene.anims.create({
            key: data.key,
            frames: scene.anims.generateFrameNumbers(data.sheetKey, { start: 0, end: data.endFrame }),
            frameRate: data.rate,
            repeat: data.repeat
        });
    });
}

export function setupAttackAnimationListener(playerInstance) {
    playerInstance.sprite.on('animationcomplete-attack1', () => {
        playerInstance.isAttacking = false;

        // Restaura o corpo
        playerInstance.sprite.body.setSize(playerInstance.defaultBodySize.width, playerInstance.defaultBodySize.height);
        playerInstance.sprite.body.setOffset(0, 0);

        // Só reativa a gravidade se NÃO estava no chão quando atacou
        if (!playerInstance.wasOnGround) {
            playerInstance.sprite.body.allowGravity = true;
        }

        playerInstance.sprite.anims.play('turn', true);
    }, playerInstance);
    playerInstance.sprite.anims.play('turn', true);

}