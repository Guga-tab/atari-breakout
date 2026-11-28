const canvas = document.getElementById("canvas")

const ctx = canvas.getContext("2d")
const ctx2 = canvas.getContext("2d")

const windowWidth = window.innerWidth
const windowHeight = window.innerHeight

canvas.width = windowWidth
canvas.height = windowHeight

const ballWidth = 20
const ballHeight = 20
const ballColor = "black"

const racketWidth = 150
const racketHeight = 10
const racketColor = "red"

//draw ball
ctx.fillStyle = ballColor
ctx.fillRect(windowWidth / 2 - ballWidth / 2, windowHeight - ballHeight - 80, ballWidth, ballHeight)

//draw racket
ctx2.fillStyle = racketColor
ctx2.fillRect(windowWidth / 2 - racketWidth / 2, windowHeight - racketHeight - 30, racketWidth, racketHeight)