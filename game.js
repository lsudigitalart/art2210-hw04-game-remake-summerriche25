const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Player setup
let player = {
    x: canvas.width / 2,
    y: canvas.height - 60,
    width: 40,
    height: 40,
    speed: 8
};

let keys = {};

// Falling obstacles
let obstacles = [];
function spawnObstacle() {
    obstacles.push({
        x: Math.random() * canvas.width,
        y: -40,
        size: 30,
        speed: 4 + Math.random() * 3
    });
}
setInterval(spawnObstacle, 800);

document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

function update() {
    // Movement
    if (keys["ArrowLeft"])  player.x -= player.speed;
    if (keys["ArrowRight"]) player.x += player.speed;
    if (keys["ArrowUp"])    player.y -= player.speed;
    if (keys["ArrowDown"])  player.y += player.speed;

    // Boundaries
    player.x = Math.max(0, Math.min(canvas.width - player.width, player.x));
    player.y = Math.max(0, Math.min(canvas.height - player.height, player.y));

    // Move obstacles
    obstacles.forEach(o => o.y += o.speed);

    // Collision detection
    obstacles.forEach(o => {
        if (player.x < o.x + o.size &&
            player.x + player.width > o.x &&
            player.y < o.y + o.size &&
            player.y + player.height > o.y) {
            alert("Game Over!");
            window.location.reload();
        }
    });

    // Remove off-screen obstacles
    obstacles = obstacles.filter(o => o.y < canvas.height + o.size);
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Player
    ctx.fillStyle = "dodgerblue";
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Obstacles
    ctx.fillStyle = "crimson";
    obstacles.forEach(o => {
        ctx.fillRect(o.x, o.y, o.size, o.size);
    });
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();
