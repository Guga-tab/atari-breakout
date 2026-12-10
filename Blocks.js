export default class Blocks{
    constructor(ctx){        
        this.ctx = ctx
        this.color = ["red", "orange", "yellow", "green", "blue"]
        // this.destroyed = false
        this.vel = 10
        this.width = 150
        this.height = 25
        this.x = 83
        this.y = 60
    }

    // destroy(){
    //     this.ctx.clearRect(this.x, this.y, this.width, this.height)
    //     this.destroyed = true
    // }

    draw(x, y, color){
        this.ctx.beginPath();
        this.ctx.moveTo(x, y);
        this.ctx.lineTo(x + this.width, y);
        this.ctx.lineTo(x + this.width, y + this.height);
        this.ctx.lineTo(x, y + this.height);
        this.ctx.closePath();

        this.ctx.fillStyle = color;
        this.ctx.fill();
        // this.ctx.fillRect(this.x + x, this.y + y, this.width, this.height)
    }
}