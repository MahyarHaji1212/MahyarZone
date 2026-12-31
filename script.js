
// ==============================
// MAHYARZONE 2.0
// ==============================

// امتیازها
let score = Number(localStorage.getItem('mahyarScore')) || 0;

function updateScore() {
  document.getElementById('score').textContent =
    score.toLocaleString('fa-IR');

  document.getElementById('dashboardScore').textContent =
    score.toLocaleString('fa-IR');

  localStorage.setItem('mahyarScore', score);
  updateAchievements();
}

function addScore(amount) {
  score += amount;
  updateScore();
}

// ==============================
// صفحه خوش آمدگویی
// ==============================

function enterWebsite() {
  document.getElementById('welcomeScreen').classList.add('hidden');
  localStorage.setItem('mahyarVisited', 'yes');
}

if (localStorage.getItem('mahyarVisited') === 'yes') {
  document.getElementById('welcomeScreen').classList.add('hidden');
}

// ==============================
// ساعت و تاریخ
// ==============================

function updateClock() {
  const now = new Date();

  document.getElementById('liveClock').textContent =
    now.toLocaleTimeString('fa-IR');

  document.getElementById('liveDate').textContent =
    now.toLocaleDateString('fa-IR');
}

setInterval(updateClock, 1000);
updateClock();

// ==============================
// تغییر تم
// ==============================

function toggleTheme() {
  document.body.classList.toggle('light-mode');

  const light = document.body.classList.contains('light-mode');

  localStorage.setItem('mahyarTheme', light ? 'light' : 'dark');

  document.getElementById('themeButton').textContent =
    light ? '🌙 تم تاریک' : '☀️ تم روشن';
}

if (localStorage.getItem('mahyarTheme') === 'light') {
  document.body.classList.add('light-mode');
  document.getElementById('themeButton').textContent = '🌙 تم تاریک';
}

// ==============================
// بازی حدس عدد
// ==============================

let secretNumber = Math.floor(Math.random() * 10) + 1;
let guessFinished = false;

function guessNumber() {
  if (guessFinished) {
    document.getElementById('guessResult').textContent =
      'برای بازی دوباره صفحه را تازه‌سازی کن.';
    return;
  }

  const input = document.getElementById('guessInput');
  const guess = Number(input.value);
  const result = document.getElementById('guessResult');

  if (!Number.isInteger(guess) || guess < 1 || guess > 10) {
    result.textContent = 'یک عدد بین ۱ تا ۱۰ وارد کن!';
    return;
  }

  if (guess === secretNumber) {
    result.textContent = '🎉 آفرین! ۱۰ امتیاز گرفتی!';
    addScore(10);
    guessFinished = true;
  } else if (guess < secretNumber) {
    result.textContent = 'عدد من بزرگ‌تره! دوباره امتحان کن.';
  } else {
    result.textContent = 'عدد من کوچک‌تره! دوباره امتحان کن.';
  }
}

// ==============================
// سنگ کاغذ قیچی
// ==============================

function playRPS(userChoice) {
  const choices = ['سنگ', 'کاغذ', 'قیچی'];
  const computer = choices[Math.floor(Math.random() * 3)];
  const result = document.getElementById('rpsResult');

  if (userChoice === computer) {
    result.textContent = `مساوی شد! انتخاب من: ${computer}`;
  } else if (
    (userChoice === 'سنگ' && computer === 'قیچی') ||
    (userChoice === 'کاغذ' && computer === 'سنگ') ||
    (userChoice === 'قیچی' && computer === 'کاغذ')
  ) {
    result.textContent = `بردی! انتخاب من: ${computer} | ۵ امتیاز گرفتی!`;
    addScore(5);
  } else {
    result.textContent = `این بار باختی! انتخاب من: ${computer}`;
  }
}

// ==============================
// پروفایل
// ==============================

function saveProfile() {
  const name = document.getElementById('nameInput').value.trim();
  const avatar = document.getElementById('avatarInput').value;

  if (name) {
    localStorage.setItem('mahyarName', name);
  }

  localStorage.setItem('mahyarAvatar', avatar);
  loadProfile();

  alert('پروفایل ذخیره شد!');
}

function loadProfile() {
  document.getElementById('profileName').textContent =
    localStorage.getItem('mahyarName') || 'مهیار';

  document.getElementById('avatar').textContent =
    localStorage.getItem('mahyarAvatar') || '😎';
}

// ==============================
// دستاوردها
// ==============================

const achievements = [
  { icon: '🌟', name: 'شروع ماجراجویی', points: 10 },
  { icon: '🔥', name: 'بازیکن حرفه‌ای', points: 50 },
  { icon: '👑', name: 'افسانه MahyarZone', points: 100 },
  { icon: '🚀', name: 'ستاره درخشان', points: 200 }
];

function updateAchievements() {
  const area = document.getElementById('achievementList');

  area.innerHTML = '';

  achievements.forEach(item => {
    const unlocked = score >= item.points;

    const card = document.createElement('div');
    card.className = 'achievement' + (unlocked ? ' unlocked' : '');

    card.innerHTML = `
      <span>${item.icon}</span>
      <h3>${item.name}</h3>
      <p>${unlocked ? '✅ باز شده' : '🔒 نیاز به ' + item.points + ' امتیاز'}</p>
    `;

    area.appendChild(card);
  });
}

// ==============================
// گردونه امتیاز
// ==============================

let spinning = false;

function spinWheel() {
  if (spinning) return;

  spinning = true;

  const wheel = document.getElementById('wheelGraphic');
  const button = document.getElementById('spinButton');
  const result = document.getElementById('wheelResult');

  const prizes = [5, 10, 15, 20, 25, 30];
  const prize = prizes[Math.floor(Math.random() * prizes.length)];

  wheel.style.transform =
    `rotate(${1800 + Math.random() * 360}deg)`;

  button.disabled = true;
  result.textContent = 'گردونه در حال چرخش است...';

  setTimeout(() => {
    addScore(prize);

    result.textContent =
      `🎉 تبریک! ${prize.toLocaleString('fa-IR')} امتیاز گرفتی!`;

    button.disabled = false;
    spinning = false;
  }, 2100);
}

// ==============================
// موزیک پلیر
// ==============================

let audioURL = null;

document.getElementById('musicFile').addEventListener('change', function () {
  const file = this.files[0];

  if (!file) return;

  const player = document.getElementById('audioPlayer');

  if (audioURL) {
    URL.revokeObjectURL(audioURL);
  }

  audioURL = URL.createObjectURL(file);
  player.src = audioURL;

  document.getElementById('musicStatus').textContent =
    `فایل انتخاب شد: ${file.name}`;
});

// ==============================
// چالش روزانه
// ==============================

function dailyChallenge() {
  const today = new Date().toDateString();
  const lastChallenge = localStorage.getItem('mahyarDaily');

  if (lastChallenge === today) {
    alert('چالش امروز را قبلاً انجام داده‌ای!');
    return;
  }

  localStorage.setItem('mahyarDaily', today);
  addScore(10);

  alert('آفرین! ۱۰ امتیاز گرفتی!');
}

// ==============================
// شروع برنامه
// ==============================

loadProfile();
updateScore();
