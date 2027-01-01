
// ============================================
// MAHYARZONE 5.1 - GAME ENGINE
// ============================================

const $ = id => document.getElementById(id);

const read = (key, fallback = 0) =>
  Number(localStorage.getItem("mz_" + key)) || fallback;

let score = read("score");
let xp = read("xp");
let gamesPlayed = read("games");
let trexBest = read("trexBest");
let playerName = localStorage.getItem("mz_name") || "Player";
let missionDone = localStorage.getItem("mz_mission") === "done";
let secretUnlocked = localStorage.getItem("mz_secretUnlocked") === "yes";

function saveData() {
  localStorage.setItem("mz_score", score);
  localStorage.setItem("mz_xp", xp);
  localStorage.setItem("mz_games", gamesPlayed);
  localStorage.setItem("mz_trexBest", trexBest);
}

function addXP(amount) {
  xp += amount;
  score += amount;
  saveData();
  updateDashboard();
}
// ============================================
// MAHYARZONE RANK SHOP
// ============================================

const ranks = {
  bronze: {
    name: "BRONZE",
    price: 500
  },
  silver: {
    name: "SILVER",
    price: 1500
  },
  gold: {
    name: "GOLD",
    price: 3000
  },
  diamond: {
    name: "DIAMOND",
    price: 6000
  },
  legend: {
    name: "LEGEND",
    price: 10000
  }
};

let playerRank = localStorage.getItem("mz_rank") || "none";

function buyRank(rank) {
  const selected = ranks[rank];

  if (!selected) return;

  const rankOrder = [
    "none",
    "bronze",
    "silver",
    "gold",
    "diamond",
    "legend"
  ];

  if (rankOrder.indexOf(rank) <= rankOrder.indexOf(playerRank)) {
    alert("این رنک یا رنک بالاترش رو داری!");
    return;
  }

  if (xp < selected.price) {
    alert("XP کافی نداری! 😢");
    return;
  }

  const confirmBuy = confirm(
    `خرید رنک ${selected.name} با ${selected.price} XP؟`
  );

  if (!confirmBuy) return;

  xp -= selected.price;
  playerRank = rank;

  localStorage.setItem("mz_rank", playerRank);

  saveData();
  updateDashboard();

  alert(`تبریک! رنک ${selected.name} برای تو فعال شد! 🏆`);
}
// ============================================
// MAHYARZONE RANK ABILITIES
// ============================================

function useRankCommand(command) {
  switch (command.toLowerCase()) {

    case "/profile":
      if (playerRank !== "none") {
        alert("🏆 قابلیت عنوان اختصاصی پروفایل فعال شد!");
      } else {
        alert("برای این قابلیت به BRONZE نیاز داری.");
      }
      break;

    case "/daily":
      if (["silver", "gold", "diamond", "legend"].includes(playerRank)) {
        alert("🥈 مأموریت روزانه اضافه برایت فعال شد!");
      } else {
        alert("برای این قابلیت به SILVER نیاز داری.");
      }
      break;

    case "/market":
      if (["gold", "diamond", "legend"].includes(playerRank)) {
        alert("🥇 تخفیف فروشگاه برایت فعال شد!");
      } else {
        alert("برای این قابلیت به GOLD نیاز داری.");
      }
      break;

    case "/boost":
      if (["diamond", "legend"].includes(playerRank)) {
        alert("💎 قابلیت تقویت XP فعال شد!");
      } else {
        alert("برای این قابلیت به DIAMOND نیاز داری.");
      }
      break;

    case "/legend":
      if (playerRank === "legend") {
        alert("👑 دسترسی اتاق مخفی فعال شد!");
      } else {
        alert("برای این قابلیت به LEGEND نیاز داری.");
      }
      break;

    default:
      alert("این دستور وجود ندارد!");
  }
}
function updateDashboard() {
  const level = Math.floor(xp / 100) + 1;
  const currentXP = xp % 100;

  $("score").textContent = score.toLocaleString("fa-IR");
  $("level").textContent = level.toLocaleString("fa-IR");
  $("xpText").textContent = `${currentXP} / 100 XP`;
  $("xpProgress").style.width = currentXP + "%";

  $("gamesPlayed").textContent = gamesPlayed;
  $("totalXP").textContent = xp;
  $("statsBest").textContent = trexBest;
  $("trexBest").textContent = trexBest;

  const rankNames = {
    none: "بدون رنک",
    bronze: "🥉 BRONZE",
    silver: "🥈 SILVER",
    gold: "🥇 GOLD",
    diamond: "💎 DIAMOND",
    legend: "👑 LEGEND"
  };
  
  $("playerRankDisplay").textContent = rankNames[playerRank] || "بدون رنک";}

function countGame() {
  gamesPlayed++;
  saveData();
  updateDashboard();
}

// ============================================
// CLOCK
// ============================================

function updateClock() {
  const now = new Date();

  $("clock").textContent = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });

  $("date").textContent = now.toLocaleDateString("fa-IR");
}

setInterval(updateClock, 1000);
updateClock();

// ============================================
// WELCOME
// ============================================

function enterSite() {
  $("welcome").style.opacity = "0";
  $("welcome").style.transition = "opacity .5s";

  setTimeout(() => {
    $("welcome").style.display = "none";
  }, 500);
}

// ============================================
// THEME
// ============================================

function toggleTheme() {
  document.body.classList.toggle("light-theme");

  localStorage.setItem(
    "mz_theme",
    document.body.classList.contains("light-theme") ? "light" : "dark"
  );
}

if (localStorage.getItem("mz_theme") === "light") {
  document.body.classList.add("light-theme");
}

// ============================================
// PROFILE
// ============================================

function changeName() {
  const value = $("nameInput").value.trim();

  if (!value) {
    alert("اول یک اسم وارد کن!");
    return;
  }

  playerName = value.slice(0, 20);
  localStorage.setItem("mz_name", playerName);

  $("nameInput").value = "";
  updateDashboard();
}

// ============================================
// GUESS NUMBER
// ============================================

let secretNumber = Math.floor(Math.random() * 100) + 1;

function guessNumber() {
  const value = Number($("guessInput").value);
  const result = $("guessResult");

  if (!value || value < 1 || value > 100) {
    result.textContent = "یک عدد بین ۱ تا ۱۰۰ وارد کن!";
    return;
  }

  if (value === secretNumber) {
    result.textContent = "درست حدس زدی! +20 XP 🎉";
    addXP(20);
    countGame();
    secretNumber = Math.floor(Math.random() * 100) + 1;
    $("guessInput").value = "";
  } else if (value < secretNumber) {
    result.textContent = "عدد بزرگ‌تری امتحان کن!";
  } else {
    result.textContent = "عدد کوچک‌تری امتحان کن!";
  }
}

// ============================================
// ROCK PAPER SCISSORS
// ============================================

function playRPS(player) {
  const choices = ["سنگ", "کاغذ", "قیچی"];
  const computer = choices[Math.floor(Math.random() * 3)];

  let message = `تو: ${player} | کامپیوتر: ${computer} `;

  if (player === computer) {
    message += "مساوی شد!";
  } else if (
    (player === "سنگ" && computer === "قیچی") ||
    (player === "کاغذ" && computer === "سنگ") ||
    (player === "قیچی" && computer === "کاغذ")
  ) {
    message += "بردی! +10 XP 🏆";
    addXP(10);
    countGame();
  } else {
    message += "این دفعه کامپیوتر برد!";
  }

  $("rpsResult").textContent = message;
}

// ============================================
// SWORDS
// ============================================

function swingSword(sword) {
  sword.classList.remove("swing");
  void sword.offsetWidth;
  sword.classList.add("swing");

  setTimeout(() => {
    sword.classList.remove("swing");
  }, 700);
}

// ============================================
// DAILY MISSION
// ============================================

const missions = [
  "یک بازی انجام بده",
  "۲۰ امتیاز کسب کن",
  "با کامپیوتر رقابت کن",
  "رکورد جدید ثبت کن"
];

function setupMission() {
  const today = new Date().toDateString();
  const savedDay = localStorage.getItem("mz_missionDay");

  if (savedDay !== today) {
    missionDone = false;
    localStorage.setItem("mz_missionDay", today);
    localStorage.setItem("mz_mission", "new");
  }

  $("missionTitle").textContent =
    missions[new Date().getDate() % missions.length];

  $("missionStatus").textContent = missionDone
    ? "ماموریت امروز تکمیل شده! 🏆"
    : "ماموریت رو انجام بده و جایزه بگیر!";
}

function completeMission() {
  if (missionDone) {
    $("missionStatus").textContent = "این ماموریت رو قبلاً انجام دادی!";
    return;
  }

  missionDone = true;
  localStorage.setItem("mz_mission", "done");

  addXP(50);
  $("missionStatus").textContent = "ماموریت کامل شد! +50 XP 🎉";
}

setupMission();

// ============================================
// LUCKY WHEEL
// ============================================

// ============================================
// LUCKY WHEEL - 15 SEGMENTS
// ============================================

const wheelPrizes = [
  { type: "points", value: 10, weight: 20 },
  { type: "points", value: 20, weight: 18 },
  { type: "points", value: 5, weight: 20 },
  { type: "points", value: 50, weight: 12 },
  { type: "points", value: 15, weight: 18 },
  { type: "points", value: 30, weight: 15 },
  { type: "points", value: 75, weight: 8 },
  { type: "points", value: 100, weight: 5 },
  { type: "points", value: 40, weight: 12 },
  { type: "points", value: 25, weight: 16 },
  { type: "empty", value: 0, weight: 25 },
  { type: "empty", value: 0, weight: 25 },
  { type: "empty", value: 0, weight: 25 },
  { type: "special", value: 100, weight: 1 },
  { type: "special", value: 100, weight: 1 }
];

let wheelBusy = false;
let wheelRotation = 0;

function setupWheel() {
  const wheel = $("wheelCircle");
  if (!wheel) return;

  wheel.innerHTML = '<span class="wheel-center">🎁</span>';

  wheelPrizes.forEach((prize, i) => {
    const label = document.createElement("span");
    const angle = i * 24 + 12;

    label.className = "wheel-label";
    label.textContent =
      prize.type === "empty" ? "پوچ" :
      prize.type === "special" ? "100 XP ⭐" :
      prize.value + " XP";

    label.style.transform =
      `translate(-50%, -50%) rotate(${angle}deg) translateY(-125px) rotate(${-angle}deg)`;

    wheel.appendChild(label);
  });
}

function spinWheel() {
  if (wheelBusy) return;

  const wheel = $("wheelCircle");
  const result = $("wheelResult");

  if (!wheel || !result) return;

  wheelBusy = true;

  const totalWeight = wheelPrizes.reduce((sum, p) => sum + p.weight, 0);
  let random = Math.random() * totalWeight;
  let selected = 0;

  for (let i = 0; i < wheelPrizes.length; i++) {
    random -= wheelPrizes[i].weight;
    if (random < 0) {
      selected = i;
      break;
    }
  }

  const prize = wheelPrizes[selected];

  const segmentCenter = selected * 24 + 12;
  const targetAngle = (360 - segmentCenter + 360) % 360;
  const currentAngle = wheelRotation % 360;
  const extraRotation = (targetAngle - currentAngle + 360) % 360;

  wheelRotation += 360 * 6 + extraRotation;

  result.textContent = "گردونه در حال چرخشه...";
  wheel.style.transform = `rotate(${wheelRotation}deg)`;

  setTimeout(() => {
    if (prize.type === "empty") {
      result.textContent = "این بار پوچ شد! 😅 دوباره امتحان کن.";
    } else {
      addXP(prize.value);
      result.textContent = prize.type === "special"
        ? "جایزه ویژه! 100 XP گرفتی! ⭐🔥"
        : `تبریک! ${prize.value} XP برنده شدی! 🎉`;
    }

    wheelBusy = false;
  }, 6200);
}


setupWheel();

// ============================================
// SECRET ROOM
// ============================================

function checkSecret() {
  const code = $("secretInput").value.trim().toLowerCase();

  if (secretUnlocked) {
    $("secretResult").textContent = "اتاق مخفی باز شده! 🔓";
    return;
  }

  if (code === "mahyarzone") {
    secretUnlocked = true;
    localStorage.setItem("mz_secretUnlocked", "yes");

    $("secretResult").textContent = "اتاق مخفی باز شد! +100 XP 🔥";
    addXP(100);
  } else {
    $("secretResult").textContent = "رمز اشتباهه!";
  }
}

// ============================================
// T-REX RUNNER
// ============================================

const canvas = $("trexCanvas");
const ctx = canvas.getContext("2d");

let trex = {
  x: 85,
  y: 205,
  width: 42,
  height: 48,
  velocity: 0,
  jumping: false
};

let obstacles = [];
let trexRunning = false;
let trexScore = 0;
let trexFrame = 0;
let trexSpeed = 6;
let trexAnimation = null;

function drawTrex() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Background
  const sky = ctx.createLinearGradient(0, 0, 0, 280);
  sky.addColorStop(0, "#100b20");
  sky.addColorStop(1, "#26143d");

  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 900, 280);

  // Moon
  ctx.fillStyle = "#d8b4fe";
  ctx.beginPath();
  ctx.arc(760, 55, 22, 0, Math.PI * 2);
  ctx.fill();

  // Stars
  for (let i = 0; i < 25; i++) {
    ctx.fillStyle = "#ffffff88";
    ctx.fillRect((i * 83) % 900, (i * 47) % 150, 2, 2);
  }

  // Mountains
  ctx.fillStyle = "#32194c";
  ctx.beginPath();
  ctx.moveTo(0, 220);

  for (let x = 0; x <= 900; x += 100) {
    ctx.lineTo(x + 50, 140 + (x % 3) * 10);
    ctx.lineTo(x + 100, 220);
  }

  ctx.lineTo(900, 280);
  ctx.lineTo(0, 280);
  ctx.fill();

  // Ground
  ctx.fillStyle = "#a855f7";
  ctx.fillRect(0, 253, 900, 3);

  ctx.fillStyle = "#8b5cf6";
  for (let x = 0; x < 900; x += 55) {
    ctx.fillRect(x - (trexFrame * 6) % 55, 265, 24, 2);
  }

  // Obstacles
  obstacles.forEach(ob => {
    ctx.fillStyle = "#35e6ff";
    ctx.shadowColor = "#35e6ff";
    ctx.shadowBlur = 12;

    ctx.fillRect(ob.x, ob.y, ob.width, ob.height);

    ctx.fillStyle = "#a5f3fc";
    ctx.fillRect(ob.x + 6, ob.y + 7, 5, 10);

    ctx.shadowBlur = 0;
  });

  // Dinosaur
  ctx.shadowColor = "#d946ef";
  ctx.shadowBlur = 15;
  ctx.fillStyle = "#c084fc";

  ctx.fillRect(trex.x + 5, trex.y + 10, 30, 35);
  ctx.fillRect(trex.x + 22, trex.y, 25, 22);
  ctx.fillRect(trex.x + 35, trex.y + 7, 18, 8);
  ctx.fillRect(trex.x - 8, trex.y + 18, 16, 9);

  ctx.fillStyle = "#080611";
  ctx.fillRect(trex.x + 39, trex.y + 5, 5, 5);

  ctx.fillStyle = "#a855f7";
  ctx.fillRect(trex.x + 10, trex.y + 42, 8, 12);
  ctx.fillRect(trex.x + 28, trex.y + 42, 8, 12);

  ctx.shadowBlur = 0;
}

function startTrex() {
  if (trexRunning) return;

  trexRunning = true;
  trexScore = 0;
  trexFrame = 0;
  trexSpeed = 6;
  obstacles = [];

  trex.y = 205;
  trex.velocity = 0;
  trex.jumping = false;

  countGame();
  trexLoop();
}

function jumpTrex() {
  if (!trexRunning || trex.jumping) return;

  trex.velocity = -15;
  trex.jumping = true;
}

function trexLoop() {
  if (!trexRunning) return;

  trexFrame++;

  trex.velocity += .7;
  trex.y += trex.velocity;

  if (trex.y >= 205) {
    trex.y = 205;
    trex.velocity = 0;
    trex.jumping = false;
  }

  if (trexFrame % 85 === 0) {
    const height = 30 + Math.random() * 25;

    obstacles.push({
      x: 920,
      y: 253 - height,
      width: 25 + Math.random() * 15,
      height
    });
  }

  obstacles.forEach(ob => {
    ob.x -= trexSpeed;
  });

  obstacles = obstacles.filter(ob => ob.x > -60);

  for (const ob of obstacles) {
    if (
      trex.x + 38 > ob.x &&
      trex.x + 8 < ob.x + ob.width &&
      trex.y + 45 > ob.y
    ) {
      stopTrex();
      return;
    }
  }

  if (trexFrame % 5 === 0) {
    trexScore++;
    $("trexScore").textContent =
      "امتیاز: " + trexScore.toLocaleString("fa-IR");
  }

  if (trexFrame % 400 === 0) {
    trexSpeed += .5;
  }

  drawTrex();
  trexAnimation = requestAnimationFrame(trexLoop);
}

function stopTrex() {
  trexRunning = false;
  cancelAnimationFrame(trexAnimation);

  if (trexScore > trexBest) {
    trexBest = trexScore;
    saveData();
    updateDashboard();
  }

  addXP(Math.floor(trexScore / 5));

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 35px Arial";
  ctx.textAlign = "center";
  ctx.fillText("GAME OVER", 450, 125);

  ctx.font = "20px Arial";
  ctx.fillText("امتیاز: " + trexScore, 450, 165);
}

drawTrex();

canvas.addEventListener("click", jumpTrex);

document.addEventListener("keydown", event => {
  if (
    event.code === "Space" &&
    $("trexCanvas").getBoundingClientRect().top < window.innerHeight &&
    $("trexCanvas").getBoundingClientRect().bottom > 0
  ) {
    event.preventDefault();
    jumpTrex();
  }
});

// ============================================
// MINI GAMES ENGINE
// ============================================

const miniTitles = {
  snake: "🐍 Snake",
  flappy: "🐤 Flappy Bird",
  shooter: "🚀 Shooter",
  breakout: "🧱 Breakout",
  pong: "🏓 Pong",
  memory: "🧠 Memory",
  tictactoe: "⭕ Tic Tac Toe",
  minesweeper: "💣 Minesweeper",
  "2048": "🔢 2048",
  mole: "🐹 Whack a Mole",
  reaction: "⚡ Reaction Test",
  typing: "⌨️ Typing",
  color: "🎨 Color Match",
  simon: "🔴 Simon",
  racing: "🏎️ Racing",
  basketball: "🏀 Basketball",
  golf: "⛳ Golf",
  jumper: "🦘 Jumper",
  zombie: "🧟 Zombie",
  treasure: "💎 Treasure"
};

let miniCleanup = null;

function openMiniGame(id) {
  closeMiniGame();

  $("miniGameWindow").style.display = "block";
  $("miniGameTitle").textContent = miniTitles[id] || "Game";

  const area = $("miniGameContent");
  area.innerHTML = "";

  countGame();

  const games = {
    snake: miniSnake,
    flappy: miniFlappy,
    shooter: miniShooter,
    breakout: miniBreakout,
    pong: miniPong,
    memory: miniMemory,
    tictactoe: miniTicTacToe,
    minesweeper: miniMinesweeper,
    "2048": mini2048,
    mole: miniMole,
    reaction: miniReaction,
    typing: miniTyping,
    color: miniColor,
    simon: miniSimon,
    racing: miniRacing,
    basketball: miniBasketball,
    golf: miniGolf,
    jumper: miniJumper,
    zombie: miniZombie,
    treasure: miniTreasure
  };

  if (games[id]) games[id](area);

  $("miniGameWindow").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

function closeMiniGame() {
  if (miniCleanup) {
    miniCleanup();
    miniCleanup = null;
  }

  if ($("miniGameWindow")) {
    $("miniGameWindow").style.display = "none";
  }
}

function gameButton(text, action) {
  const b = document.createElement("button");
  b.textContent = text;
  b.onclick = action;
  return b;
}

function gameText(area, text) {
  const p = document.createElement("p");
  p.textContent = text;
  area.appendChild(p);
  return p;
}

function gameCanvas(area, width = 600, height = 300) {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  c.style.width = "100%";
  c.style.maxWidth = width + "px";
  c.style.display = "block";
  c.style.margin = "15px auto";
  c.style.background = "#090613";
  c.style.border = "1px solid #a855f7";
  c.style.borderRadius = "12px";
  area.appendChild(c);
  return c;
}

// ============================================
// SNAKE
// ============================================

function miniSnake(area) {
  const c = gameCanvas(area, 400, 400);
  const g = c.getContext("2d");

  let snake = [{x: 10, y: 10}];
  let food = {x: 5, y: 5};
  let dx = 1, dy = 0, points = 0, alive = true;

  gameText(area, "با کلیدهای جهت‌دار حرکت کن.");

  const scoreText = gameText(area, "امتیاز: 0");

  function change(e) {
    const map = {
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0]
    };

    if (map[e.key]) {
      e.preventDefault();
      const [nx, ny] = map[e.key];

      if (nx !== -dx || ny !== -dy) {
        dx = nx;
        dy = ny;
      }
    }
  }

  document.addEventListener("keydown", change);

  function draw() {
    if (!alive) return;

    const head = {
      x: snake[0].x + dx,
      y: snake[0].y + dy
    };

    if (
      head.x < 0 || head.x >= 20 ||
      head.y < 0 || head.y >= 20 ||
      snake.some(s => s.x === head.x && s.y === head.y)
    ) {
      alive = false;
      scoreText.textContent = "باختی! امتیاز: " + points;
      return;
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
      points++;
      scoreText.textContent = "امتیاز: " + points;
      food = {
        x: Math.floor(Math.random() * 20),
        y: Math.floor(Math.random() * 20)
      };
    } else {
      snake.pop();
    }

    g.fillStyle = "#090613";
    g.fillRect(0, 0, 400, 400);

    g.fillStyle = "#35e6ff";
    g.fillRect(food.x * 20, food.y * 20, 18, 18);

    g.fillStyle = "#a855f7";
    snake.forEach(s => g.fillRect(s.x * 20, s.y * 20, 18, 18));
  }

  const timer = setInterval(draw, 120);

  miniCleanup = () => {
    clearInterval(timer);
    document.removeEventListener("keydown", change);
  };
}

// ============================================
// FLAPPY BIRD
// ============================================

function miniFlappy(area) {
  const c = gameCanvas(area, 500, 350);
  const g = c.getContext("2d");

  let y = 150, velocity = 0, pipes = [], points = 0;
  let alive = true;

  const info = gameText(area, "برای پرش کلیک کن.");
  const flap = () => {
    if (alive) velocity = -6;
  };

  c.addEventListener("click", flap);

  function loop() {
    if (!alive) return;

    velocity += .35;
    y += velocity;

    if (pipes.length === 0 || pipes[pipes.length - 1].x < 280) {
      pipes.push({
        x: 520,
        gap: 100 + Math.random() * 120
      });
    }

    g.fillStyle = "#10172b";
    g.fillRect(0, 0, 500, 350);

    g.fillStyle = "#35e6ff";
    pipes.forEach(p => {
      p.x -= 3;
      g.fillRect(p.x, 0, 48, p.gap);
      g.fillRect(p.x, p.gap + 110, 48, 350);
      if (p.x === 100) points++;
      if (
        100 + 22 > p.x && 100 < p.x + 48 &&
        (y < p.gap || y + 20 > p.gap + 110)
      ) alive = false;
    });

    g.fillStyle = "#facc15";
    g.beginPath();
    g.arc(110, y, 13, 0, Math.PI * 2);
    g.fill();

    if (y < 0 || y > 350) alive = false;

    info.textContent = alive
      ? "امتیاز: " + points
      : "بازی تمام شد! امتیاز: " + points;

    if (alive) requestAnimationFrame(loop);
  }

  const frame = requestAnimationFrame(loop);

  miniCleanup = () => {
    alive = false;
    cancelAnimationFrame(frame);
    c.removeEventListener("click", flap);
  };
}

// ============================================
// SHOOTER
// ============================================

function miniShooter(area) {
  const c = gameCanvas(area, 500, 320);
  const g = c.getContext("2d");

  let x = 250, bullets = [], enemies = [], points = 0;
  let alive = true;

  const info = gameText(area, "با کلیک شلیک کن؛ با موس حرکت کن.");

  function move(e) {
    const rect = c.getBoundingClientRect();
    x = (e.clientX - rect.left) * 500 / rect.width;
  }

  function shoot() {
    bullets.push({x, y: 280});
  }

  c.addEventListener("mousemove", move);
  c.addEventListener("click", shoot);

  let tick = 0;

  function loop() {
    if (!alive) return;

    tick++;

    if (tick % 50 === 0) {
      enemies.push({
        x: Math.random() * 470,
        y: -20
      });
    }

    bullets.forEach(b => b.y -= 7);
    enemies.forEach(e => e.y += 2);

    bullets = bullets.filter(b => b.y > -10);

    enemies = enemies.filter(e => {
      const hit = bullets.some(b =>
        Math.abs(b.x - e.x) < 20 &&
        Math.abs(b.y - e.y) < 20
      );

      if (hit) {
        points++;
        return false;
      }

      if (e.y > 310) {
        alive = false;
      }

      return true;
    });

    g.fillStyle = "#090613";
    g.fillRect(0, 0, 500, 320);

    g.fillStyle = "#35e6ff";
    bullets.forEach(b => g.fillRect(b.x, b.y, 5, 12));

    g.fillStyle = "#ec4899";
    enemies.forEach(e => g.fillRect(e.x, e.y, 22, 22));

    g.fillStyle = "#a855f7";
    g.fillRect(x - 15, 285, 30, 20);

    info.textContent = alive
      ? "امتیاز: " + points
      : "بازی تمام شد! امتیاز: " + points;

    if (alive) requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);

  miniCleanup = () => {
    alive = false;
    c.removeEventListener("mousemove", move);
    c.removeEventListener("click", shoot);
  };
}

// ============================================
// BREAKOUT
// ============================================

function miniBreakout(area) {
  const c = gameCanvas(area, 500, 300);
  const g = c.getContext("2d");

  let x = 250, ballX = 250, ballY = 200;
  let dx = 3, dy = -3, bricks = [], alive = true, points = 0;

  for (let i = 0; i < 30; i++) {
    bricks.push({
      x: 10 + (i % 10) * 48,
      y: 20 + Math.floor(i / 10) * 25,
      alive: true
    });
  }

  const info = gameText(area, "موس را حرکت بده و آجرها را بشکن.");

  function move(e) {
    const r = c.getBoundingClientRect();
    x = (e.clientX - r.left) * 500 / r.width;
  }

  c.addEventListener("mousemove", move);

  function loop() {
    if (!alive) return;

    ballX += dx;
    ballY += dy;

    if (ballX < 5 || ballX > 495) dx *= -1;
    if (ballY < 5) dy *= -1;

    if (ballY > 265 && ballX > x - 45 && ballX < x + 45) dy = -Math.abs(dy);

    if (ballY > 300) alive = false;

    bricks.forEach(b => {
      if (
        b.alive &&
        ballX > b.x && ballX < b.x + 42 &&
        ballY > b.y && ballY < b.y + 18
      ) {
        b.alive = false;
        dy *= -1;
        points++;
      }
    });

    g.fillStyle = "#090613";
    g.fillRect(0, 0, 500, 300);

    bricks.forEach(b => {
      if (b.alive) {
        g.fillStyle = "#a855f7";
        g.fillRect(b.x, b.y, 42, 18);
      }
    });

    g.fillStyle = "#35e6ff";
    g.fillRect(x - 45, 275, 90, 10);

    g.fillStyle = "#fff";
    g.beginPath();
    g.arc(ballX, ballY, 7, 0, Math.PI * 2);
    g.fill();

    info.textContent = "امتیاز: " + points;

    if (alive && bricks.some(b => b.alive)) {
      requestAnimationFrame(loop);
    } else {
      alive = false;
      info.textContent = "پایان بازی! امتیاز: " + points;
    }
  }

  requestAnimationFrame(loop);

  miniCleanup = () => {
    alive = false;
    c.removeEventListener("mousemove", move);
  };
}

// ============================================
// PONG
// ============================================

function miniPong(area) {
  const c = gameCanvas(area, 500, 300);
  const g = c.getContext("2d");

  let py = 120, cy = 120, bx = 250, by = 150;
  let dx = 4, dy = 3, points = 0, alive = true;

  const info = gameText(area, "با موس راکت خودت را حرکت بده.");

  function move(e) {
    const r = c.getBoundingClientRect();
    py = (e.clientY - r.top) * 300 / r.height;
  }

  c.addEventListener("mousemove", move);

  function loop() {
    if (!alive) return;

    bx += dx;
    by += dy;

    if (by < 5 || by > 295) dy *= -1;

    cy += (by - cy - 30) * .07;

    if (bx < 30 && by > py && by < py + 70) {
      dx = Math.abs(dx);
    }

    if (bx > 470 && by > cy && by < cy + 70) {
      dx = -Math.abs(dx);
    }

    if (bx < 0) {
      alive = false;
    }

    if (bx > 500) {
      points++;
      bx = 250;
      by = 150;
      dx = -4;
    }

    g.fillStyle = "#090613";
    g.fillRect(0, 0, 500, 300);

    g.fillStyle = "#a855f7";
    g.fillRect(10, py, 12, 70);

    g.fillStyle = "#35e6ff";
    g.fillRect(478, cy, 12, 70);

    g.fillStyle = "white";
    g.fillRect(bx - 6, by - 6, 12, 12);

    info.textContent = "امتیاز: " + points;

    if (alive) requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);

  miniCleanup = () => {
    alive = false;
    c.removeEventListener("mousemove", move);
  };
}

// ============================================
// MEMORY
// ============================================

function miniMemory(area) {
  const icons = ["🎮", "🔥", "⚔️", "💎", "🚀", "👑"];
  const cards = [...icons, ...icons].sort(() => Math.random() - .5);

  let first = null, lock = false, found = 0;

  const grid = document.createElement("div");
  grid.style.cssText =
    "display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-width:450px;margin:auto";

  area.appendChild(grid);

  const info = gameText(area, "جفت‌های مشابه را پیدا کن.");

  cards.forEach(icon => {
    const b = gameButton("❔", () => {
      if (lock || b.dataset.done || b === first) return;

      b.textContent = icon;

      if (!first) {
        first = b;
      } else {
        lock = true;

        if (first.textContent === b.textContent) {
          first.dataset.done = "yes";
          b.dataset.done = "yes";
          found++;

          first = null;
          lock = false;

          if (found === 6) {
            info.textContent = "آفرین! همه جفت‌ها پیدا شدند!";
            addXP(15);
          }
        } else {
          const previous = first;
          first = null;

          const timer = setTimeout(() => {
            previous.textContent = "❔";
            b.textContent = "❔";
            lock = false;
          }, 700);

          miniCleanup = () => clearTimeout(timer);
        }
      }
    });

    b.style.cssText = "font-size:25px;min-height:65px";
    grid.appendChild(b);
  });
}

// ============================================
// TIC TAC TOE
// ============================================

function miniTicTacToe(area) {
  let board = Array(9).fill("");
  let ended = false;
  let turn = "X";

  const grid = document.createElement("div");
  grid.style.cssText =
    "display:grid;grid-template-columns:repeat(3,75px);gap:7px;justify-content:center";

  area.appendChild(grid);

  const info = gameText(area, "تو X هستی.");

  function winner() {
    const wins = [
      [0,1,2], [3,4,5], [6,7,8],
      [0,3,6], [1,4,7], [2,5,8],
      [0,4,8], [2,4,6]
    ];

    return wins.some(line =>
      line.every(i => board[i] === "X")
    ) ? "X" : wins.some(line =>
      line.every(i => board[i] === "O")
    ) ? "O" : null;
  }

  function play(i, b) {
    if (board[i] || ended) return;

    board[i] = turn;
    b.textContent = turn;

    const w = winner();

    if (w) {
      ended = true;
      info.textContent = w + " برنده شد!";
      if (w === "X") addXP(10);
      return;
    }

    if (board.every(Boolean)) {
      ended = true;
      info.textContent = "مساوی!";
      return;
    }

    turn = turn === "X" ? "O" : "X";
    info.textContent = "نوبت " + turn;
  }

  board.forEach((_, i) => {
    const b = gameButton("", () => play(i, b));
    b.style.cssText = "height:75px;font-size:30px";
    grid.appendChild(b);
  });

  area.appendChild(gameButton("شروع دوباره", () => {
    miniTicTacToe(area);
  }));
}

// ============================================
// MINESWEEPER
// ============================================

function miniMinesweeper(area) {
  const size = 8;
  const mines = new Set();

  while (mines.size < 10) {
    mines.add(Math.floor(Math.random() * size * size));
  }

  const grid = document.createElement("div");
  grid.style.cssText =
    "display:grid;grid-template-columns:repeat(8,35px);gap:3px;justify-content:center";

  area.appendChild(grid);

  let opened = 0, ended = false;
  const info = gameText(area, "مین‌ها را پیدا نکن؛ خانه‌های امن را باز کن!");

  for (let i = 0; i < 64; i++) {
    const b = gameButton("?", () => {
      if (ended || b.dataset.open) return;

      b.dataset.open = "yes";

      if (mines.has(i)) {
        b.textContent = "💣";
        ended = true;
        info.textContent = "مین پیدا شد! بازی تمام شد.";
        return;
      }

      opened++;

      const row = Math.floor(i / size);
      const col = i % size;
      let count = 0;

      for (let y = -1; y <= 1; y++) {
        for (let x = -1; x <= 1; x++) {
          if (
            row + y >= 0 && row + y < size &&
            col + x >= 0 && col + x < size &&
            mines.has((row + y) * size + col + x)
          ) count++;
        }
      }

      b.textContent = count || "·";
      b.disabled = true;

      if (opened === 54) {
        ended = true;
        info.textContent = "برنده شدی! 💎";
        addXP(20);
      }
    });

    b.style.cssText = "width:35px;height:35px;padding:0";
    grid.appendChild(b);
  }
}

// ============================================
// 2048
// ============================================

function mini2048(area) {
  let board = Array(16).fill(0);
  let ended = false;

  const grid = document.createElement("div");
  grid.style.cssText =
    "display:grid;grid-template-columns:repeat(4,65px);gap:5px;justify-content:center";

  area.appendChild(grid);

  const info = gameText(area, "با کلیدهای جهت‌دار بازی کن.");

  function addTile() {
    const empty = board.map((v, i) => v === 0 ? i : -1).filter(i => i >= 0);
    if (empty.length) board[empty[Math.floor(Math.random() * empty.length)]] = 2;
  }

  function render() {
    grid.innerHTML = "";

    board.forEach(v => {
      const b = gameButton(v || "", () => {});
      b.style.cssText =
        "width:65px;height:65px;padding:0;font-size:20px;background:#" +
        (v ? "6d28d9" : "21152f");

      grid.appendChild(b);
    });

    if (board.includes(2048)) {
      info.textContent = "عدد ۲۰۴۸ ساخته شد! 🎉";
      addXP(30);
      ended = true;
    }
  }

  function move(e) {
    if (ended) return;

    const dirs = {
      ArrowLeft: [0,1,2,3],
      ArrowRight: [3,2,1,0],
      ArrowUp: [0,4,8,12],
      ArrowDown: [12,8,4,0]
    };

    if (!dirs[e.key]) return;
    e.preventDefault();

    const lines = dirs[e.key];

    for (let line = 0; line < 4; line++) {
      const indices = lines.map(start =>
        e.key.startsWith("ArrowLeft") || e.key.startsWith("ArrowRight")
          ? Math.floor(start / 4) * 4 + (start % 4)
          : line + (start / 4) * 4
      );

      const values = indices.map(i => board[i]).filter(Boolean);

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        values.reverse();
      }

      for (let i = 0; i < values.length - 1; i++) {
        if (values[i] === values[i + 1]) {
          values[i] *= 2;
          values.splice(i + 1, 1);
        }
      }

      while (values.length < 4) values.push(0);

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        values.reverse();
      }

      indices.forEach((idx, j) => board[idx] = values[j]);
    }

    addTile();
    render();
  }

  document.addEventListener("keydown", move);
  addTile();
  addTile();
  render();

  miniCleanup = () => document.removeEventListener("keydown", move);
}

// ============================================
// WHACK A MOLE
// ============================================

function miniMole(area) {
  let points = 0, active = true;

  const grid = document.createElement("div");
  grid.style.cssText =
    "display:grid;grid-template-columns:repeat(3,80px);gap:10px;justify-content:center";

  area.appendChild(grid);

  const info = gameText(area, "روی موش کلیک کن!");

  const cells = [];

  for (let i = 0; i < 9; i++) {
    const b = gameButton("🕳️", () => {
      if (b.textContent === "🐹") {
        points++;
        info.textContent = "امتیاز: " + points;
        b.textContent = "🕳️";
      }
    });

    b.style.cssText = "height:70px;font-size:25px";
    grid.appendChild(b);
    cells.push(b);
  }

  const timer = setInterval(() => {
    cells.forEach(b => b.textContent = "🕳️");
    cells[Math.floor(Math.random() * 9)].textContent = "🐹";
  }, 700);

  miniCleanup = () => {
    active = false;
    clearInterval(timer);
  };
}

// ============================================
// REACTION TEST
// ============================================

function miniReaction(area) {
  const b = gameButton("شروع", () => start());
  b.style.cssText = "width:220px;height:120px;font-size:25px";
  area.appendChild(b);

  const info = gameText(area, "وقتی رنگ سبز شد کلیک کن.");

  let ready = false, started = 0, timer = null;

  function start() {
    ready = false;
    b.textContent = "صبر کن...";
    b.style.background = "#dc2626";

    timer = setTimeout(() => {
      ready = true;
      started = performance.now();
      b.textContent = "حالا کلیک کن!";
      b.style.background = "#16a34a";
    }, 1500 + Math.random() * 3000);
  }

  b.onclick = () => {
    if (!ready) {
      if (timer) clearTimeout(timer);
      info.textContent = "زود کلیک کردی! دوباره امتحان کن.";
      return;
    }

    const time = Math.round(performance.now() - started);
    info.textContent = "زمان واکنش: " + time + " میلی‌ثانیه";
    addXP(10);
    ready = false;
    b.textContent = "دوباره";
  };

  miniCleanup = () => clearTimeout(timer);
}

// ============================================
// TYPING GAME
// ============================================

function miniTyping(area) {
  const words = ["minecraft", "gaming", "mahyarzone", "dragon", "computer"];
  const word = words[Math.floor(Math.random() * words.length)];

  const title = gameText(area, "این کلمه رو تایپ کن: " + word);

  const input = document.createElement("input");
  input.placeholder = "اینجا تایپ کن...";
  area.appendChild(input);

  const info = gameText(area, "");

  input.addEventListener("input", () => {
    if (input.value.toLowerCase() === word) {
      info.textContent = "عالی بود! +15 XP";
      addXP(15);
      input.disabled = true;
    }
  });

  input.focus();
}

// ============================================
// COLOR MATCH
// ============================================

function miniColor(area) {
  const colors = ["قرمز", "آبی", "سبز", "زرد"];
  const colorValues = ["#ef4444", "#3b82f6", "#22c55e", "#eab308"];

  const chosen = Math.floor(Math.random() * 4);

  const title = document.createElement("h2");
  title.textContent = colors[chosen];
  title.style.color = colorValues[chosen];
  title.style.margin = "20px";
  area.appendChild(title);

  const info = gameText(area, "رنگ نوشته را انتخاب کن.");

  colors.forEach((color, i) => {
    area.appendChild(gameButton(color, () => {
      if (i === chosen) {
        info.textContent = "درست بود! +10 XP";
        addXP(10);
      } else {
        info.textContent = "اشتباه بود!";
      }
    }));
  });
}

// ============================================
// SIMON
// ============================================

function miniSimon(area) {
  const colors = ["🔴", "🟢", "🔵", "🟡"];
  let sequence = [];
  let position = 0;
  let active = true;

  const grid = document.createElement("div");
  grid.style.cssText =
    "display:grid;grid-template-columns:repeat(2,90px);gap:10px;justify-content:center";

  area.appendChild(grid);

  const info = gameText(area, "الگو را به خاطر بسپار.");

  function nextRound() {
    sequence.push(Math.floor(Math.random() * 4));
    position = 0;
    info.textContent = "مرحله " + sequence.length;
    showSequence();
  }

  function showSequence() {
    let i = 0;

    const timer = setInterval(() => {
      info.textContent = colors[sequence[i]] || "آماده؟";
      i++;

      if (i > sequence.length) {
        clearInterval(timer);
        info.textContent = "حالا الگو را تکرار کن!";
      }
    }, 600);

    miniCleanup = () => {
      active = false;
      clearInterval(timer);
    };
  }

  colors.forEach((color, i) => {
    const b = gameButton(color, () => {
      if (!active || position >= sequence.length) return;

      if (sequence[position] !== i) {
        info.textContent = "اشتباه شد! از اول شروع کن.";
        sequence = [];
        return;
      }

      position++;

      if (position === sequence.length) {
        addXP(5);
        setTimeout(nextRound, 500);
      }
    });

    b.style.cssText = "height:80px;font-size:30px";
    grid.appendChild(b);
  });

  area.appendChild(gameButton("شروع", nextRound));
}

// ============================================
// RACING
// ============================================

function miniRacing(area) {
  const c = gameCanvas(area, 400, 350);
  const g = c.getContext("2d");

  let x = 180, obstacles = [], points = 0, alive = true;
  const info = gameText(area, "با کلیدهای چپ و راست حرکت کن.");

  function move(e) {
    if (e.key === "ArrowLeft") x -= 25;
    if (e.key === "ArrowRight") x += 25;
    x = Math.max(50, Math.min(320, x));
  }

  document.addEventListener("keydown", move);

  let tick = 0;

  function loop() {
    if (!alive) return;

    tick++;

    if (tick % 65 === 0) {
      obstacles.push({x: 50 + Math.random() * 270, y: -30});
    }

    obstacles.forEach(o => o.y += 4);

    obstacles = obstacles.filter(o => o.y < 360);

    obstacles.forEach(o => {
      if (Math.abs(x - o.x) < 35 && o.y > 275 && o.y < 330) {
        alive = false;
      }
    });

    g.fillStyle = "#202020";
    g.fillRect(0, 0, 400, 350);

    g.fillStyle = "#fff";
    for (let y = 0; y < 350; y += 55) {
      g.fillRect(195, y + tick % 55, 7, 25);
    }

    g.fillStyle = "#ef4444";
    g.fillRect(x, 280, 35, 55);

    g.fillStyle = "#35e6ff";
    obstacles.forEach(o => g.fillRect(o.x, o.y, 30, 45));

    points++;
    info.textContent = alive ? "امتیاز: " + points : "تصادف! امتیاز: " + points;

    if (alive) requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);

  miniCleanup = () => {
    alive = false;
    document.removeEventListener("keydown", move);
  };
}

// ============================================
// BASKETBALL
// ============================================

function miniBasketball(area) {
  let points = 0;

  const ball = gameButton("🏀 پرتاب توپ", () => {
    const success = Math.random() > .4;

    if (success) {
      points++;
      info.textContent = "گل شد! 🏆 امتیاز: " + points;
      addXP(5);
    } else {
      info.textContent = "این بار گل نشد! امتیاز: " + points;
    }
  });

  ball.style.cssText = "font-size:30px;padding:25px";
  area.appendChild(ball);

  const info = gameText(area, "توپ را داخل سبد بنداز!");
}

// ============================================
// GOLF
// ============================================

function miniGolf(area) {
  let strokes = 0, position = 0;

  const info = gameText(area, "با هر ضربه توپ به سوراخ نزدیک‌تر می‌شود.");

  const b = gameButton("ضربه به توپ ⛳", () => {
    strokes++;
    position += Math.floor(Math.random() * 4) + 1;

    if (position >= 12) {
      info.textContent = "توپ وارد سوراخ شد! ضربه‌ها: " + strokes;
      addXP(15);
      b.disabled = true;
    } else {
      info.textContent = "فاصله تا سوراخ: " + (12 - position);
    }
  });

  area.appendChild(b);
}

// ============================================
// JUMPER
// ============================================

function miniJumper(area) {
  const c = gameCanvas(area, 400, 350);
  const g = c.getContext("2d");

  let y = 280, velocity = -10, points = 0, alive = true;

  const info = gameText(area, "با کلیک بپر!");

  function jump() {
    if (alive && y >= 280) velocity = -10;
  }

  c.addEventListener("click", jump);

  function loop() {
    if (!alive) return;

    velocity += .4;
    y += velocity;

    if (y > 280) {
      y = 280;
      velocity = 0;
    }

    if (y < 100) {
      points++;
      y = 100;
      velocity = 5;
    }

    g.fillStyle = "#100b20";
    g.fillRect(0, 0, 400, 350);

    g.fillStyle = "#35e6ff";
    g.fillRect(170, y, 50, 50);

    info.textContent = "امتیاز: " + points;

    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);

  miniCleanup = () => {
    alive = false;
    c.removeEventListener("click", jump);
  };
}

// ============================================
// ZOMBIE
// ============================================

function miniZombie(area) {
  const c = gameCanvas(area, 450, 300);
  const g = c.getContext("2d");

  let points = 0, alive = true;
  let zombies = [];

  const info = gameText(area, "روی زامبی‌ها کلیک کن!");

  c.addEventListener("click", e => {
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) * 450 / r.width;
    const y = (e.clientY - r.top) * 300 / r.height;

    zombies = zombies.filter(z => {
      if (Math.abs(z.x - x) < 25 && Math.abs(z.y - y) < 25) {
        points++;
        return false;
      }
      return true;
    });
  });

  let tick = 0;

  function loop() {
    if (!alive) return;

    tick++;

    if (tick % 45 === 0) {
      zombies.push({
        x: Math.random() * 420 + 15,
        y: -10
      });
    }

    zombies.forEach(z => z.y += 2);

    if (zombies.some(z => z.y > 300)) alive = false;

    g.fillStyle = "#090613";
    g.fillRect(0, 0, 450, 300);

    g.font = "25px Arial";
    zombies.forEach(z => g.fillText("🧟", z.x, z.y));

    info.textContent = alive
      ? "امتیاز: " + points
      : "زامبی‌ها رسیدند! امتیاز: " + points;

    if (alive) requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);

  miniCleanup = () => {
    alive = false;
  };
}

// ============================================
// TREASURE
// ============================================

function miniTreasure(area) {
  const size = 5;
  const treasure = Math.floor(Math.random() * 25);
  let attempts = 0;

  const grid = document.createElement("div");
  grid.style.cssText =
    "display:grid;grid-template-columns:repeat(5,60px);gap:5px;justify-content:center";

  area.appendChild(grid);

  const info = gameText(area, "گنج مخفی را پیدا کن!");

  for (let i = 0; i < 25; i++) {
    const b = gameButton("❔", () => {
      if (b.disabled) return;

      attempts++;

      if (i === treasure) {
        b.textContent = "💎";
        info.textContent = "گنج پیدا شد! تعداد تلاش: " + attempts;
        addXP(20);
      } else {
        b.textContent = "❌";
        b.disabled = true;
        info.textContent = "این خانه خالی بود. تلاش: " + attempts;
      }
    });

    b.style.cssText = "width:60px;height:60px;padding:0;font-size:22px";
    grid.appendChild(b);
  }
}

// ============================================
// INITIALIZE
// ============================================

updateDashboard();
setupMission();

console.log("MAHYARZONE 5.1 READY!");
// ==============================
// NOWRUZ 1406 COUNTDOWN
// ==============================

const nowruzTarget = new Date("2027-03-21T00:24:43+04:00").getTime();

function updateNowruzCountdown() {
  const distance = nowruzTarget - Date.now();

  const daysEl = $("nowruzDays");
  const hoursEl = $("nowruzHours");
  const minutesEl = $("nowruzMinutes");
  const secondsEl = $("nowruzSeconds");
  const messageEl = $("nowruzMessage");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl || !messageEl) return;

  if (distance <= 0) {
    daysEl.textContent = "000";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    messageEl.textContent = "نوروز مبارک! 🌸 سال نو مبارک!";
    return;
  }

  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const seconds = Math.floor((distance % 60000) / 1000);

  daysEl.textContent = String(days).padStart(3, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateNowruzCountdown();
setInterval(updateNowruzCountdown, 1000);
// MAHYARZONE ADMIN XP
function adminAddXP(amount) {
  const code = prompt("رمز مدیریت را وارد کن:");

  if (code !== "Mahyargg451234") {
    alert("رمز اشتباه است!");
    return;
  }

  amount = Number(amount);

  if (!Number.isFinite(amount) || amount <= 0) return;

  addXP(amount);
  alert(amount + " XP اضافه شد!");
}
