export default class Ball{
    constructor(ctx, racket, blocks){        
        this.ctx = ctx
        this.racket = racket
        this.blocks = blocks
        this.color = "black"
        this.vel = 5
        this.isMoving = false
        this.dirx = 0
        this.diry = 0
        this.width = 20
        this.height = 20
        this.x = this.ctx.canvas.width / 2 - this.width / 2
        this.y = this.ctx.canvas.height - this.height - 80
    }

    start(){
        this.isMoving = true
        //Sort a number between 0 and 10
        //// Decide whether to go left or right
        // this.dirx = (Math.random()*10 > 5 ? -1 : 1)
        this.diry = 1
    }

    move(){
        if(this.isMoving){
            // Ball move
            this.x += this.dirx * this.vel
            this.y += this.diry * this.vel

            //Collision with canvas
            if(this.x >= this.ctx.canvas.width - this.width){
                this.dirx = -1
            }
            if(this.x <= 0){
                this.dirx = 1
            }
            if(this.y >= this.ctx.canvas.height){
                //END GAME
                this.diry = -1
                // console.log("END GAME")
                // this.isMoving = false
            }
            if(this.y <= 0){
                this.diry = 1
            }

            //Collision with racket
            if (
                (this.y + this.height) === (this.racket.y) &&
                (
                    (this.x >= this.racket.x) &&
                    (this.x <= this.racket.x + this.racket.width)
                )
            )
            {
                this.diry = -1
                this.dirx = ((this.x + (this.width/2)) - (this.racket.x + (this.racket.width/2)))/16
            }
            // //Collision with blocks
            // if (
            //     (this.y + this.height) >= (this.blocks.y) &&
            //     (
            //         (this.x >= this.blocks.x) &&
            //         (this.x <= this.blocks.x + this.blocks.width)
            //     )
            // )
            // {
            //     this.blocks.destroy()
            // }
        }
    }
    
    draw(){
        this.move()
        this.ctx.fillStyle = this.color
        this.ctx.fillRect(this.x, this.y, this.width, this.height)
    }
}