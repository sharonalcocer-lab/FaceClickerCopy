class Movement extends Phaser.Scene{
    constructor(){
        super("movementScene");

        this.my = {sprite: {}};

        this.aKey = null;
        this.dKey = null;
        this.spaceKey = null;
        this.bullet = null;

        this.bodyX = 400;
        this.bodyY = 350;

        this.playerSpeed = 400;
        this.bulletSpeed = 500;


    }


    preload(){
        this.load.setPath("./assets/");

        this.load.image("avatarBody", "playerShip2_blue.png");
        this.load.image("avatarElement", "laserRed05.png");
        document.getElementById('description').innerHTML = '<h2>movement.js</h2>'



    }


    create(){
        let my = this.my;
        this.aKey = this.input.keyboard.addKey('A');
        this.dKey = this.input.keyboard.addKey('D');
        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

        my.sprite.avatar = this.add.sprite(this.bodyX, this.bodyY, "avatarBody");
    
    


    }


    update(time, delta){
    let my = this.my;

    let moveStep = this.playerSpeed * (delta / 1000);

    //avatar movement
    if(this.dKey.isDown){
        console.log('D is down');
        my.sprite.avatar.x += moveStep;
        
    }

     if (this.aKey.isDown){
        console.log('A is down');
        my.sprite.avatar.x -= moveStep;
    }

    //Defining the limits
    let leftLimit = my.sprite.avatar.displayOriginX;
    let rightLimit = this.sys.game.config.width - my.sprite.avatar.displayOriginX;

    //Check of avatar hit the left edge
    if (my.sprite.avatar.x < leftLimit){
        my.sprite.avatar.x = leftLimit;
        
    }

    if(my.sprite.avatar.x > rightLimit){
        my.sprite.avatar.x = rightLimit;
    }


        
    

    if(Phaser.Input.Keyboard.JustDown(this.spaceKey)){
        if (this.bullet) this.bullet.destroy();

        //creates new sprite at the avatar's current location
        this.bullet = this.add.sprite(my.sprite.avatar.x, my.sprite.avatar.y, "avatarElement");
    }

    if(this.bullet){
        this.bullet.y -= this.bulletSpeed * (delta / 1000);

        if (this.bullet.y < -50){
            this.bullet.destroy();
            this.bullet = null;
        }
    }

}


//ok i fixed this last bug!

}



