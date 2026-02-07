let play_board = document.querySelector('.play-board')
let btnLeft = document.querySelector(".btn-left")
let btnUp = document.querySelector(".btn-up")
let btnDown = document.querySelector(".btn-down")
let btnRight = document.querySelector(".btn-right")
let restartBtn = document.querySelector(".restart-btn")
let newGameBtn = document.querySelector(".newgame-btn")
let score = document.querySelector('.score')
let highScore = document.querySelector('.high-score')

let gameOverBox = document.querySelector(".game-over")
let finalScore = document.querySelector(".final-score")
let finalHighScore = document.querySelector(".final-high-score")
let playAgainBtn = document.querySelector(".play-again-btn")

let scoreCount = 0
let highScoreCount = localStorage.getItem("highScore") || 0
highScore.textContent = `High Score: ${highScoreCount}`

let snake, direction, nextDirection, foodX, foodY, game

function drawGame() {
    play_board.innerHTML = ""

    const food = document.createElement("div")
    food.classList.add("food")
    food.style.gridRow = foodX
    food.style.gridColumn = foodY
    play_board.appendChild(food)

    snake.forEach((part, i) => {
        const div = document.createElement("div")
        div.classList.add("snake")
        if (i === 0) div.classList.add("head")
        div.style.gridRow = part.x
        div.style.gridColumn = part.y
        play_board.appendChild(div)
    })
}

function moveSnake() {
    direction = nextDirection

    const head = { ...snake[0] }

    if (direction === 'up') head.x--
    if (direction === 'down') head.x++
    if (direction === 'left') head.y--
    if (direction === 'right') head.y++

    snake.unshift(head)
}

function placeFood() {
    foodX = Math.floor(Math.random() * 30) + 1
    foodY = Math.floor(Math.random() * 30) + 1
}

function checkFoodCollision() {
    if (snake[0].x === foodX && snake[0].y === foodY) {
        scoreCount++
        score.textContent = `Score: ${scoreCount}`
        if (scoreCount > highScoreCount) {
            highScoreCount = scoreCount
            localStorage.setItem("highScore", highScoreCount)
            highScore.textContent = `High Score: ${highScoreCount}`
        }
        placeFood()
    } else {
        snake.pop()
    }
}

function checkSelfCollision() {
    const head = snake[0]
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) gameOver()
    }
}

function checkWallCollision() {
    const head = snake[0]
    if (head.x < 1 || head.x > 30 || head.y < 1 || head.y > 30) gameOver()
}

function gameOver() {
    clearInterval(game)
    finalScore.textContent = `Score: ${scoreCount}`
    finalHighScore.textContent = `High Score: ${highScoreCount}`
    gameOverBox.classList.remove("hidden")
}

function setDirection(newDir) {
    if (newDir === direction) return
    if (direction === "up" && newDir === "down") return
    if (direction === "down" && newDir === "up") return
    if (direction === "left" && newDir === "right") return
    if (direction === "right" && newDir === "left") return
    nextDirection = newDir
}

function startGame() {
    clearInterval(game)
    gameOverBox.classList.add("hidden")
    scoreCount = 0
    score.textContent = `Score: ${scoreCount}`
    snake = [{ x: 10, y: 10 }]
    direction = "right"
    nextDirection = "right"
    placeFood()

    game = setInterval(() => {
        moveSnake()
        checkWallCollision()
        checkFoodCollision()
        checkSelfCollision()
        drawGame()
    }, 200)
}

document.addEventListener("keydown", e => {
    if (e.key === "ArrowUp") setDirection("up")
    if (e.key === "ArrowDown") setDirection("down")
    if (e.key === "ArrowLeft") setDirection("left")
    if (e.key === "ArrowRight") setDirection("right")
})

btnLeft.addEventListener('click', () => setDirection("left"))
btnUp.addEventListener('click', () => setDirection("up"))
btnDown.addEventListener('click', () => setDirection("down"))
btnRight.addEventListener('click', () => setDirection("right"))

restartBtn.addEventListener("click", startGame)
newGameBtn.addEventListener("click", startGame)
playAgainBtn.addEventListener("click", startGame)

startGame()
