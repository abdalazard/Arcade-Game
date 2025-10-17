 const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const scoreDisplay = document.getElementById("scoreDisplay");
  const livesDisplay = document.getElementById("livesDisplay");
  const levelDisplay = document.getElementById("levelDisplay");
  const resetButton = document.getElementById("resetButton");

  const PLAYER_WIDTH = 20;
  const PLAYER_HEIGHT = 20;
  const PEEPER_SIZE = 10;
  const ENEMY_SIZE = 20;
  const GRAVITY = 0.5;
  const JUMP_STRENGTH = 10;
  const PLAYER_SPEED = 4;
  const TRAIL_SPACING = 15;

  let player, peeps, enemies, safeZone;
  let score, lives, level;
  let keys = {};
  let gameRunning = true;

  function initLevel(currentLevel) {
    player = {
      x: 50,
      y: canvas.height - PLAYER_HEIGHT - 10, // Start on ground
      width: PLAYER_WIDTH,
      height: PLAYER_HEIGHT,
      color: "#007bff", // Blue
      dx: 0,
      dy: 0,
      onGround: false,
      trail: [],
    };

    peeps = [];
    const peepColors = ["#ffd700", "#ffeb3b", "#fff176"]; // Yellows
    const numPeeps = 3 + currentLevel;
    for (let i = 0; i < numPeeps; i++) {
      peeps.push({
        x: 150 + i * 50 + Math.random() * 20,
        y: canvas.height - PEEPER_SIZE - 10 - Math.random() * 100,
        width: PEEPER_SIZE,
        height: PEEPER_SIZE,
        color: peepColors[i % peepColors.length],
        isFollowing: false,
        isRescued: false,
        targetX: 0,
        targetY: 0,
        trailIndex: -1,
      });
    }

    enemies = [];
    const numEnemies = 1 + Math.floor(currentLevel / 2);
    for (let i = 0; i < numEnemies; i++) {
      enemies.push({
        x: 200 + i * 150 + Math.random() * 50,
        y: canvas.height - ENEMY_SIZE - 10 - Math.random() * 50,
        width: ENEMY_SIZE,
        height: ENEMY_SIZE,
        color: "#dc3545", // Red
        speed: 1 + Math.random() * currentLevel * 0.5,
        direction: Math.random() < 0.5 ? 1 : -1,
      });
    }

    safeZone = {
      x: canvas.width - 60,
      y: canvas.height - 80,
      width: 50,
      height: 70,
      color: "#28a745", // Green
    };
    
  }

  function resetGame() {
    score = 0;
    lives = 3;
    level = 1;
    gameRunning = true;
    resetButton.style.display = "none";
    updateUI();
    initLevel(level);
    gameLoop();
  }

  function updateUI() {
    scoreDisplay.textContent = score;
    livesDisplay.textContent = lives;
    levelDisplay.textContent = level;
  }

  function drawRect(obj) {
    ctx.fillStyle = obj.color;
    ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
  }

  function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  function updatePlayer() {
    // Horizontal movement
    if (keys["ArrowLeft"] && player.x > 0) {
      player.x -= PLAYER_SPEED;
    }
    if (keys["ArrowRight"] && player.x < canvas.width - player.width) {
      player.x += PLAYER_SPEED;
    }

    // Vertical movement (gravity and jump)
    player.y += player.dy;
    player.dy += GRAVITY;

    // Ground collision
    if (player.y + player.height >= canvas.height - 5) {
      // Platform at y = canvas.height - 5
      player.y = canvas.height - player.height - 5;
      player.dy = 0;
      player.onGround = true;
    } else {
      player.onGround = false;
    }

    // Store trail positions for peeps
    player.trail.unshift({
      x: player.x + player.width / 2,
      y: player.y + player.height / 2,
    });
    if (player.trail.length > 100) {
      // Limit trail length for performance
      player.trail.pop();
    }
  }

  function updatePeeps() {
    peeps.forEach((peep, index) => {
      if (peep.isRescued) return;

      if (peep.isFollowing) {
        if (player.trail.length > peep.trailIndex * TRAIL_SPACING) {
          const targetPos = player.trail[peep.trailIndex * TRAIL_SPACING];
          peep.targetX = targetPos.x - peep.width / 2;
          peep.targetY = targetPos.y - peep.height / 2;
        }
        // Smooth follow
        peep.x += (peep.targetX - peep.x) * 0.2;
        peep.y += (peep.targetY - peep.y) * 0.2;
      } else {
        // Simple gravity for peeps if not following and not on "ground"
        if (peep.y + peep.height < canvas.height - 5) {
          peep.y += 2; // Slower fall than player
        } else {
          peep.y = canvas.height - peep.height - 5;
        }
      }

      // Check collision with player to start following
      if (!peep.isFollowing && checkCollision(player, peep)) {
        peep.isFollowing = true;
        let currentFollowingCount = peeps.filter(
          (p) => p.isFollowing && !p.isRescued
        ).length;
        peep.trailIndex = currentFollowingCount; // Assign position in trail
      }

      // Check collision with safe zone
      if (peep.isFollowing && checkCollision(peep, safeZone)) {
        peep.isRescued = true;
        peep.isFollowing = false;
        score += 10;
        updateUI();
      }
    });
  }

  function updateEnemies() {
    enemies.forEach((enemy) => {
      enemy.x += enemy.speed * enemy.direction;

      // Wall collision
      if (enemy.x <= 0 || enemy.x + enemy.width >= canvas.width) {
        enemy.direction *= -1;
      }

      // Collision with player
      if (checkCollision(player, enemy)) {
        loseLife();
      }

      // Collision with following peeps
      peeps.forEach((peep) => {
        if (
          peep.isFollowing &&
          !peep.isRescued &&
          checkCollision(enemy, peep)
        ) {
          peep.isFollowing = false;
          peep.trailIndex = -1;
          // Optionally reset peep position or mark as 'lost'
          peep.x = 10 + Math.random() * 50; // Reset to a starting area
          peep.y = canvas.height - PEEPER_SIZE - 10 - Math.random() * 50;
          // Re-evaluate trail indices for remaining followers
          let followingCount = 0;
          peeps
            .filter((p) => p.isFollowing && !p.isRescued)
            .sort((a, b) => a.trailIndex - b.trailIndex)
            .forEach((p) => {
              p.trailIndex = followingCount++;
            });
          score = Math.max(0, score - 5); // Penalty
          updateUI();
        }
      });
    });
  }

  function checkCollision(obj1, obj2) {
    return (
      obj1.x < obj2.x + obj2.width &&
      obj1.x + obj1.width > obj2.x &&
      obj1.y < obj2.y + obj2.height &&
      obj1.y + obj1.height > obj2.y
    );
  }

  function loseLife() {
    if (!gameRunning) return;
    lives--;
    updateUI();
    if (lives <= 0) {
      gameOver("Fim de Jogo!");
    } else {
      // Reset player position and briefly make invincible or just pause
      player.x = 50;
      player.y = canvas.height - PLAYER_HEIGHT - 10;
      player.dy = 0;
      // Scatter any following peeps
      peeps.forEach((p) => {
        if (p.isFollowing && !p.isRescued) {
          p.isFollowing = false;
          p.trailIndex = -1;
          p.x = player.x + 50 + Math.random() * 100;
          p.y = player.y - Math.random() * 50;
        }
      });
      player.trail = []; // Clear trail so peeps don't jump to old positions
    }
  }

  function checkLevelComplete() {
    if (peeps.every((p) => p.isRescued)) {
      level++;
      score += 50; // Level complete bonus
      updateUI();
      if (level > 5) {
        // Example: Max 5 levels
        gameOver("Você Venceu! Guardião Mestre!");
      } else {
        initLevel(level);
      }
    }
  }

  function gameOver(message) {
    gameRunning = false;
    ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    ctx.font = "40px Arial";
    ctx.textAlign = "center";
    ctx.fillText(message, canvas.width / 2, canvas.height / 2 - 30);
    ctx.font = "20px Arial";
    ctx.fillText(
      "Placar Final: " + score,
      canvas.width / 2,
      canvas.height / 2 + 20
    );
    resetButton.style.display = "block";
  }

  function drawPlatform() {
    ctx.fillStyle = "#8B4513"; // Brown color for platform
    ctx.fillRect(0, canvas.height - 5, canvas.width, 5);
  }

  function gameLoop() {
    if (!gameRunning) return;

    clearCanvas();
    drawPlatform();

    drawRect(safeZone);

    peeps.forEach((peep) => {
      if (!peep.isRescued) drawRect(peep);
    });

    enemies.forEach((enemy) => drawRect(enemy));
    drawRect(player);

    updatePlayer();
    updatePeeps();
    updateEnemies();

    checkLevelComplete();

    requestAnimationFrame(gameLoop);
  }

  // Event Listeners
  window.addEventListener("keydown", (e) => {
    keys[e.key] = true;
    if (e.key === " " && player.onGround) {
      // Spacebar for jump
      player.dy = -JUMP_STRENGTH;
      player.onGround = false;
    }
  });

  window.addEventListener("keyup", (e) => {
    keys[e.key] = false;
  });

  resetButton.addEventListener("click", resetGame);

  // Start Game
  resetGame();