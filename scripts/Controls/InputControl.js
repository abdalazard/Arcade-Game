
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
     * @returns {Object} { left: boolean, right: boolean, up: boolean, down: boolean }
     */
    getMovementState() {
        return {
            left: this.cursors.left.isDown,
            right: this.cursors.right.isDown,
            up: this.cursors.up.isDown,
            down: this.cursors.down.isDown,
        };
    }

    // -------------------------------------------------------------------
    // NOVOS MÉTODOS PARA DETECÇÃO DE DUPLO CLIQUE (DASH)
    // -------------------------------------------------------------------

    /**
     * Verifica se a tecla Esquerda foi pressionada no frame atual.
     * @returns {boolean}
     */
    checkLeftJustDown() {
        return Phaser.Input.Keyboard.JustDown(this.cursors.left);
    }

    /**
     * Verifica se a tecla Direita foi pressionada no frame atual.
     * @returns {boolean}
     */
    checkRightJustDown() {
        return Phaser.Input.Keyboard.JustDown(this.cursors.right);
    }

    // -------------------------------------------------------------------
    // MÉTODOS EXISTENTES (OK)
    // -------------------------------------------------------------------

    /**
     * Verifica se a tecla de ataque foi pressionada no frame atual.
     * @returns {boolean}
     */
    checkAttackDown() {
        return Phaser.Input.Keyboard.JustDown(this.attackKey);
    }

    /**
     * Verifica se a tecla de pulo (UP) foi pressionada no frame atual.
     * @returns {boolean}
     */
    checkJumpJustDown() {
        return Phaser.Input.Keyboard.JustDown(this.cursors.up);
    }
}