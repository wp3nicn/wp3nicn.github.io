const questions = [
  {
    q: "Kalau ican jadi matahari, nau jadi apa?",
    options: ["Bulan", "Bintang", "Alasan nau bersinar", "Angin malam"],
    correct: 2
  },
  {
    q: "Kenapa ican nggak bisa main petak umpet sama kamu?",
    options: ["Karena nau jago sembunyi", "Karena nau terlalu terang", "Karena ican nggak mau kehilangan nau", "Karena nau ninja"],
    correct: 2
  },
  {
    q: "Kalau ican hujan, nau mau jadi apa?",
    options: ["Payung", "Pelangi", "Kenangan yang nggak bisa dilupakan", "Orang yang nemenin ican terus"],
    correct: 3
  }
];

let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const startBtn = document.getElementById("startBtn");
const resultEl = document.getElementById("result");
const scoreMsg = document.getElementById("scoreMessage");
const waShare = document.getElementById("waShare");

// === Loading Screen Transition ===
window.addEventListener("load", () => {
  const loadingScreen = document.getElementById("loadingScreen");
  const mainContainer = document.getElementById("mainContainer");

  setTimeout(() => {
    loadingScreen.style.display = "none";
    mainContainer.classList.remove("hidden");
    setTimeout(() => {
      mainContainer.classList.add("visible");
    }, 50);
  }, 2500);
});

// === Start Game ===
startBtn.addEventListener("click", () => {
  startBtn.classList.add("hidden");
  optionsEl.classList.remove("hidden");
  loadQuestion();
  playMusic();
});

// === Load Pertanyaan ===
function loadQuestion() {
  if (current >= questions.length) {
    showResult();
    return;
  }

  // Transisi pertanyaan
  questionEl.classList.remove("show");
  optionsEl.classList.remove("show");

  setTimeout(() => {
    questionEl.textContent = questions[current].q;
    optionsEl.innerHTML = "";

    questions[current].options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.textContent = opt;
      btn.onclick = () => checkAnswer(i);
      optionsEl.appendChild(btn);
    });

    // Trigger efek animasi
    questionEl.classList.add("show");
    optionsEl.classList.add("show");
  }, 300);
}

// === Cek Jawaban ===
function checkAnswer(selected) {
  if (selected === questions[current].correct) {
    score++;
    alert("🔥 So Sweet Banget si Nauuu😙");
  } else {
    alert("😅 Ahh salahh nauu..");
  }
  current++;
  loadQuestion();
}

// === Tampilkan Hasil + WhatsApp Share ===
function showResult() {
  optionsEl.classList.add("hidden");
  resultEl.classList.remove("hidden");

  let message = "";
  if (score === questions.length) {
    message = "💘 Jago Ya Nauu Hhaha 😍";
  } else if (score >= 1) {
    message = `🔥 Jago si bisa bener ${score}/${questions.length} hhaha`;
  } else {
    message = "😅 Butuh les sih kayanya nauu salah semua gitu huu";
  }

  scoreMsg.textContent = message;

  const waText = encodeURIComponent(`Aku baru main Gombal Quest 💘 dan dapet skor ${score}/${questions.length}! Coba kamu juga ah:\n\nhttps://your-link.com`);
  waShare.href = `https://wa.me/6289653628995?text=Sayang icann`;
}

// === Restart Game ===
function restartGame() {
  current = 0;
  score = 0;
  resultEl.classList.add("hidden");
  startBtn.classList.remove("hidden");
  questionEl.textContent = "Siap digombalin? Klik tombol di bawah!";
}

// === Musik Otomatis ===
function playMusic() {
  const audio = document.getElementById("bgMusic");
  audio.volume = 0.5;
  audio.play().catch(() => {});
}

// === Love Jatuh Random ===
function spawnHearts() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 2 + Math.random() * 3 + "s";
  heart.textContent = "❤️";
  document.getElementById("hearts").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

setInterval(spawnHearts, 300);
