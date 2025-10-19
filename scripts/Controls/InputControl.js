// scripts/Controls/InputControl.js

export class InputControl {
    cursors;
    attackKey; // Z

    constructor(scene) {
        // Inicializa as teclas de cursor padrão (Setas)
        this.cursors = scene.input.keyboard.createCursorKeys();

        // Inicializa a tecla de ataque (Z)
        this.attackKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);
    }

    /**
     * Retorna o estado atual dos controles de movimento.
     * @returns {Object} { left: boolean, right: boolean, up: boolean }
     */
    getMovementState() {
        return {
            left: this.cursors.left.isDown,
            right: this.cursors.right.isDown,
            up: this.cursors.up.isDown,
            down: this.cursors.down.isDown,
        };
    }

    /**
     * Verifica se a tecla de ataque foi pressionada no frame atual.
     * @returns {boolean}
     */
    checkAttackDown() {
        return Phaser.Input.Keyboard.JustDown(this.attackKey);
    }
}