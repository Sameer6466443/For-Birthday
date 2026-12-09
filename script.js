
/* ==========================================
   FOR BIRTHDAY ❤️
   MAGICAL MUSIC AND FLORAL ANIMATIONS
========================================== */

const starsContainer = document.querySelector(".stars");
const petalsContainer = document.querySelector(".petals");

const homeSong = document.getElementById("homeSong");
const musicToggle = document.getElementById("musicToggle");
const vinylDisc = document.getElementById("vinylDisc");

const musicProgress = document.getElementById("musicProgress");
const currentTimeDisplay = document.getElementById("currentTime");
const durationDisplay = document.getElementById("duration");


// ==========================================
// 1. MUSIC PRELOADING
// ==========================================

if (homeSong) {
  homeSong.preload = "auto";
  homeSong.load();
}


// ==========================================
// 2. TIME FORMAT
// ==========================================

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);

  return minutes + ":" + String(remaining).padStart(2, "0");
}


// ==========================================
// 3. STARS
// ==========================================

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


// ==========================================
// 4. SHOOTING STARS
// ==========================================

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


// ==========================================
// 5. DREAMY FLOWER AND ROSE ANIMATIONS
// NO EMOJIS
// ==========================================

const floralCSS = document.createElement("style");

floralCSS.textContent = `

.falling-flower {
  position:absolute;
  top:-60px;
  width:32px;
  height:32px;
  pointer-events:none;
  filter:drop-shadow(0 0 8px #ff9acb88);
  animation:flowerDrift linear forwards;
}

.flower-petal {
  position:absolute;
  width:13px;
  height:19px;
  left:9px;
  top:0;
  border-radius:90% 90% 55% 55%;
  transform-origin:50% 16px;
  background:linear-gradient(
    145deg,
    #fff0fa,
    #ffadd7 55%,
    #d94c99
  );
}

.flower-petal:nth-child(1) {
  transform:rotate(0deg);
}

.flower-petal:nth-child(2) {
  transform:rotate(72deg);
}

.flower-petal:nth-child(3) {
  transform:rotate(144deg);
}

.flower-petal:nth-child(4) {
  transform:rotate(216deg);
}

.flower-petal:nth-child(5) {
  transform:rotate(288deg);
}

.flower-center {
  position:absolute;
  width:8px;
  height:8px;
  left:12px;
  top:12px;
  border-radius:50%;
  background:radial-gradient(circle,#fff9c8,#eab04d);
  box-shadow:0 0 8px #ffe6a0;
}


/* REALISTIC-STYLE LAYERED ROSE */

.falling-rose {
  position:absolute;
  top:-50px;
  width:30px;
  height:30px;
  pointer-events:none;
  filter:drop-shadow(0 0 9px #ff75aa88);
  animation:roseDrift linear forwards;
}

.rose-layer {
  position:absolute;
  inset:0;
  border-radius:50%;
  background:radial-gradient(
    circle at 38% 35%,
    #ffe0ed 0%,
    #ff91bc 30%,
    #e74689 65%,
    #9c174d 100%
  );
}

.rose-layer:nth-child(1) {
  transform:scale(.45);
}

.rose-layer:nth-child(2) {
  transform:scale(.72) rotate(55deg);
  clip-path:polygon(50% 0,100% 35%,85% 100%,15% 100%,0 35%);
}

.rose-layer:nth-child(3) {
  transform:scale(1) rotate(110deg);
  clip-path:polygon(50% 0,100% 35%,85% 100%,15% 100%,0 35%);
}


@keyframes flowerDrift {

  0% {
    transform:translate3d(0,-5vh,0) rotate(0deg) scale(.7);
    opacity:0;
  }

  15% {
    opacity:.95;
  }

  50% {
    transform:translate3d(55px,50vh,0) rotate(190deg) scale(1);
  }

  100% {
    transform:translate3d(-35px,110vh,0) rotate(450deg) scale(.8);
    opacity:0;
  }

}


@keyframes roseDrift {

  0% {
    transform:translate3d(0,-5vh,0) rotate(0deg);
    opacity:0;
  }

  15% {
    opacity:1;
  }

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

document.head.appendChild(floralCSS);


// ==========================================
// 6. CREATE SAKURA FLOWERS
// ==========================================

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

  flower.style.left = Math.random() * 100 + "%";

  flower.style.animationDuration =
    (10 + Math.random() * 6) + "s";

  petalsContainer.appendChild(flower);

  setTimeout(() => flower.remove(), 17000);
}


// ==========================================
// 7. CREATE LAYERED ROSE BLOSSOMS
// ==========================================

function createRose() {

  if (!petalsContainer) return;

  const rose = document.createElement("div");

  rose.className = "falling-rose";

  for (let i = 0; i < 3; i++) {

    const layer = document.createElement("span");

    layer.className = "rose-layer";

    rose.appendChild(layer);
  }

  rose.style.left = Math.random() * 100 + "%";

  rose.style.animationDuration =
    (9 + Math.random() * 7) + "s";

  petalsContainer.appendChild(rose);

  setTimeout(() => rose.remove(), 17000);
}


// GENTLE FLOWER FREQUENCY

setInterval(createFlower, 1900);
setInterval(createRose, 1400);


// ==========================================
// 8. MOUSE AND TOUCH GLOW
// ==========================================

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

}, { passive:true });


// ==========================================
// 9. MUSIC PLAYER DISPLAY
// ==========================================

function updateMusicDisplay() {

  if (!homeSong) return;

  const duration = homeSong.duration;

  if (Number.isFinite(duration) && duration > 0) {

    if (durationDisplay) {
      durationDisplay.textContent = formatTime(duration);
    }

    if (currentTimeDisplay) {
      currentTimeDisplay.textContent =
        formatTime(homeSong.currentTime);
    }

    if (musicProgress) {

      musicProgress.value =
        (homeSong.currentTime / duration) * 100;

    }

  }

}


// ==========================================
// 10. MUSIC PLAY AND PAUSE
// ==========================================

if (musicToggle && homeSong) {

  musicToggle.addEventListener("click", async () => {

    if (homeSong.paused) {

      try {

        await homeSong.play();

      } catch (error) {

        console.error("Music error:", error);

        alert("Music could not start. Please try again.");

      }

    } else {

      homeSong.pause();

    }

  });

}


// ==========================================
// 11. PLAYER BUTTON APPEARANCE
// ==========================================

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


// ==========================================
// 12. MUSIC SEEK BAR
// ==========================================

if (musicProgress && homeSong) {

  musicProgress.addEventListener("input", () => {

    if (
      Number.isFinite(homeSong.duration) &&
      homeSong.duration > 0
    ) {

      homeSong.currentTime =
        (Number(musicProgress.value) / 100) *
        homeSong.duration;

      updateMusicDisplay();

    }

  });

}


// ==========================================
// 13. WEBSITE READY
// ==========================================

console.log("For Birthday — Magical World Ready ❤️");
