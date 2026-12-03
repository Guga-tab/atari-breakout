const ballWidth = 20
const ballHeight = 20

// Define x and y axis 
let ballX = windowWidth / 2 - ballWidth / 2 
let ballY = windowHeight / 2 - ballHeight / 2 + 240 

let directX = 1
let directY = 0
let ballVel = 3

const ballColor = "black"

//draw ball
ctx.fillStyle = ballColor
ctx.fillRect(ballX, ballY, ballWidth, ballHeight)

function moveBall(){
    ctx.clearRect(ballX - ballWidth / 2, ballY, ballWidth, ballHeight)
    ballX += directX * ballVel
    
    ctx.fillStyle = ballColor
    ctx.fillRect(ballX - ballWidth / 2, ballY, ballWidth, ballHeight)
    
    // ballY += distanceY

    if((ballX + ballWidth - ballWidth / 2 >= windowWidth) || (ballX <= 0))
        directX *= - 1
    // if((ballY <= windowHeight) || (ballY + ballHeight >= racketY))
    //     distanceY *= - 1
    requestAnimationFrame(moveBall)
}

document.addEventListener("keydown", moveBall)