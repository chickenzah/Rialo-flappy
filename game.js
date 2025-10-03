const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const W = canvas.width;
const H = canvas.height;

let frames = 0;
let score = 0;
let gameRunning = false;

const gravity = 0.5;
const gap = 200;
const pipeSpeed = 1.5;

// Main character (logo image)
const playerImg = new Image();
playerImg.src = "player.png.png";

const bird = {
  x: 80,
  y: H / 2,
  width: 40,
  height: 40,
  velocity: 0,
  jump() {
    if (gameRunning) this.velocity = -8;
  },
  update() {
    if (!gameRunning) return;
    this.velocity += gravity;
    this.y += this.velocity;
    if (this.y + this.height > H) endGame();
    if (this.y < 0) {
      this.y = 0;
      this.velocity = 0;
    }
  },
  draw() {
    ctx.drawImage(playerImg, this.x, this.y, this.width, this.height);
  }
};

// Pipes
const pipes = [];
function createPipe() {
  const topHeight = Math.random() * (H - gap - 100) + 20;
  const bottomY = topHeight + gap;
  pipes.push({
    x: W,
    top: { y: 0, height: topHeight },
    bottom: { y: bottomY, height: H - bottomY },
    passed: false
  });
}

function updatePipes() {
  for (let i = pipes.length - 1; i >= 0; i--) {
    const p = pipes[i];
    p.x -= pipeSpeed;

    // 👉 No death on collision, only scoring
    if (!p.passed && p.x + 50 < bird.x) {
      score++;
      p.passed = true;
      document.getElementById("score").innerText = score;
    }

    if (p.x + 50 < 0) pipes.splice(i, 1);
  }
}

// Background
function drawBackground() {
  ctx.fillStyle = "#70c5ce";
  ctx.fillRect(0, 0, W, H);

  // clouds
  ctx.fillStyle = "white";
  ctx.beginPath();
  ctx.arc(80, 100, 25, 0, Math.PI * 2);
  ctx.arc(110, 100, 35, 0, Math.PI * 2);
  ctx.arc(150, 100, 25, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(280, 200, 20, 0, Math.PI * 2);
  ctx.arc(310, 200, 30, 0, Math.PI * 2);
  ctx.arc(350, 200, 20, 0, Math.PI * 2);
  ctx.fill();
}

// Reset game
function resetGame() {
  bird.y = H / 2;
  bird.velocity = 0;
  pipes.length = 0;
  score = 0;
  frames = 0;
  document.getElementById("score").innerText = "0";
}

// End game
function endGame() {
  gameRunning = false;
  document.getElementById("score").style.display = "none";
  document.getElementById("menu").style.display = "block";
  document.getElementById("gameCanvas").style.display = "none";
}

// Game loop
function loop() {
  if (!gameRunning) return;

  frames++;
  drawBackground();

  if (frames % 120 === 0) createPipe();

  bird.update();
  bird.draw();
  updatePipes();

  ctx.fillStyle = "green";
  for (let p of pipes) {
    ctx.fillRect(p.x, p.top.y, 50, p.top.height);
    ctx.fillRect(p.x, p.bottom.y, 50, p.bottom.height);
  }

  requestAnimationFrame(loop);
}

// Controls
window.addEventListener("keydown", e => {
  if (e.code === "Space") bird.jump();
});
window.addEventListener("mousedown", () => {
  bird.jump();
});

// Start game
document.getElementById("startBtn").addEventListener("click", () => {
  resetGame();
  document.getElementById("menu").style.display = "none";
  document.getElementById("score").style.display = "block";
  document.getElementById("gameCanvas").style.display = "block";
  gameRunning = true;
  loop();
});
