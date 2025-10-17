let platforms = [];

function initPlatforms() {
  platforms = [
    { x: 100, y: 300, width: 150, height: 10, color: "#8B4513" },
    { x: 350, y: 250, width: 200, height: 10, color: "#8B4513" },
    { x: 600, y: 200, width: 120, height: 10, color: "#8B4513" }
  ];
}

function drawPlatforms() {
  platforms.forEach((p) => {
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.width, p.height);
  });
}

function checkPlatformCollision() {
  platforms.forEach((p) => {
    if (
      player.x < p.x + p.width &&
      player.x + player.width > p.x &&
      player.y + player.height <= p.y &&
      player.y + player.height + player.dy >= p.y
    ) {
      player.y = p.y - player.height;
      player.dy = 0;
      player.onGround = true;
    }
  });
}
