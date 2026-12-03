export default class Racket{
    constructor(ctx, keyboard){        
        this.ctx = ctx
        this.color = "red"
        this.keyboard = keyboard
        this.vel = 10
        this.width = 150
        this.height = 10
        this.x = this.ctx.canvas.width / 2 - this.width / 2
        this.y = this.ctx.canvas.height - this.height - 30
    }

    move(){
        if(this.keyboard.left){
            if(this.x > 0)
                this.x -= this.vel
        }
        if(this.keyboard.right){
            if(this.x < this.ctx.canvas.width - this.width)
                this.x += this.vel
        }
    }

    draw(){
        this.move()
        this.ctx.fillStyle = this.color
        this.ctx.fillRect(this.x, this.y, this.width, this.height)
    }
}