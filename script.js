
/* =========================================
   FOR BANI — MAGICAL BIRTHDAY EXPERIENCE
   COMPLETE VERSION
   + SUPABASE SECRET DOOR
   + GLOBAL FLOATING MUSIC PLAYER
   + REAL BEAT-REACTIVE MUSIC VISUALIZER
   ========================================= */

const starsContainer = document.querySelector(".stars");
const petalsContainer = document.querySelector(".petals");

const homeSong = document.getElementById("homeSong");
const musicToggle = document.getElementById("musicToggle");
const vinylDisc = document.getElementById("vinylDisc");

const musicProgress = document.getElementById("musicProgress");
const currentTimeDisplay = document.getElementById("currentTime");
const durationDisplay = document.getElementById("duration");

const FALLBACK_DURATION = 180.9;


// =========================================
// 1. CHROME LONG-PRESS MENU FIX
// =========================================

document.addEventListener("contextmenu", event => {
  event.preventDefault();
}, true);

const interactionFix = document.createElement("style");

interactionFix.textContent = `
  html, body {
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    user-select: none;
  }

  img, a, button, span, div {
    -webkit-touch-callout: none;
  }

  input, textarea {
    -webkit-user-select: text;
    user-select: text;
  }
`;

document.head.appendChild(interactionFix);


// =========================================
// 2. TIME FORMAT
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
// 3. TWINKLING STARS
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

    starsContainer?.appendChild(star);
  }
}


// =========================================
// 4. SHOOTING STARS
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
// 5. FLOWERS AND ROSE PETALS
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
    background:linear-gradient(140deg,#ffd0e2 0%,#ed5c98 42%,#a91d57 100%);
    box-shadow:inset -3px -3px 5px #72133e55,0 0 8px #ff79b855;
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


function createRosePetal() {
  if (!petalsContainer) return;

  const rose = document.createElement("span");
  rose.className = "falling-rose";

  rose.style.left = Math.random() * 100 + "%";
  rose.style.animationDuration = (8 + Math.random() * 7) + "s";

  petalsContainer.appendChild(rose);
  setTimeout(() => rose.remove(), 16000);
}

setInterval(createFlower, 1700);
setInterval(createRosePetal, 850);


// =========================================
// 6. TAP HEART EFFECT
// =========================================

const tapEffectStyles = document.createElement("style");

tapEffectStyles.textContent = `
  .tap-heart {
    position:fixed;
    z-index:99999;
    pointer-events:none;
    font-size:20px;
    line-height:1;
    user-select:none;
    will-change:transform,opacity;
    animation:heartBubble 1.15s ease-out forwards;
  }

  .tap-sparkle {
    position:fixed;
    z-index:99999;
    width:5px;
    height:5px;
    border-radius:50%;
    background:#fff0fb;
    box-shadow:0 0 8px #ff8ed4,0 0 15px #c88aff;
    pointer-events:none;
    animation:sparklePop .8s ease-out forwards;
  }

  @keyframes heartBubble {
    0% {
      opacity:0;
      transform:translate(-50%,-50%) scale(.2) rotate(-20deg);
    }
    20% {
      opacity:1;
      transform:translate(-50%,-65%) scale(1.25) rotate(10deg);
    }
    100% {
      opacity:0;
      transform:translate(
        calc(-50% + var(--drift)),
        calc(-50% - var(--rise))
      ) scale(.55) rotate(var(--rotation));
    }
  }

  @keyframes sparklePop {
    0% {
      opacity:0;
      transform:translate(-50%,-50%) scale(0);
    }
    30% {
      opacity:1;
      transform:translate(
        calc(-50% + var(--spark-x)),
        calc(-50% + var(--spark-y))
      ) scale(1.5);
    }
    100% {
      opacity:0;
      transform:translate(
        calc(-50% + var(--spark-x)),
        calc(-50% + var(--spark-y))
      ) scale(0);
    }
  }
`;

document.head.appendChild(tapEffectStyles);

let lastTapEffect = 0;

function createTapEffect(x, y) {
  const now = Date.now();

  if (now - lastTapEffect < 65) return;
  lastTapEffect = now;

  const hearts = ["♥", "♡", "❤", "💕"];
  const colors = ["#ff91c8", "#ffc1e2", "#d7a0ff", "#fff0fb"];

  for (let i = 0; i < 5; i++) {
    const heart = document.createElement("span");

    heart.className = "tap-heart";
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    const drift = (Math.random() - 0.5) * 110;
    const rise = 65 + Math.random() * 95;
    const rotation = (Math.random() - 0.5) * 65;

    heart.style.left = x + "px";
    heart.style.top = y + "px";
    heart.style.color = colors[Math.floor(Math.random() * colors.length)];
    heart.style.fontSize = (13 + Math.random() * 17) + "px";

    heart.style.setProperty("--drift", drift + "px");
    heart.style.setProperty("--rise", rise + "px");
    heart.style.setProperty("--rotation", rotation + "deg");

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1250);
  }

  for (let i = 0; i < 5; i++) {
    const sparkle = document.createElement("span");

    sparkle.className = "tap-sparkle";
    sparkle.style.left = x + "px";
    sparkle.style.top = y + "px";

    sparkle.style.setProperty(
      "--spark-x",
      (Math.random() - 0.5) * 85 + "px"
    );

    sparkle.style.setProperty(
      "--spark-y",
      (Math.random() - 0.5) * 85 + "px"
    );

    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 900);
  }
}


// =========================================
// 7. HEART EXPLOSION ON LONG PRESS
// =========================================

const longPressStyles = document.createElement("style");

longPressStyles.textContent = `
  .hold-heart-wrap {
    position:fixed;
    z-index:100000;
    width:76px;
    height:76px;
    display:grid;
    place-items:center;
    pointer-events:none;
    transform:translate(-50%,-50%);
  }

  .hold-heart-ring {
    position:absolute;
    inset:0;
    border:2px solid #ffc0e6;
    border-radius:50%;
    box-shadow:0 0 18px #ff8acb, inset 0 0 15px #e99aff55;
    animation:ringCharge .55s ease-out forwards;
  }

  .hold-heart-symbol {
    position:relative;
    font-size:42px;
    color:#ff8acb;
    text-shadow:0 0 8px #fff,0 0 18px #ff69b4,0 0 35px #c477ff;
    animation:heartCharge .55s ease-out forwards;
  }

  @keyframes ringCharge {
    0% {
      transform:scale(.15);
      opacity:0;
    }
    40% { opacity:1; }
    100% {
      transform:scale(1.15);
      opacity:.85;
    }
  }

  @keyframes heartCharge {
    0% {
      transform:scale(.2);
      opacity:.3;
    }
    65% {
      transform:scale(1.35);
      opacity:1;
    }
    100% {
      transform:scale(1.05);
      opacity:1;
    }
  }

  .burst-particle {
    position:fixed;
    z-index:100001;
    pointer-events:none;
    user-select:none;
    line-height:1;
    transform:translate(-50%,-50%);
    animation:heartBurst .85s cubic-bezier(.15,.7,.25,1) forwards;
    will-change:transform,opacity;
  }

  @keyframes heartBurst {
    0% {
      opacity:1;
      transform:translate(-50%,-50%) scale(.2) rotate(0deg);
    }
    70% { opacity:1; }
    100% {
      opacity:0;
      transform:translate(
        calc(-50% + var(--burst-x)),
        calc(-50% + var(--burst-y))
      ) scale(.25) rotate(var(--burst-rotation));
    }
  }
`;

document.head.appendChild(longPressStyles);

const LONG_PRESS_DELAY = 550;
const LONG_PRESS_MOVE_LIMIT = 18;

let activePointer = null;
let longPressTimer = null;
let holdElement = null;
let longPressTriggered = false;


function showChargingHeart(x, y) {
  const wrap = document.createElement("div");
  wrap.className = "hold-heart-wrap";

  wrap.style.left = x + "px";
  wrap.style.top = y + "px";

  const ring = document.createElement("span");
  ring.className = "hold-heart-ring";

  const heart = document.createElement("span");
  heart.className = "hold-heart-symbol";
  heart.textContent = "♥";

  wrap.appendChild(ring);
  wrap.appendChild(heart);

  document.body.appendChild(wrap);
  holdElement = wrap;
}


function removeChargingHeart() {
  if (holdElement) {
    holdElement.remove();
    holdElement = null;
  }
}


function createHeartExplosion(x, y) {
  const particles = [
    "♥", "♡", "❤", "💕",
    "✦", "✧", "✨", "♥",
    "♡", "✦", "❤", "✧",
    "💕", "♥", "✨", "♡",
    "✦", "❤"
  ];

  const colors = [
    "#ff80bd", "#ffc3e5", "#d8a2ff",
    "#fff0fa", "#ffb6d9"
  ];

  for (let i = 0; i < particles.length; i++) {
    const particle = document.createElement("span");

    particle.className = "burst-particle";
    particle.textContent = particles[i];

    const angle = (Math.PI * 2 * i) / particles.length;
    const distance = 65 + Math.random() * 100;

    particle.style.left = x + "px";
    particle.style.top = y + "px";
    particle.style.color = colors[Math.floor(Math.random() * colors.length)];
    particle.style.fontSize = (12 + Math.random() * 19) + "px";

    particle.style.setProperty("--burst-x", Math.cos(angle) * distance + "px");
    particle.style.setProperty("--burst-y", Math.sin(angle) * distance + "px");

    particle.style.setProperty(
      "--burst-rotation",
      (Math.random() * 180 - 90) + "deg"
    );

    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 950);
  }

  const flash = document.createElement("span");
  flash.className = "tap-sparkle";
  flash.style.width = "15px";
  flash.style.height = "15px";
  flash.style.left = x + "px";
  flash.style.top = y + "px";

  document.body.appendChild(flash);
  setTimeout(() => flash.remove(), 900);
}


function clearLongPress() {
  if (longPressTimer !== null) {
    clearTimeout(longPressTimer);
    longPressTimer = null;
  }
}


function startLongPress(event) {
  if (event.pointerType === "mouse" && event.button !== 0) {
    return;
  }

  // Keep text fields and music controls usable.
  if (event.target.closest("input, textarea, #globalMusicPlayer")) return;

  activePointer = {
    id: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    x: event.clientX,
    y: event.clientY
  };

  longPressTriggered = false;
  clearLongPress();

  longPressTimer = setTimeout(() => {
    if (!activePointer) return;

    longPressTriggered = true;

    showChargingHeart(
      activePointer.x,
      activePointer.y
    );
  }, LONG_PRESS_DELAY);
}


function moveLongPress(event) {
  if (!activePointer || event.pointerId !== activePointer.id) {
    return;
  }

  const distance = Math.hypot(
    event.clientX - activePointer.startX,
    event.clientY - activePointer.startY
  );

  if (distance > LONG_PRESS_MOVE_LIMIT) {
    clearLongPress();
    removeChargingHeart();

    activePointer = null;
    longPressTriggered = false;
    return;
  }

  activePointer.x = event.clientX;
  activePointer.y = event.clientY;
}


function finishLongPress(event) {
  if (!activePointer || event.pointerId !== activePointer.id) {
    return;
  }

  clearLongPress();

  const x = event.clientX;
  const y = event.clientY;

  if (longPressTriggered) {
    removeChargingHeart();
    createHeartExplosion(x, y);
  } else {
    createTapEffect(x, y);
  }

  activePointer = null;
  longPressTriggered = false;
}


function cancelLongPress(event) {
  if (activePointer && event.pointerId === activePointer.id) {
    clearLongPress();
    removeChargingHeart();

    activePointer = null;
    longPressTriggered = false;
  }
}

document.addEventListener("pointerdown", startLongPress, {
  passive: true
});

document.addEventListener("pointermove", moveLongPress, {
  passive: true
});

document.addEventListener("pointerup", finishLongPress, {
  passive: true
});

document.addEventListener("pointercancel", cancelLongPress, {
  passive: true
});


// =========================================
// 8. MAGICAL STAR TRAIL
// =========================================

const starTrailStyles = document.createElement("style");

starTrailStyles.textContent = `
  .magic-trail-star {
    position:fixed;
    z-index:99998;
    pointer-events:none;
    width:7px;
    height:7px;
    border-radius:50%;
    background:var(--trail-color);
    box-shadow:
      0 0 6px var(--trail-color),
      0 0 14px var(--trail-color);
    transform:translate(-50%,-50%);
    animation:trailFade 850ms ease-out forwards;
    will-change:transform,opacity;
  }

  .magic-trail-star::before {
    content:"✦";
    position:absolute;
    left:50%;
    top:50%;
    font-size:13px;
    color:var(--trail-color);
    transform:translate(-50%,-50%);
    text-shadow:0 0 8px var(--trail-color);
  }

  @keyframes trailFade {
    0% {
      opacity:1;
      transform:translate(-50%,-50%) scale(1.2) rotate(0deg);
    }
    100% {
      opacity:0;
      transform:translate(
        calc(-50% + var(--trail-drift)),
        calc(-50% - 25px)
      ) scale(0) rotate(100deg);
    }
  }
`;

document.head.appendChild(starTrailStyles);

const trailColors = [
  "#ff9ed6", "#d8a5ff", "#ffffff",
  "#ffc6e8", "#bba2ff"
];

let lastTrailTime = 0;

function createMagicTrail(x, y, force = false) {
  const now = Date.now();

  if (!force && now - lastTrailTime < 24) return;
  lastTrailTime = now;

  const star = document.createElement("span");
  star.className = "magic-trail-star";

  star.style.left = x + "px";
  star.style.top = y + "px";

  star.style.setProperty(
    "--trail-color",
    trailColors[Math.floor(Math.random() * trailColors.length)]
  );

  star.style.setProperty(
    "--trail-drift",
    (Math.random() - 0.5) * 45 + "px"
  );

  document.body.appendChild(star);
  setTimeout(() => star.remove(), 900);
}


// Desktop mouse trail
document.addEventListener("pointermove", event => {
  if (event.pointerType === "touch") return;

  createMagicTrail(event.clientX, event.clientY);
}, { passive: true });


// Mobile touch trail
document.addEventListener("touchstart", event => {
  for (const touch of event.changedTouches) {
    createMagicTrail(touch.clientX, touch.clientY, true);
  }
}, { passive: true });

document.addEventListener("touchmove", event => {
  for (const touch of event.changedTouches) {
    createMagicTrail(touch.clientX, touch.clientY);
  }
}, { passive: true });


// =========================================
// 9. MOUSE AND TOUCH FOLLOW GLOW
// =========================================

function moveGlow(x, y) {
  document.documentElement.style.setProperty("--mouse-x", x + "px");
  document.documentElement.style.setProperty("--mouse-y", y + "px");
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
// 10. MUSIC PLAYER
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

if (durationDisplay) {
  durationDisplay.textContent = formatTime(FALLBACK_DURATION);
}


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


if (musicProgress && homeSong) {
  musicProgress.addEventListener("input", () => {
    const duration = getSongDuration();

    homeSong.currentTime =
      (Number(musicProgress.value) / 100) * duration;

    updateMusicDisplay();
  });
}


// =========================================
// 11. GLOBAL FLOATING MUSIC PLAYER
// =========================================

let globalMusicPlayer = null;
let globalMusicButton = null;
let globalMusicStatus = null;
let musicBars = null;

if (homeSong && !document.getElementById("globalMusicPlayer")) {

  const globalMusicStyles = document.createElement("style");

  globalMusicStyles.textContent = `
    #globalMusicPlayer {
      position:fixed;
      right:16px;
      bottom:calc(18px + env(safe-area-inset-bottom));
      z-index:99990;
      display:flex;
      align-items:center;
      gap:11px;
      padding:10px 15px;
      border:1px solid rgba(225,174,255,.35);
      border-radius:50px;
      background:rgba(22,10,42,.90);
      backdrop-filter:blur(16px);
      -webkit-backdrop-filter:blur(16px);
      box-shadow:0 0 25px rgba(174,93,255,.25);
      color:#fff;
      font-family:inherit;
      max-width:calc(100vw - 32px);
    }

    #globalMusicPlayer button {
      border:none;
      cursor:pointer;
      color:white;
      background:linear-gradient(135deg,#bd72ff,#f18acb);
      border-radius:50%;
      width:39px;
      height:39px;
      font-size:17px;
      flex-shrink:0;
      box-shadow:0 0 14px rgba(213,126,255,.4);
      -webkit-tap-highlight-color:transparent;
    }

    #globalMusicPlayer .music-info {
      min-width:0;
    }

    #globalMusicPlayer .music-title {
      font-size:12px;
      font-weight:700;
      letter-spacing:.3px;
      white-space:nowrap;
    }

    #globalMusicPlayer .music-status {
      font-size:10px;
      color:#d8b8f5;
      margin-top:3px;
    }

    #globalMusicPlayer .music-bars {
      display:flex;
      align-items:center;
      justify-content:center;
      gap:3px;
      height:26px;
      min-width:36px;
    }

    #globalMusicPlayer .music-bars span {
      display:block;
      width:3px;
      height:4px;
      min-height:4px;
      border-radius:10px;
      background:linear-gradient(
        to top,
        #ff72c6,
        #c99aff,
        #ffffff
      );
      box-shadow:0 0 8px rgba(220,145,255,.8);
      transition:height 65ms linear;
    }

    #globalMusicPlayer.music-playing .music-bars span {
      box-shadow:
        0 0 7px rgba(255,114,198,.9),
        0 0 12px rgba(201,154,255,.6);
    }

    @media(max-width:480px) {
      #globalMusicPlayer {
        right:10px;
        bottom:calc(12px + env(safe-area-inset-bottom));
        padding:8px 12px;
        gap:9px;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      #globalMusicPlayer .music-bars span {
        transition:none;
      }
    }
  `;

  document.head.appendChild(globalMusicStyles);

  globalMusicPlayer = document.createElement("div");
  globalMusicPlayer.id = "globalMusicPlayer";

  globalMusicButton = document.createElement("button");
  globalMusicButton.type = "button";
  globalMusicButton.id = "globalMusicToggle";
  globalMusicButton.setAttribute("aria-label", "Play music");

  const musicInfo = document.createElement("div");
  musicInfo.className = "music-info";

  const musicTitle = document.createElement("div");
  musicTitle.className = "music-title";
  musicTitle.textContent = "A little melody ♡";

  globalMusicStatus = document.createElement("div");
  globalMusicStatus.className = "music-status";
  globalMusicStatus.id = "globalMusicStatus";
  globalMusicStatus.textContent = "Music paused";

  musicBars = document.createElement("div");
  musicBars.className = "music-bars";
  musicBars.setAttribute("aria-hidden", "true");

  // Create five visualizer bars.
  for (let i = 0; i < 5; i++) {
    musicBars.appendChild(document.createElement("span"));
  }

  musicInfo.appendChild(musicTitle);
  musicInfo.appendChild(globalMusicStatus);

  globalMusicPlayer.appendChild(globalMusicButton);
  globalMusicPlayer.appendChild(musicInfo);
  globalMusicPlayer.appendChild(musicBars);

  document.body.appendChild(globalMusicPlayer);

  function updateGlobalMusicPlayer() {
    const playing = !homeSong.paused && !homeSong.ended;

    globalMusicPlayer.classList.toggle("music-playing", playing);

    globalMusicButton.textContent = playing ? "Ⅱ" : "▶";

    globalMusicButton.setAttribute(
      "aria-label",
      playing ? "Pause music" : "Play music"
    );

    globalMusicStatus.textContent = playing
      ? "Now playing ♡"
      : "Music paused";
  }

  globalMusicButton.addEventListener("click", async () => {
    if (homeSong.paused) {
      try {
        await homeSong.play();
      } catch (error) {
        console.error("Global music playback error:", error);
        globalMusicStatus.textContent = "Tap again to play ♡";
      }
    } else {
      homeSong.pause();
    }

    updateGlobalMusicPlayer();
  });

  homeSong.addEventListener("play", updateGlobalMusicPlayer);
  homeSong.addEventListener("pause", updateGlobalMusicPlayer);
  homeSong.addEventListener("ended", updateGlobalMusicPlayer);

  updateGlobalMusicPlayer();
}


// =========================================
// 12. REAL MUSIC VISUALIZER
// ACTUAL AUDIO FREQUENCY REACTION
// =========================================

let birthdayAudioContext = null;
let birthdayAnalyser = null;
let birthdayAudioSource = null;
let birthdayFrequencyData = null;
let birthdayVisualizerFrame = null;
let birthdayVisualizerReady = false;


// Prepare the analyser only once.
function setupBirthdayVisualizer() {
  if (birthdayVisualizerReady) return true;

  if (!homeSong || !musicBars) return false;

  try {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
      console.warn("Audio visualizer is not supported.");
      return false;
    }

    birthdayAudioContext = new AudioContextClass();

    birthdayAnalyser = birthdayAudioContext.createAnalyser();

    birthdayAnalyser.fftSize = 128;
    birthdayAnalyser.smoothingTimeConstant = 0.72;

    birthdayAudioSource =
      birthdayAudioContext.createMediaElementSource(homeSong);

    birthdayAudioSource.connect(birthdayAnalyser);

    birthdayAnalyser.connect(
      birthdayAudioContext.destination
    );

    birthdayFrequencyData = new Uint8Array(
      birthdayAnalyser.frequencyBinCount
    );

    birthdayVisualizerReady = true;

    return true;

  } catch (error) {
    console.error("Visualizer setup error:", error);
    return false;
  }
}


// Reset bars when music stops.
function resetBirthdayVisualizer() {
  if (birthdayVisualizerFrame !== null) {
    cancelAnimationFrame(birthdayVisualizerFrame);
    birthdayVisualizerFrame = null;
  }

  if (musicBars) {
    const bars = musicBars.querySelectorAll("span");

    bars.forEach(bar => {
      bar.style.height = "4px";
    });
  }

  if (globalMusicPlayer) {
    globalMusicPlayer.classList.remove("music-playing");
  }
}


// Animate the bars according to actual frequencies.
function animateBirthdayVisualizer() {
  if (
    !birthdayVisualizerReady ||
    !birthdayAnalyser ||
    !birthdayFrequencyData ||
    homeSong.paused ||
    homeSong.ended
  ) {
    resetBirthdayVisualizer();
    return;
  }

  birthdayAnalyser.getByteFrequencyData(
    birthdayFrequencyData
  );

  const bars = musicBars.querySelectorAll("span");

  bars.forEach((bar, index) => {
    const frequencyIndex = Math.min(
      2 + index * 3,
      birthdayFrequencyData.length - 1
    );

    const intensity =
      birthdayFrequencyData[frequencyIndex] / 255;

    const barHeight = 4 + intensity * 22;

    bar.style.height = `${barHeight}px`;
  });

  birthdayVisualizerFrame = requestAnimationFrame(
    animateBirthdayVisualizer
  );
}


// Start the visualizer.
async function startBirthdayVisualizer() {
  if (!setupBirthdayVisualizer()) return;

  try {
    if (birthdayAudioContext.state === "suspended") {
      await birthdayAudioContext.resume();
    }

    if (homeSong.paused || homeSong.ended) return;

    if (birthdayVisualizerFrame !== null) {
      cancelAnimationFrame(birthdayVisualizerFrame);
    }

    if (globalMusicPlayer) {
      globalMusicPlayer.classList.add("music-playing");
    }

    birthdayVisualizerFrame = requestAnimationFrame(
      animateBirthdayVisualizer
    );

  } catch (error) {
    console.error("Visualizer start error:", error);
  }
}


// Initialize the audio analyser from a user interaction.
function prepareBirthdayAudio() {
  if (!homeSong) return;

  if (!setupBirthdayVisualizer()) return;

  if (
    birthdayAudioContext &&
    birthdayAudioContext.state === "suspended"
  ) {
    birthdayAudioContext.resume().catch(error => {
      console.warn("Audio context resume error:", error);
    });
  }
}


// Initialize before the existing music buttons start playback.
if (musicToggle) {
  musicToggle.addEventListener(
    "click",
    prepareBirthdayAudio,
    true
  );
}

if (globalMusicButton) {
  globalMusicButton.addEventListener(
    "click",
    prepareBirthdayAudio,
    true
  );
}


// Handle music playback from any other existing control.
if (homeSong) {
  homeSong.addEventListener("play", () => {
    startBirthdayVisualizer();
  });

  homeSong.addEventListener("pause", () => {
    resetBirthdayVisualizer();
  });

  homeSong.addEventListener("ended", () => {
    resetBirthdayVisualizer();
  });
}


// Resume the visualizer when returning to the tab.
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && homeSong && !homeSong.paused) {
    startBirthdayVisualizer();
  }
});


// =========================================
// 13. SUPABASE SECRET DOOR CONNECTION
// =========================================

const BIRTHDAY_SUPABASE_URL =
  "https://dfhitwpjwdhzevraftut.supabase.co";

const BIRTHDAY_SUPABASE_KEY =
  "sb_publishable_w2LeDdIMeq_I-VG8ALR_bQ_ryH7whbb";

const BIRTHDAY_FUNCTION_URL =
  BIRTHDAY_SUPABASE_URL + "/functions/v1/quick-responder";


const birthdayHomepage = document.getElementById("homepage");
const birthdayLoginPage = document.getElementById("loginPage");
const birthdayPrivatePage = document.getElementById("privatePage");

const birthdayEnterButton = document.getElementById("enterButton");
const birthdayBackButton = document.getElementById("backHomeButton");
const birthdayLoginForm = document.getElementById("loginForm");

const birthdayPasswordInput =
  document.getElementById("secretPassword");

const birthdayLoginMessage =
  document.getElementById("loginMessage");

const birthdayUnlockButton =
  document.getElementById("unlockButton");

const birthdaySecretDoor =
  document.getElementById("secretDoor");

const birthdayLogoutButton =
  document.getElementById("logoutButton");

const birthdayExploreButton =
  document.getElementById("exploreButton");

const birthdayPrivateNote =
  document.querySelector(".private-note");

const BIRTHDAY_SESSION_KEY = "bani_birthday_session";


// PAGE NAVIGATION

function showBirthdayPage(page) {
  if (birthdayHomepage) {
    birthdayHomepage.hidden = page !== "home";
  }

  if (birthdayLoginPage) {
    birthdayLoginPage.hidden = page !== "login";
  }

  if (birthdayPrivatePage) {
    birthdayPrivatePage.hidden = page !== "private";
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// OPEN SECRET DOOR SCREEN

if (birthdayEnterButton) {
  birthdayEnterButton.addEventListener("click", () => {

    // Music intentionally continues playing.

    if (birthdayLoginMessage) {
      birthdayLoginMessage.textContent = "";
    }

    if (birthdayPasswordInput) {
      birthdayPasswordInput.value = "";
    }

    showBirthdayPage("login");
  });
}


// RETURN TO HOMEPAGE

if (birthdayBackButton) {
  birthdayBackButton.addEventListener("click", () => {
    showBirthdayPage("home");
  });
}


// AUTOMATIC UPPERCASE INPUT

if (birthdayPasswordInput) {
  birthdayPasswordInput.addEventListener("input", () => {
    const start = birthdayPasswordInput.selectionStart;
    const end = birthdayPasswordInput.selectionEnd;

    birthdayPasswordInput.value =
      birthdayPasswordInput.value.toUpperCase();

    birthdayPasswordInput.setSelectionRange(start, end);
  });
}


// SUPABASE REQUEST

async function birthdayGateRequest(data) {
  const response = await fetch(BIRTHDAY_FUNCTION_URL, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      "apikey": BIRTHDAY_SUPABASE_KEY,
      "Authorization": "Bearer " + BIRTHDAY_SUPABASE_KEY
    },

    body: JSON.stringify(data)
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.error || "Something went wrong."
    );
  }

  return result;
}


// DOOR UNLOCK ANIMATION

function openBirthdayDoor() {
  const doorFrame =
    birthdaySecretDoor?.querySelector(".door-frame");

  if (doorFrame) {
    doorFrame.style.transition =
      "transform 1.2s ease, opacity 1.2s ease";

    doorFrame.style.transform = "rotateY(-100deg)";
    doorFrame.style.opacity = "0.2";
  }

  setTimeout(() => {
    showBirthdayPage("private");

    if (doorFrame) {
      doorFrame.style.transition = "";
      doorFrame.style.transform = "";
      doorFrame.style.opacity = "";
    }
  }, 1200);
}


// PASSWORD LOGIN

if (birthdayLoginForm) {
  birthdayLoginForm.addEventListener("submit", async event => {
    event.preventDefault();

    const password =
      birthdayPasswordInput.value.trim().toUpperCase();

    if (!password) {
      birthdayLoginMessage.textContent =
        "Please enter your secret star code.";
      return;
    }

    birthdayUnlockButton.disabled = true;
    birthdayUnlockButton.textContent =
      "Unlocking your world... ✨";

    birthdayLoginMessage.textContent =
      "Checking your secret code...";

    try {
      const result = await birthdayGateRequest({
        action: "login",
        password: password
      });

      if (!result.success || !result.token) {
        throw new Error("Unable to unlock the door.");
      }

      sessionStorage.setItem(
        BIRTHDAY_SESSION_KEY,
        result.token
      );

      birthdayLoginMessage.textContent =
        "The magic is beginning... ♡";

      openBirthdayDoor();

    } catch (error) {
      console.error("Birthday login error:", error);

      birthdayLoginMessage.textContent =
        error.message === "Failed to fetch"
          ? "Connection problem. Please try again."
          : error.message;

    } finally {
      birthdayUnlockButton.disabled = false;
      birthdayUnlockButton.textContent =
        "Unlock My Little World ♡";
    }
  });
}


// VERIFY EXISTING SESSION

async function checkBirthdaySession() {
  const token = sessionStorage.getItem(
    BIRTHDAY_SESSION_KEY
  );

  if (!token) return;

  try {
    const result = await birthdayGateRequest({
      action: "verify",
      token: token
    });

    if (result.authorized) {
      showBirthdayPage("private");
    } else {
      sessionStorage.removeItem(BIRTHDAY_SESSION_KEY);
      showBirthdayPage("home");
    }

  } catch (error) {
    console.error("Session verification error:", error);

    sessionStorage.removeItem(BIRTHDAY_SESSION_KEY);
    showBirthdayPage("home");
  }
}


// LOCK THE PRIVATE WORLD

if (birthdayLogoutButton) {
  birthdayLogoutButton.addEventListener("click", () => {
    sessionStorage.removeItem(BIRTHDAY_SESSION_KEY);
    showBirthdayPage("home");
  });
}


// =========================================
// 14. CAKE CUTTING CELEBRATION
// =========================================

const cakeExperience = document.getElementById("cakeExperience");
const cakeStartButton = document.getElementById("cakeStartButton");
const cakeReplayButton = document.getElementById("cakeReplayButton");
const cakeBackButton = document.getElementById("cakeBackButton");
const cakeStage = document.getElementById("cakeStage");
const cakeSong = document.getElementById("cakeSong");
const cakeVolume = document.getElementById("cakeVolume");
const cakeStatus = document.getElementById("cakeStatus");
const cakeIntro = document.getElementById("cakeIntro");
const cakeCelebrationMessage =
  document.getElementById("cakeCelebrationMessage");

let cakeCutTimer = null;
let cakeApplauseTimer = null;
let cakeConfettiTimer = null;
let applauseContext = null;
let applauseNodes = [];
let cakeRunId = 0;

function stopCakeApplause() {
  if (cakeApplauseTimer) {
    clearTimeout(cakeApplauseTimer);
    cakeApplauseTimer = null;
  }
  applauseNodes.forEach(node => {
    try { node.stop?.(); } catch (_) {}
    try { node.disconnect?.(); } catch (_) {}
  });
  applauseNodes = [];
}

function playGeneratedApplause() {
  // A short layered clap-like sound is synthesized locally in the browser.
  // It does not require an external audio file or a network request.
  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    cakeStatus.textContent =
      "The celebration is complete — enjoy the confetti! ♡";
    return;
  }

  try {
    applauseContext = applauseContext || new AudioContextClass();
    if (applauseContext.state === "suspended") {
      applauseContext.resume();
    }

    const ctx = applauseContext;
    const master = ctx.createGain();
    master.gain.value = Number(cakeVolume?.value || 0.8) * 0.48;
    master.connect(ctx.destination);

    const duration = 5;
    const now = ctx.currentTime;
    const sampleRate = ctx.sampleRate;
    const buffer = ctx.createBuffer(1, sampleRate, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) *
        (0.65 + Math.random() * 0.35);
    }

    // Many short, filtered noise transients create a soft applause texture.
    for (let i = 0; i < 105; i++) {
      const start = now + Math.random() * 4.65;
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 900 + Math.random() * 1900;
      filter.Q.value = 0.7 + Math.random() * 1.3;
      const gain = ctx.createGain();
      const level = (0.025 + Math.random() * 0.065) *
        (0.7 + 0.3 * Math.sin((start - now) / duration * Math.PI));
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(level, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.075);
      source.connect(filter);
      filter.connect(gain);
      gain.connect(master);
      source.start(start);
      source.stop(start + 0.08);
      applauseNodes.push(source, filter, gain);
    }

    master.gain.setValueAtTime(
      Number(cakeVolume?.value || 0.8) * 0.48, now
    );
    master.gain.setValueAtTime(
      Number(cakeVolume?.value || 0.8) * 0.48, now + 4.25
    );
    master.gain.linearRampToValueAtTime(0.0001, now + duration);
    applauseNodes.push(master);
    cakeApplauseTimer = setTimeout(() => {
      stopCakeApplause();
      cakeStatus.textContent = "A little moment, just for Bani. ♡";
    }, 5300);
  } catch (error) {
    console.warn("Applause effect could not start:", error);
  }
}

function launchCakeConfetti() {
  const colors = ["#ffacd8", "#f8d98b", "#c9a4ff", "#ffffff", "#ff82b8"];
  for (let i = 0; i < 75; i++) {
    const piece = document.createElement("span");
    piece.className = "cake-confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty("--fall-time", (2.2 + Math.random() * 2.2) + "s");
    piece.style.setProperty("--drift", (Math.random() * 180 - 90) + "px");
    piece.style.animationDelay = (Math.random() * 0.8) + "s";
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 5600);
  }
}

function resetCakeExperience() {
  cakeRunId++;
  clearTimeout(cakeCutTimer);
  clearTimeout(cakeConfettiTimer);
  stopCakeApplause();
  if (cakeSong) {
    cakeSong.pause();
    cakeSong.currentTime = 0;
  }
  cakeStage?.classList.remove("cutting", "celebrating");
  cakeCelebrationMessage?.classList.remove("show");
  if (cakeStartButton) cakeStartButton.hidden = false;
  if (cakeReplayButton) cakeReplayButton.hidden = true;
  if (cakeStatus) cakeStatus.textContent = "Tap once when you're ready.";
  if (cakeIntro) cakeIntro.textContent = "Let's make this moment special, Bani.";
}

async function startCakeCelebration() {
  if (!cakeSong || !cakeStage) return;
  resetCakeExperience();
  const run = cakeRunId;
  if (homeSong && !homeSong.paused) {
    homeSong.pause();
    if (musicToggle) musicToggle.textContent = "▶";
    vinylDisc?.classList.remove("playing");
  }

  cakeSong.volume = Number(cakeVolume?.value || 0.8);
  cakeStartButton.hidden = true;
  cakeStatus.textContent = "The music is beginning… ♡";
  cakeIntro.textContent = "A little birthday moment, made just for you.";

  try {
    await cakeSong.play();
  } catch (error) {
    cakeStatus.textContent =
      "Tap play again — your browser blocked the audio.";
    cakeStartButton.hidden = false;
    return;
  }

  cakeCutTimer = setTimeout(() => {
    if (run !== cakeRunId) return;
    cakeStage.classList.add("cutting");
    cakeStatus.textContent = "The cake is being cut…";
  }, 7600);

  cakeSong.onended = () => {
    if (run !== cakeRunId) return;
    cakeStage.classList.add("celebrating");
    cakeCelebrationMessage?.classList.add("show");
    cakeStatus.textContent = "A little applause for the birthday girl! 👏";
    launchCakeConfetti();
    playGeneratedApplause();
    cakeReplayButton.hidden = false;
  };
}

if (birthdayExploreButton) {
  birthdayExploreButton.addEventListener("click", () => {
    const privateContent =
      birthdayPrivatePage?.querySelector(".private-content");
    if (privateContent) privateContent.hidden = true;
    if (cakeExperience) cakeExperience.hidden = false;
    resetCakeExperience();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

if (cakeStartButton) {
  cakeStartButton.addEventListener("click", startCakeCelebration);
}
if (cakeReplayButton) {
  cakeReplayButton.addEventListener("click", startCakeCelebration);
}
if (cakeVolume && cakeSong) {
  cakeVolume.addEventListener("input", () => {
    cakeSong.volume = Number(cakeVolume.value);
  });
}
if (cakeBackButton) {
  cakeBackButton.addEventListener("click", () => {
    resetCakeExperience();
    if (cakeExperience) cakeExperience.hidden = true;
    const privateContent =
      birthdayPrivatePage?.querySelector(".private-content");
    if (privateContent) privateContent.hidden = false;
  });
}

// Keep the cake experience hidden until the Explore button is pressed.
if (cakeExperience) cakeExperience.hidden = true;



// INITIAL SESSION CHECK

checkBirthdaySession().finally(() => {
  document.documentElement.classList.remove("session-checking");
});


// =========================================
// 14. READY
// =========================================

console.log(
  "For Bani — Magical Birthday World + Supabase + Global Music + Real Music Visualizer Ready ❤️✨"
);
