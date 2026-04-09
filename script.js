const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const startBtn = document.getElementById("startBtn");
const pauseplayBtn = document.getElementById("pauseplayBtn");
const scoreDiv = document.getElementById("score");

const box = 20;
let snake = [];
let food = {};
let direction = "RIGHT";
let game = null;
let score = 0;
let isRunning = false;
let speed = 450;

function initGame() {
  snake = [{ x: 200, y: 200 }];
  direction = "RIGHT";
  score = 0;
  scoreDiv.innerText = "Score: 0";

  food = {
    x: Math.floor(Math.random() * (400 / box)) * box,
    y: Math.floor(Math.random() * (400 / box)) * box
  };
}

document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});

function draw() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, 400, 400);

  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "lime" : "green";
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  }

  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, box, box);

  let headX = snake[0].x;
  let headY = snake[0].y;

  if (direction === "UP") headY -= box;
  if (direction === "DOWN") headY += box;
  if (direction === "LEFT") headX -= box;
  if (direction === "RIGHT") headX += box;


  if (headX === food.x && headY === food.y) {
    score++;
    scoreDiv.innerText = "Score: " + score;

    food = {
      x: Math.floor(Math.random() * (400 / box)) * box,
      y: Math.floor(Math.random() * (400 / box)) * box
    };
  } else {
    snake.pop();
  }

  let newHead = { x: headX, y: headY };

  if (
    headX < 0 || headY < 0 ||
    headX >= 400 || headY >= 400 ||
    snake.some(s => s.x === newHead.x && s.y === newHead.y)
  ) {
    clearInterval(game);
    isRunning = false;
    alert("Game Over 😢");
    return;
  }

  snake.unshift(newHead);
}

startBtn.addEventListener("click", function () {
  clearInterval(game);
  initGame();
  game = setInterval(draw, speed);
  isRunning = true;

  pauseplayBtn.innerText = "Pause"; 
});

pauseplayBtn.addEventListener("click", function () {
  if (!game) return;

  if (isRunning) {
    clearInterval(game);
    isRunning = false;
    pauseplayBtn.innerText = "Play"; 
  } else {
    game = setInterval(draw, speed);
    isRunning = true;
    pauseplayBtn.innerText = "Pause";
  }
});