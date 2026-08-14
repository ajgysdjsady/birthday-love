const startBtn = document.getElementById("startBtn");
const welcome = document.getElementById("welcome");
const mainSite = document.getElementById("mainSite");
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const musicText = document.getElementById("musicText");
const giftBtn = document.getElementById("giftBtn");
const surprise = document.getElementById("surprise");
const hearts = document.getElementById("hearts");

let musicPlaying = false;

function playMusic() {
  bgMusic.play()
    .then(() => {
      musicPlaying = true;
      musicBtn.textContent = "🔊";
      musicText.textContent = "Music On";
    })
    .catch(() => {
      musicPlaying = false;
      musicText.textContent = "Add music.mp3";
    });
}

startBtn.addEventListener("click", () => {
  welcome.classList.add("hidden");
  mainSite.classList.remove("hidden");
  playMusic();

  setTimeout(() => {
    document.getElementById("letter").scrollIntoView({ behavior: "smooth" });
  }, 300);
});

musicBtn.addEventListener("click", () => {
  if (musicPlaying) {
    bgMusic.pause();
    musicPlaying = false;
    musicBtn.textContent = "🎵";
    musicText.textContent = "Music Off";
  } else {
    playMusic();
  }
});

giftBtn.addEventListener("click", () => {
  surprise.classList.remove("hidden");
  giftBtn.classList.add("hidden");

  for (let i = 0; i < 30; i++) {
    createHeart(true);
  }

  surprise.scrollIntoView({ behavior: "smooth", block: "center" });
});

function createHeart(burst = false) {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.textContent = ["❤️", "💕", "💗", "✨", "🌸"][Math.floor(Math.random() * 5)];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 18) + "px";
  heart.style.animationDuration = (5 + Math.random() * 7) + "s";

  if (burst) {
    heart.style.bottom = "35%";
    heart.style.animationDuration = (2 + Math.random() * 2) + "s";
  }

  hearts.appendChild(heart);

  setTimeout(() => heart.remove(), 12000);
}

setInterval(() => createHeart(false), 900);
