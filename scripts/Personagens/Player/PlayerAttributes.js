// scripts/Personagens/PlayerAttributes.js

// --- CONSTANTES DE JOGABILIDADE ---
export const HERO_SPEED = 300;
export const JUMP_FORCE = 400;
export const FAST_FALL_SPEED = 600;
export const DASH_SPEED = 600;
export const DOUBLE_TAP_TIME = 200;

// --- PROPRIEDADES DE ESTADO E LIMITES ---
export const MAX_JUMPS = 2;

// --- PROPRIEDADES DE STATUS (VALORES INICIAIS) ---
export const InitialStatus = {
    maxHealth: 100,
    currentHealth: 100,
    maxMana: 50,
    currentMana: 50,
    isAttacking: false,
    isDashing: false,
    jumpCount: 0,
    wasOnGround: false,
    lastDirectionTapTime: { left: 0, right: 0 },
    defaultBodySize: { width: 32, height: 48 } // Valor de fallback
};