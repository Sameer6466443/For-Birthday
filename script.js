
/* =========================================
   FOR BANI — MAGICAL BIRTHDAY EXPERIENCE
   ========================================= */

const starsContainer = document.querySelector(".stars");
const petalsContainer = document.querySelector(".petals");

const homeSong = document.getElementById("homeSong");
const musicToggle = document.getElementById("musicToggle");
const vinylDisc = document.getElementById("vinylDisc");

const musicProgress = document.getElementById("musicProgress");
const currentTimeDisplay = document.getElementById("currentTime");
const durationDisplay = document.getElementById("duration");

// Actual uploaded song duration: approximately 3:01
const FALLBACK_DURATION = 180.9;


// =========================================
// 1. TIME FORMAT
// =========================================

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);

  return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

function getSongDuration() {
  if (
    homeSong &&
    Number.isFinite(homeSong.duration) &&
    homeSong.duration > 0
  ) {
    return homeSong.duration;
  }

  return FALLBACK_DURATION;
}


// =========================================
// 2. TWINKLING STARS
// =========================================

if (starsContainer) {
  for (let i = 0; i < 100; i++) {
    const star = document.createElement("span");

    star.style.cssText = `
      position:absolute;
      width:${Math.random() * 3 + 1}px;
      height:${Math.random() * 3 + 1}px;
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      background:white;
      border-radius:50%;
      opacity:${Math.random()};
      animation:twinkle ${2 + Math.random() * 4}s infinite ease-in-out;
    `;

    starsContainer.appendChild(star);
  }
}


// =========================================
// 3. SHOOTING STARS
// =========================================

function createShootingStar() {
  if (!starsContainer) return;

  const star = document.createElement("span");

  star.className = "shooting-star";

  star.style.cssText = `
    position:absolute;
    width:120px;
    height:2px;
    top:${Math.random() * 60}%;
    left:${Math.random() * 100}%;
    background:linear-gradient(90deg,transparent,#fff,#ffb6e6);
    box-shadow:0 0 12px #ffb6e6;
    transform:rotate(-35deg);
    animation:shoot 1.5s linear forwards;
  `;

  starsContainer.appendChild(star);

  setTimeout(() => star.remove(), 1600);
}

setInterval(createShootingStar, 2200);


// =========================================
// 4. REAL CSS FLOWERS AND ROSE PETALS
// NO EMOJIS
// =========================================

const flowerStyles = document.createElement("style");

flowerStyles.textContent = `

  .falling-flower {
    position:absolute;
    top:-70px;
    width:30px;
    height:30px;
    pointer-events:none;
    animation:flowerFall linear forwards;
    filter:drop-shadow(0 0 5px #ff91cf66);
  }

  .falling-flower .flower-petal {
    position:absolute;
    width:13px;
    height:18px;
    left:8px;
    top:1px;
    border-radius:80% 20% 75% 25%;
    transform-origin:50% 14px;
    background:linear-gradient(145deg,#ffd0eb,#f27ab9 65%,#b83b83);
    box-shadow:inset -2px -2px 4px #a8327044;
  }

  .falling-flower .flower-petal:nth-child(1) {
    transform:rotate(0deg) translateY(-4px);
  }

  .falling-flower .flower-petal:nth-child(2) {
    transform:rotate(72deg) translateY(-4px);
  }

  .falling-flower .flower-petal:nth-child(3) {
    transform:rotate(144deg) translateY(-4px);
  }

  .falling-flower .flower-petal:nth-child(4) {
    transform:rotate(216deg) translateY(-4px);
  }

  .falling-flower .flower-petal:nth-child(5) {
    transform:rotate(288deg) translateY(-4px);
  }

  .falling-flower .flower-center {
    position:absolute;
    width:8px;
    height:8px;
    left:11px;
    top:11px;
    border-radius:50%;
    background:radial-gradient(circle,#fff4b0,#e8a94c);
    box-shadow:0 0 7px #ffdd83;
  }

  .falling-rose {
    position:absolute;
    top:-35px;
    width:17px;
    height:24px;
    border-radius:85% 10% 85% 15%;
    background:linear-gradient(
      140deg,
      #ffd0e2 0%,
      #ed5c98 42%,
      #a91d57 100%
    );
    box-shadow:
      inset -3px -3px 5px #72133e55,
      0 0 8px #ff79b855;
    pointer-events:none;
    animation:roseFall linear forwards;
  }

  @keyframes flowerFall {
    0% {
      transform:translate3d(0,-5vh,0) rotate(0deg);
      opacity:0;
    }
    12% { opacity:.95; }
    50% {
      transform:translate3d(45px,50vh,0) rotate(180deg);
    }
    100% {
      transform:translate3d(-35px,110vh,0) rotate(450deg);
      opacity:0;
    }
  }

  @keyframes roseFall {
    0% {
      transform:translate3d(0,-5vh,0) rotate(0deg);
      opacity:0;
    }
    15% { opacity:.95; }
    100% {
      transform:translate3d(65px,110vh,0) rotate(650deg);
      opacity:0;
    }
  }

  @keyframes twinkle {
    0%,100% {
      opacity:.2;
      transform:scale(.7);
    }
    50% {
      opacity:1;
      transform:scale(1.5);
    }
  }

  @keyframes shoot {
    from {
      transform:translate(0,0) rotate(-35deg);
      opacity:1;
    }
    to {
      transform:translate(-300px,250px) rotate(-35deg);
      opacity:0;
    }
  }

`;

document.head.appendChild(flowerStyles);


// CREATE A FIVE-PETAL FLOWER

function createFlower() {
  if (!petalsContainer) return;

  const flower = document.createElement("div");

  flower.className = "falling-flower";

  for (let i = 0; i < 5; i++) {
    const petal = document.createElement("span");
    petal.className = "flower-petal";
    flower.appendChild(petal);
  }

  const center = document.createElement("span");
  center.className = "flower-center";
  flower.appendChild(center);

  const size = 20 + Math.random() * 15;

  flower.style.left = Math.random() * 100 + "%";
  flower.style.width = size + "px";
  flower.style.height = size + "px";
  flower.style.animationDuration = (9 + Math.random() * 7) + "s";

  petalsContainer.appendChild(flower);

  setTimeout(() => flower.remove(), 17000);
}


// CREATE A FALLING ROSE PETAL

function createRosePetal() {
  if (!petalsContainer) return;

  const rose = document.createElement("span");

  rose.className = "falling-rose";

  rose.style.left = Math.random() * 100 + "%";
  rose.style.animationDuration = (8 + Math.random() * 7) + "s";

  petalsContainer.appendChild(rose);

  setTimeout(() => rose.remove(), 16000);
}


// NATURAL FLOWER MIX

setInterval(createFlower, 1700);
setInterval(createRosePetal, 850);


// =========================================
// 5. MOUSE AND TOUCH FOLLOW GLOW
// =========================================

function moveGlow(x, y) {
  document.documentElement.style.setProperty(
    "--mouse-x",
    x + "px"
  );

  document.documentElement.style.setProperty(
    "--mouse-y",
    y + "px"
  );
}

document.addEventListener("mousemove", event => {
  moveGlow(event.clientX, event.clientY);
});

document.addEventListener("touchmove", event => {
  if (event.touches.length > 0) {
    moveGlow(
      event.touches[0].clientX,
      event.touches[0].clientY
    );
  }
}, { passive: true });


// =========================================
// 6. MUSIC PLAYER
// =========================================

function updateMusicDisplay() {
  if (!homeSong) return;

  const duration = getSongDuration();

  if (durationDisplay) {
    durationDisplay.textContent = formatTime(duration);
  }

  if (currentTimeDisplay) {
    currentTimeDisplay.textContent =
      formatTime(homeSong.currentTime);
  }

  if (musicProgress) {
    musicProgress.value =
      Math.min(100, (homeSong.currentTime / duration) * 100);
  }
}


// INITIAL DURATION DISPLAY

if (durationDisplay) {
  durationDisplay.textContent =
    formatTime(FALLBACK_DURATION);
}


// PLAY AND PAUSE

if (musicToggle && homeSong) {

  musicToggle.addEventListener("click", async () => {

    if (homeSong.paused) {

      try {
        await homeSong.play();
      } catch (error) {
        console.error("Music playback error:", error);
        alert("Unable to play the song. Please try again.");
      }

    } else {

      homeSong.pause();

    }

  });

}


// PLAY EVENT

if (homeSong) {

  homeSong.addEventListener("play", () => {

    if (musicToggle) {
      musicToggle.textContent = "Ⅱ";
      musicToggle.setAttribute("aria-label", "Pause music");
    }

    if (vinylDisc) {
      vinylDisc.classList.add("playing");
    }

  });


  homeSong.addEventListener("pause", () => {

    if (musicToggle) {
      musicToggle.textContent = "▶";
      musicToggle.setAttribute("aria-label", "Play music");
    }

    if (vinylDisc) {
      vinylDisc.classList.remove("playing");
    }

  });


  homeSong.addEventListener("timeupdate", updateMusicDisplay);

  homeSong.addEventListener("loadedmetadata", updateMusicDisplay);

  homeSong.addEventListener("durationchange", updateMusicDisplay);

  homeSong.addEventListener("loadeddata", updateMusicDisplay);

}


// SEEK THROUGH THE SONG

if (musicProgress && homeSong) {

  musicProgress.addEventListener("input", () => {

    const duration = getSongDuration();

    homeSong.currentTime =
      (Number(musicProgress.value) / 100) * duration;

    updateMusicDisplay();

  });

}


// =========================================
// 7. READY
// =========================================

console.log("For Bani — Magical Birthday World Ready ❤️");
