// Configuration du jeu
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Variables du jeu
let gameRunning = false;
let gameOver = false;
let score = 0;
let highScore = localStorage.getItem("catHighScore") || 0;
let frameCount = 0;
let gameSpeed = 3;
let obstacleSpawnRate = 125; // Augmenté de 90 à 130 (obstacles moins fréquents)

// Chat (remplace le dinosaure)
const cat = {
  x: 50,
  y: 300,
  width: 45,
  height: 40,
  velocityY: 0,
  gravity: 0.7, // Réduit de 0.8 à 0.7
  jumpPower: -14, // Réduit de -15 à -14
  isJumping: false,
  groundY: 300,
};

// Obstacles
let obstacles = [];

// Sol
const ground = {
  x: 0,
  y: 360,
  width: canvas.width,
  height: 40,
};

// Nuages (décor)
let clouds = [];

// Initialisation
function init() {
  document.getElementById("highScore").textContent = highScore;
  createClouds();
  gameLoop();
}

// Créer des nuages pour le décor
function createClouds() {
  clouds = [];
  for (let i = 0; i < 5; i++) {
    clouds.push({
      x: Math.random() * canvas.width,
      y: Math.random() * 100 + 20,
      width: 60 + Math.random() * 40,
      speed: 0.3 + Math.random() * 0.3, // Réduit la vitesse des nuages
    });
  }
}

// Dessiner le chat (remplace drawDino)
function drawCat() {
  const legOffset = Math.floor(frameCount / 10) % 2 === 0 ? 0 : 3;

  // Queue (derrière)
  ctx.fillStyle = "#FF8C42";
  ctx.beginPath();
  ctx.moveTo(cat.x - 5, cat.y + 15);
  ctx.quadraticCurveTo(cat.x - 15, cat.y - 10, cat.x - 8, cat.y - 5);
  ctx.quadraticCurveTo(cat.x - 10, cat.y + 5, cat.x - 5, cat.y + 15);
  ctx.fill();

  // Corps principal
  ctx.fillStyle = "#FF8C42";
  ctx.fillRect(cat.x, cat.y + 10, cat.width - 10, cat.height - 15);

  // Pattes arrières
  ctx.fillStyle = "#FF8C42";
  ctx.fillRect(cat.x + 5, cat.y + cat.height - 5, 6, 12 + legOffset);
  ctx.fillRect(cat.x + 15, cat.y + cat.height - 5, 6, 12 - legOffset);

  // Pattes avant
  ctx.fillRect(cat.x + 20, cat.y + cat.height - 5, 6, 12 - legOffset);
  ctx.fillRect(cat.x + 28, cat.y + cat.height - 5, 6, 12 + legOffset);

  // Coussinets des pattes (roses)
  ctx.fillStyle = "#FFB6C1";
  ctx.fillRect(cat.x + 5, cat.y + cat.height + 7 + legOffset, 6, 3);
  ctx.fillRect(cat.x + 15, cat.y + cat.height + 7 - legOffset, 6, 3);
  ctx.fillRect(cat.x + 20, cat.y + cat.height + 7 - legOffset, 6, 3);
  ctx.fillRect(cat.x + 28, cat.y + cat.height + 7 + legOffset, 6, 3);

  // Tête
  ctx.fillStyle = "#FF8C42";
  ctx.beginPath();
  ctx.arc(cat.x + 30, cat.y + 8, 12, 0, Math.PI * 2);
  ctx.fill();

  // Oreilles
  ctx.fillStyle = "#FF8C42";
  ctx.beginPath();
  ctx.moveTo(cat.x + 22, cat.y);
  ctx.lineTo(cat.x + 20, cat.y - 8);
  ctx.lineTo(cat.x + 26, cat.y + 2);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cat.x + 38, cat.y);
  ctx.lineTo(cat.x + 40, cat.y - 8);
  ctx.lineTo(cat.x + 34, cat.y + 2);
  ctx.closePath();
  ctx.fill();

  // Intérieur des oreilles (rose)
  ctx.fillStyle = "#FFB6C1";
  ctx.beginPath();
  ctx.moveTo(cat.x + 23, cat.y - 1);
  ctx.lineTo(cat.x + 22, cat.y - 5);
  ctx.lineTo(cat.x + 25, cat.y + 1);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cat.x + 37, cat.y - 1);
  ctx.lineTo(cat.x + 38, cat.y - 5);
  ctx.lineTo(cat.x + 35, cat.y + 1);
  ctx.closePath();
  ctx.fill();

  // Museau blanc
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(cat.x + 30, cat.y + 10, 6, 0, Math.PI * 2);
  ctx.fill();

  // Yeux
  ctx.fillStyle = "#2C3E50";
  ctx.beginPath();
  ctx.arc(cat.x + 27, cat.y + 6, 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cat.x + 33, cat.y + 6, 2, 0, Math.PI * 2);
  ctx.fill();

  // Reflets dans les yeux
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(cat.x + 27.5, cat.y + 5.5, 0.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cat.x + 33.5, cat.y + 5.5, 0.8, 0, Math.PI * 2);
  ctx.fill();

  // Nez (rose)
  ctx.fillStyle = "#FFB6C1";
  ctx.beginPath();
  ctx.moveTo(cat.x + 30, cat.y + 9);
  ctx.lineTo(cat.x + 29, cat.y + 11);
  ctx.lineTo(cat.x + 31, cat.y + 11);
  ctx.closePath();
  ctx.fill();

  // Moustaches
  ctx.strokeStyle = "#2C3E50";
  ctx.lineWidth = 1;

  // Moustaches gauches
  ctx.beginPath();
  ctx.moveTo(cat.x + 25, cat.y + 10);
  ctx.lineTo(cat.x + 15, cat.y + 9);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cat.x + 25, cat.y + 11);
  ctx.lineTo(cat.x + 15, cat.y + 12);
  ctx.stroke();

  // Moustaches droites
  ctx.beginPath();
  ctx.moveTo(cat.x + 35, cat.y + 10);
  ctx.lineTo(cat.x + 45, cat.y + 9);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cat.x + 35, cat.y + 11);
  ctx.lineTo(cat.x + 45, cat.y + 12);
  ctx.stroke();

  // Rayures sur le corps
  ctx.strokeStyle = "#E67E22";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cat.x + 2, cat.y + 15);
  ctx.lineTo(cat.x + 8, cat.y + 15);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cat.x + 2, cat.y + 22);
  ctx.lineTo(cat.x + 8, cat.y + 22);
  ctx.stroke();
}

// Dessiner le sol
function drawGround() {
  ctx.fillStyle = "#535353";
  ctx.fillRect(ground.x, ground.y, ground.width, 2);

  // Motif du sol
  ctx.strokeStyle = "#535353";
  ctx.lineWidth = 1;
  for (let i = 0; i < canvas.width; i += 20) {
    const offset = (frameCount * gameSpeed) % 20;
    ctx.beginPath();
    ctx.moveTo(i - offset, ground.y + 5);
    ctx.lineTo(i - offset + 10, ground.y + 5);
    ctx.stroke();
  }
}

// Dessiner les nuages
function drawClouds() {
  ctx.fillStyle = "#c4c4c4";
  clouds.forEach((cloud) => {
    // Nuage simple avec des cercles
    ctx.beginPath();
    ctx.arc(cloud.x, cloud.y, 15, 0, Math.PI * 2);
    ctx.arc(cloud.x + 20, cloud.y, 20, 0, Math.PI * 2);
    ctx.arc(cloud.x + 40, cloud.y, 15, 0, Math.PI * 2);
    ctx.fill();
  });
}

// Mettre à jour les nuages
function updateClouds() {
  clouds.forEach((cloud) => {
    cloud.x -= cloud.speed;
    if (cloud.x + cloud.width < 0) {
      cloud.x = canvas.width + 50;
      cloud.y = Math.random() * 100 + 20;
    }
  });
}

// Créer un obstacle
function createObstacle() {
  const types = ["cactus", "rock", "bird"];
  const type = types[Math.floor(Math.random() * types.length)];

  let obstacle = {
    x: canvas.width,
    type: type,
  };

  if (type === "cactus") {
    obstacle.width = 20 + Math.random() * 20;
    obstacle.height = 40 + Math.random() * 20;
    obstacle.y = ground.y - obstacle.height;
  } else if (type === "rock") {
    obstacle.width = 30;
    obstacle.height = 30;
    obstacle.y = ground.y - obstacle.height;
  } else if (type === "bird") {
    obstacle.width = 40;
    obstacle.height = 30;
    obstacle.y = ground.y - 80 - Math.random() * 50;
    obstacle.wingOffset = 0;
  }

  obstacles.push(obstacle);
}

// Dessiner les obstacles
function drawObstacles() {
  ctx.fillStyle = "#535353";

  obstacles.forEach((obstacle) => {
    if (obstacle.type === "cactus") {
      // Cactus
      ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
      // Bras du cactus
      ctx.fillRect(obstacle.x - 8, obstacle.y + 10, 8, 15);
      ctx.fillRect(obstacle.x + obstacle.width, obstacle.y + 15, 8, 12);
    } else if (obstacle.type === "rock") {
      // Rocher
      ctx.beginPath();
      ctx.moveTo(obstacle.x + obstacle.width / 2, obstacle.y);
      ctx.lineTo(obstacle.x + obstacle.width, obstacle.y + obstacle.height);
      ctx.lineTo(obstacle.x, obstacle.y + obstacle.height);
      ctx.closePath();
      ctx.fill();
    } else if (obstacle.type === "bird") {
      // Oiseau
      ctx.fillRect(obstacle.x + 10, obstacle.y + 10, 20, 15);
      // Ailes
      obstacle.wingOffset = Math.sin(frameCount * 0.3) * 5;
      ctx.fillRect(obstacle.x, obstacle.y + 12 + obstacle.wingOffset, 15, 5);
      ctx.fillRect(
        obstacle.x + 25,
        obstacle.y + 12 - obstacle.wingOffset,
        15,
        5
      );
      // Bec
      ctx.fillRect(obstacle.x + 30, obstacle.y + 15, 8, 4);
    }
  });
}

// Mettre à jour les obstacles
function updateObstacles() {
  // Déplacer les obstacles
  obstacles.forEach((obstacle) => {
    obstacle.x -= gameSpeed;
  });

  // Supprimer les obstacles hors écran
  obstacles = obstacles.filter((obstacle) => obstacle.x + obstacle.width > 0);

  // Créer de nouveaux obstacles
  if (frameCount % obstacleSpawnRate === 0) {
    createObstacle();
  }
}

// Faire sauter le chat
function jump() {
  if (!cat.isJumping && gameRunning) {
    cat.velocityY = cat.jumpPower;
    cat.isJumping = true;
  }
}

// Mettre à jour le chat
function updateCat() {
  // Appliquer la gravité
  cat.velocityY += cat.gravity;
  cat.y += cat.velocityY;

  // Vérifier si le chat touche le sol
  if (cat.y >= cat.groundY) {
    cat.y = cat.groundY;
    cat.velocityY = 0;
    cat.isJumping = false;
  }
}

// Vérifier les collisions
function checkCollision() {
  for (let obstacle of obstacles) {
    // Hitbox plus précise
    const catLeft = cat.x + 5;
    const catRight = cat.x + cat.width - 5;
    const catTop = cat.y + 5;
    const catBottom = cat.y + cat.height;

    const obstacleLeft = obstacle.x + 5;
    const obstacleRight = obstacle.x + obstacle.width - 5;
    const obstacleTop = obstacle.y;
    const obstacleBottom = obstacle.y + obstacle.height;

    if (
      catRight > obstacleLeft &&
      catLeft < obstacleRight &&
      catBottom > obstacleTop &&
      catTop < obstacleBottom
    ) {
      return true;
    }
  }
  return false;
}

// Mettre à jour le score
function updateScore() {
  if (gameRunning && !gameOver) {
    score++;
    document.getElementById("score").textContent = Math.floor(score / 10);

    // Augmenter la difficulté progressivement (plus lent)
    if (score % 800 === 0) {
      // Changé de 500 à 800
      gameSpeed += 0.3; // Changé de 0.5 à 0.3
      if (obstacleSpawnRate > 60) {
        // Changé de 50 à 60
        obstacleSpawnRate -= 3; // Changé de 5 à 3
      }
    }
  }
}

// Afficher le game over
function showGameOver() {
  gameOver = true;
  gameRunning = false;

  const finalScore = Math.floor(score / 10);
  document.getElementById("finalScore").textContent = finalScore;
  document.getElementById("gameOver").classList.remove("hidden");

  // Mettre à jour le meilleur score
  if (finalScore > highScore) {
    highScore = finalScore;
    localStorage.setItem("catHighScore", highScore);
    document.getElementById("highScore").textContent = highScore;
  }
}

// Recommencer le jeu
function restart() {
  gameOver = false;
  gameRunning = true;
  score = 0;
  gameSpeed = 4; // Changé de 6 à 4
  obstacleSpawnRate = 120; // Changé de 90 à 120
  frameCount = 0;
  obstacles = [];

  cat.y = cat.groundY;
  cat.velocityY = 0;
  cat.isJumping = false;

  document.getElementById("score").textContent = "0";
  document.getElementById("gameOver").classList.add("hidden");
}

// Dessiner l'écran de démarrage
function drawStartScreen() {
  ctx.fillStyle = "#535353";
  ctx.font = "30px Arial";
  ctx.textAlign = "center";
  ctx.fillText(
    "Appuyez sur ESPACE pour commencer",
    canvas.width / 2,
    canvas.height / 2
  );
}

// Boucle principale du jeu
function gameLoop() {
  // Effacer le canvas
  ctx.fillStyle = "#f7f7f7";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Dessiner les nuages
  drawClouds();
  updateClouds();

  // Dessiner le sol
  drawGround();

  if (!gameRunning && !gameOver) {
    // Écran de démarrage
    drawCat();
    drawStartScreen();
  } else if (gameRunning) {
    // Jeu en cours
    updateCat();
    updateObstacles();
    updateScore();

    drawCat();
    drawObstacles();

    // Vérifier les collisions
    if (checkCollision()) {
      showGameOver();
    }

    frameCount++;
  } else if (gameOver) {
    // Game over - continuer à afficher le jeu figé
    drawCat();
    drawObstacles();
  }

  requestAnimationFrame(gameLoop);
}

// Gestion des événements clavier
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "ArrowUp") {
    e.preventDefault();
    if (!gameRunning && !gameOver) {
      gameRunning = true;
    } else {
      jump();
    }
  }

  if (e.code === "KeyR" && gameOver) {
    restart();
  }
});

// Bouton de redémarrage
document.getElementById("restartBtn").addEventListener("click", restart);

// Démarrer le jeu
init();
