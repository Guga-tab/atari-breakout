const canvas = document.getElementById("canvas")
const ctx = canvas.getContext("2d")

const windowWidth = window.innerWidth
const windowHeight = window.innerHeight

canvas.width = windowWidth
canvas.height = windowHeight

const ballWidth = 20
const ballHeight = 20
let ballX = windowWidth / 2 - ballWidth / 2
let ballY = windowHeight - ballHeight - 80
const ballColor = "black"
let distanceX = 3

const racketWidth = 150
const racketHeight = 10
let racketX = windowWidth / 2 - racketWidth / 2
let racketY = windowHeight - racketHeight - 30
const racketColor = "red"

//draw ball
ctx.fillStyle = ballColor
ctx.fillRect(ballX, ballY, ballWidth, ballHeight)

//draw racket
ctx.fillStyle = racketColor
ctx.fillRect(racketX, racketY, racketWidth, racketHeight)

function moveBall(){
    ctx.clearRect(ballX, ballY, ballWidth, ballHeight)
    
    ctx.fillStyle = ballColor
    ctx.fillRect(ballX, ballY, ballWidth, ballHeight)

    ballX += distanceX
    if((ballX + ballWidth >= windowWidth) || (ballX <= 0))
        distanceX *= - 1
    requestAnimationFrame(moveBall)

}

document.addEventListener("keydown", moveBall)

// document.addEventListener("keydown", (event) => {
//   switch (event.code) {
//     case "KeyA":
//     case "ArrowLeft":
//       moveLeft();
//       break;

//     case "KeyD":
//     case "ArrowRight":
//       moveRight();
//       break;
//   }
// });