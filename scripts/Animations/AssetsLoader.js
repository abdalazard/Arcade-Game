// scripts/Utils/AssetsLoader.js

/**
 * Carrega todos os assets relacionados ao Herói.
 * @param {Phaser.Scene} scene A cena atual do Phaser.
 */
function loadHeroAssets(scene) {
    scene.load.spritesheet('hero_idle', '/assets/sprites/char/hero_idle_sheet.png', {
        frameWidth: 32,
        frameHeight: 48,
        endFrame: 5
    });
    scene.load.spritesheet('hero_run', '/assets/sprites/char/hero_run_sheet.png', {
        frameWidth: 60,
        frameHeight: 48,
    });
    scene.load.spritesheet('hero_jump', '/assets/sprites/char/hero_jump_sheet.png', {
        frameWidth: 32,
        frameHeight: 48
    });
    scene.load.spritesheet('hero_fall', '/assets/sprites/char/hero_fall_sheet.png', {
        frameWidth: 32,
        frameHeight: 48
    });

    scene.load.spritesheet('hero_attack1', '/assets/sprites/char/hero_attack1_sheet.png', {
        frameWidth: 95,
        frameHeight: 60,
    });
}

/**
 * Carrega todos os assets relacionados ao Terreno (background, chão, tiles).
 * @param {Phaser.Scene} scene A cena atual do Phaser.
 */
function loadTerrainAssets(scene) {
    scene.load.image('forest_level1_tiles', '/assets/cenarios/forest_level1_tiles.png');
    scene.load.image('ground_level1', '/assets/objetos/ground_level1.png');
}

/**
 * Carrega todos os arquivos de dados (JSON) do jogo.
 * @param {Phaser.Scene} scene A cena atual do Phaser.
 */
function loadJsonData(scene) {
    // Carrega dados do Personagem
    scene.load.json('heroData', '../data/hero.json');

    // Carrega dados do HUD
    scene.load.json('hudData', '../data/hud.json');

    // Carrega dados do Menu (se a cena precisar)
    scene.load.json('menuData', '../data/menu.json');

    // Se for carregar um arquivo JSON de configuração de mapa, ficaria aqui:
    // scene.load.json('mapConfig', '/assets/data/map_config.json');
}

/**
 * Função principal para carregar todos os assets necessários para o jogo.
 * Esta é a função que você exporta e chama na GameScene.preload().
 * @param {Phaser.Scene} scene A cena atual do Phaser.
 */
export function loadGameAssets(scene) {
    loadTerrainAssets(scene);
    loadHeroAssets(scene);
    loadJsonData(scene);

    // Adicione chamadas a outras funções de assets aqui
    // loadEnemyAssets(scene);
    // loadUIAsssets(scene);

    console.log('Iniciando carregamento de assets...');
}