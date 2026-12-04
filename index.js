import Racket from "./Racket.js";
import Ball from "./Ball.js";

const canvas = document.getElementById("canvas")
const ctx = canvas.getContext("2d")

const windowWidth = window.innerWidth
const windowHeight = window.innerHeight

canvas.width = windowWidth
canvas.height = windowHeight

const keyboard = {
    left: false,
    right: false
}

const racket = new Racket(ctx, keyboard)
const ball = new Ball(ctx, racket)

window.addEventListener("keydown", (event) =>{
    if(event.key == "ArrowLeft" || event.key == "a"){
        keyboard.left = true
    }
    if(event.key == "ArrowRight" || event.key == "d"){
        keyboard.right = true
    }
})

window.addEventListener("keyup", (event) =>{
    if(event.key == "ArrowLeft" || event.key == "a"){
        keyboard.left = false
    }
    if(event.key == "ArrowRight" || event.key == "d"){
        keyboard.right = false
    }
})

// START THE GAME
window.addEventListener("keyup", (event) =>{
    if(event.key == "Enter" || event.key == " "){
        ball.start()
    }
})

const game = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    racket.draw()
    ball.draw()
    requestAnimationFrame(game)
}

game()