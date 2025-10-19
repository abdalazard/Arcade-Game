const HERO_SPEED = 300;
const JUMP_FORCE = 400;

export class MainHero {
    scene;
    sprite;
    heroData;
    textSprite;
    
    cursors;

    constructor(scene, heroData) {
        this.scene = scene;
        this.heroData = heroData; 
    }

    create(x, y) {
        
        this.sprite = this.scene.physics.add.sprite(x, y, 'hero_idle');
  
        this.sprite.setBounce(0.2);
        this.sprite.setCollideWorldBounds(true);
        this.sprite.body.setSize(20, 48); 
        
        const level = this.heroData.initial_level || 1;
        const name = this.heroData.classe || 'Heroi';
        const userName = this.heroData.userName;
        
        const textContent = `LVL ${level} - ${name}`;
        const user = `${userName}`;
  
        this.textSprite = this.scene.add.text(
            x,
            y - 40,
            textContent,
            {
                fontSize: '10px',
                fill: '#FFFF00',
                backgroundColor: '#000000A0',
                padding: { x: 3, y: 1 }
            }
        ).setOrigin(0.5);

         this.userName = this.scene.add.text(
            x,
            y - 40,
            user,
            {
                fontSize: '10px',
                fill: '#FFFF00',
                backgroundColor: '#000000A0',
                padding: { x: 3, y: 1 }
            }
        ).setOrigin(0.5);
        
        this.cursors = this.scene.input.keyboard.createCursorKeys();
  
        return this.sprite;
    }

    createAnimations() {
        
        this.scene.anims.create({
            key: 'run',
            frames: this.scene.anims.generateFrameNumbers('hero_run', { start: 0, end: 4 }),
            frameRate: 10,
        });
        this.scene.anims.create({
            key: 'turn',
            frames: this.scene.anims.generateFrameNumbers('hero_idle', { start: 0, end: 5 }),
            frameRate: 6,
            repeat: 0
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

        this.sprite.anims.play('turn');
    }
 
    
       update() {
        const isTouchingDown = this.sprite.body.touching.down;
        const velocityY = this.sprite.body.velocity.y;

        this.textSprite.x = this.sprite.x;
        this.userName.x = this.sprite.x;
        
        this.textSprite.y = this.sprite.y - (this.sprite.displayHeight / 2) - 10;
        this.userName.y = this.sprite.y - (this.sprite.displayHeight / 2) + 60;
        
        if (this.cursors.left.isDown) {
            this.sprite.setVelocityX(-HERO_SPEED);
            this.sprite.setFlipX(true);
        }
        else if (this.cursors.right.isDown) {
            this.sprite.setVelocityX(HERO_SPEED);
            this.sprite.setFlipX(false);
        }
        else {
            
            this.sprite.setVelocityX(0);
        }
        
        if (this.cursors.up.isDown && isTouchingDown) {
            this.sprite.setVelocityY(-JUMP_FORCE);
        }
        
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
                
                this.sprite.anims.play('run', true);
            }
            else {
                
                this.sprite.anims.play('turn', true); 
            }
        }
        
        if (this.cursors.up.isDown && this.sprite.body.touching.down) {
            this.sprite.setVelocityY(-JUMP_FORCE);
        }
    }
}