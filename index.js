import Racket from "./Racket.js";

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

const game = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    racket.draw()
    requestAnimationFrame(game)
}

game()