
// ======================================
// ✨ FOR BANI — MAGICAL HOMEPAGE
// ======================================


// ELEMENTS
const starsContainer = document.querySelector(".stars");
const petalsContainer = document.querySelector(".petals");

const homeSong = document.getElementById("homeSong");
const musicToggle = document.getElementById("musicToggle");
const vinylDisc = document.getElementById("vinylDisc");

const musicProgress = document.getElementById("musicProgress");
const currentTimeDisplay = document.getElementById("currentTime");
const durationDisplay = document.getElementById("duration");


// ======================================
// ✨ 1. TWINKLING STARS
// ======================================

if (starsContainer) {
  for (let i = 0; i < 100; i++) {
    const star = document.createElement("span");

    star.style.cssText = `
      position: absolute;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      background: white;
      border-radius: 50%;
      opacity: ${Math.random()};
      animation: twinkle ${2 + Math.random() * 4}s infinite ease-in-out;
    `;

    starsContainer.appendChild(star);
  }
}


// ======================================
// 🌠 2. SHOOTING STARS
// ======================================

function createShootingStar() {
  if (!starsContainer) return;

  const star = document.createElement("span");

  star.className = "shooting-star";

  star.style.cssText = `
    position: absolute;
    width: 120px;
    height: 2px;
    top: ${Math.random() * 60}%;
    left: ${Math.random() * 100}%;
    background: linear-gradient(90deg, transparent, #fff, #ffb6e6);
    box-shadow: 0 0 12px #ffb6e6;
    transform: rotate(-35deg);
    animation: shoot 1.5s linear forwards;
  `;

  starsContainer.appendChild(star);

  setTimeout(() => star.remove(), 1600);
}

setInterval(createShootingStar, 2200);


// ======================================
// 🌸 3. FLOATING FLOWER PETALS
// ======================================

function createPetal() {
  if (!petalsContainer) return;

  const petal = document.createElement("span");

  petal.textContent = Math.random() > 0.5 ? "🌸" : "🌷";

  petal.style.cssText = `
    position: absolute;
    left: ${Math.random() * 100}%;
    top: -40px;
    font-size: ${14 + Math.random() * 18}px;
    opacity: ${0.4 + Math.random() * 0.5};
    animation: petalFall ${7 + Math.random() * 6}s linear forwards;
  `;

  petalsContainer.appendChild(petal);

  setTimeout(() => petal.remove(), 14000);
}

setInterval(createPetal, 900);


// ======================================
// ✨ 4. MOUSE AND TOUCH FOLLOW GLOW
// ======================================

function moveGlow(x, y) {
  document.documentElement.style.setProperty("--mouse-x", x + "px");
  document.documentElement.style.setProperty("--mouse-y", y + "px");
}

document.addEventListener("mousemove", (event) => {
  moveGlow(event.clientX, event.clientY);
});

document.addEventListener("touchmove", (event) => {
  if (event.touches.length > 0) {
    const touch = event.touches[0];
    moveGlow(touch.clientX, touch.clientY);
  }
}, { passive: true });


// ======================================
// 🎵 5. HOMEPAGE MUSIC PLAYER
// ======================================

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}


// PLAY / PAUSE BUTTON

if (musicToggle && homeSong) {

  musicToggle.addEventListener("click", async () => {

    if (homeSong.paused) {

      try {
        await homeSong.play();

        musicToggle.textContent = "Ⅱ";
        musicToggle.setAttribute("aria-label", "Pause music");

        if (vinylDisc) {
          vinylDisc.classList.add("playing");
        }

      } catch (error) {

        musicToggle.textContent = "▶";
        alert("Sorry, the song could not play. Please check the audio file.");

        console.error("Music playback error:", error);
      }

    } else {

      homeSong.pause();

      musicToggle.textContent = "▶";
      musicToggle.setAttribute("aria-label", "Play music");

      if (vinylDisc) {
        vinylDisc.classList.remove("playing");
      }

    }

  });

}


// UPDATE SONG PROGRESS

if (homeSong && musicProgress) {

  homeSong.addEventListener("timeupdate", () => {

    if (homeSong.duration) {

      musicProgress.value =
        (homeSong.currentTime / homeSong.duration) * 100;

      currentTimeDisplay.textContent =
        formatTime(homeSong.currentTime);

    }

  });


  homeSong.addEventListener("loadedmetadata", () => {

    durationDisplay.textContent =
      formatTime(homeSong.duration);

  });


  musicProgress.addEventListener("input", () => {

    if (homeSong.duration) {

      homeSong.currentTime =
        (Number(musicProgress.value) / 100) * homeSong.duration;

    }

  });

}


// KEEP PLAYER DISPLAY IN SYNC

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

}


// ======================================
// ✨ 6. ANIMATION STYLES
// ======================================

const animationStyles = document.createElement("style");

animationStyles.textContent = `

  @keyframes twinkle {
    0%, 100% {
      opacity: .2;
      transform: scale(.7);
    }

    50% {
      opacity: 1;
      transform: scale(1.5);
    }
  }

  @keyframes shoot {
    from {
      transform: translate(0, 0) rotate(-35deg);
      opacity: 1;
    }

    to {
      transform: translate(-300px, 250px) rotate(-35deg);
      opacity: 0;
    }
  }

  @keyframes petalFall {
    0% {
      transform: translateY(0) rotate(0deg);
    }

    100% {
      transform: translateY(110vh) translateX(100px) rotate(600deg);
    }
  }

`;

document.head.appendChild(animationStyles);


// ======================================
// ❤️ 7. HOMEPAGE READY
// ======================================

console.log("For Bani — Magical Homepage Loaded ❤️");
