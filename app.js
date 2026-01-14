/* ❗ ВСЕГДА СПРАШИВАЕМ ИМЯ */
localStorage.clear();

/* элементы */
const nameBox = document.getElementById("nameBox");
const nameInput = document.getElementById("nameInput");
const nameBtn = document.getElementById("nameBtn");

const text = document.getElementById("text");
const img = document.getElementById("memeImg");
const btn = document.getElementById("btn");
const code = document.getElementById("code");
const progressEl = document.getElementById("progress");

const screamer = document.getElementById("screamer");
const clickSound = document.getElementById("clickSound");
const screamSound = document.getElementById("screamSound");

let victimName = "";
let clicks = 0;
let progress = 0;

/* мемы без повторов */
const memes = [
  "https://i.imgflip.com/30b1gx.jpg",
  "https://i.imgflip.com/1ur9b0.jpg",
  "https://i.imgflip.com/26am.jpg",
  "https://i.imgflip.com/2wifvo.jpg",
  "https://i.imgflip.com/4t0m5.jpg"
];
memes.sort(() => Math.random() - 0.5);
let memeIndex = 0;

/* старт */
nameBtn.onclick = () => {
  victimName = nameInput.value.trim() || "друг";
  nameBox.style.display = "none";
  start();
};

function start() {
  text.innerHTML = `Почему ты сюда зашёл, ${victimName}?`;
}

const texts = [
  ":) Серьёзно?",
  "Ты уверен?",
  "Это плохая идея.",
  "Последний шанс.",
  `Всё, ${victimName}, поздно 😈`
];

btn.onclick = () => {
  clickSound.currentTime = 0;
  clickSound.play();

  img.src = memes[memeIndex];
  memeIndex = Math.min(memeIndex + 1, memes.length - 1);

  if (clicks < texts.length) {
    text.innerHTML = texts[clicks];
    clicks++;
  } else {
    hack();
  }
};

/* фейк-взлом */
function hack() {
  btn.style.display = "none";
  text.innerHTML = `Взлом устройства ${victimName}...`;
  code.classList.remove("hidden");
  progressEl.classList.remove("hidden");

  fakeCode();
  fakeProgress();

  setTimeout(showScreamer, 1200);
}

function fakeCode() {
  const chars = "01ABCDEF#$%@";
  const i = setInterval(() => {
    let line = "";
    for (let x = 0; x < 36; x++) {
      line += chars[Math.floor(Math.random() * chars.length)];
    }
    code.innerHTML += line + "<br>";
    code.scrollTop = code.scrollHeight;
  }, 80);

  setTimeout(() => clearInterval(i), 5000);
}

function fakeProgress() {
  const i = setInterval(() => {
    progress += Math.floor(Math.random() * 8) + 4;
    if (progress >= 100) {
      progress = 100;
      clearInterval(i);
      finish();
    }
    progressEl.innerHTML = `Взлом: ${progress}%`;
  }, 300);
}

function showScreamer() {
  screamer.classList.add("show");
  screamSound.currentTime = 0;
  screamSound.play();

  setTimeout(() => {
    screamer.classList.remove("show");
  }, 2000); // 2 секунды
}

function finish() {
  text.innerHTML = `😂 Ладно, ${victimName}, это шутка`;
  btn.style.display = "block";
  btn.innerText = "Закрыть";
  btn.onclick = () => location.reload();
}
