// scripts/Objetos/TilemapLoader.js

export class TileMapLoader {
    scene;
    map;

    constructor(scene) {
        this.scene = scene;
    }

    /**
     * Cria o mapa do jogo e retorna a camada de colisão.
     * @param tilesetNameInTiled O nome do Tileset EXATAMENTE como está no Tiled.
     * @param tilesetKeyInPhaser A chave usada no scene.load.image() (ex: 'forestTiles').
     * @param collisionLayerName O nome da camada do Tiled que define as colisões (ex: 'GroundLayer').
     * @returns Phaser.Tilemaps.TilemapLayer A camada de colisão.
     */
    createLevel(tilesetNameInTiled, tilesetKeyInPhaser, collisionLayerName, mapKey) {
        // 1. Cria o objeto Tilemap usando a chave carregada em preload()
        this.map = this.scene.make.tilemap({ key: mapKey });        
        // 2. Adiciona a imagem do tileset ao mapa
        const tileset = this.map.addTilesetImage(tilesetNameInTiled, tilesetKeyInPhaser);
        
        // 3. Cria a camada de colisão (ex: Ground)
        const groundLayer = this.map.createLayer(collisionLayerName, tileset, 0, 0); 
        
        // 4. Configura Colisão
        // SetCollisionByProperty procura a propriedade 'collides' (definida no Tiled) 
        // e define todos os tiles com essa propriedade como sólidos.
        groundLayer.setCollisionByProperty({ collides: true }); 
        
        // Opcional: Adicionar uma camada de fundo/decoração que não colide (se existir no seu Tiled)
        // this.map.createLayer('BackgroundLayer', tileset, 0, 0);
        
        // Retorna a camada de chão para que o Hero.js possa colidir com ela na GameScene
        return groundLayer;
    }
}