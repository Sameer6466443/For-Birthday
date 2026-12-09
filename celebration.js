
/* =========================================
   BIRTHDAY CELEBRATION FOR BANI
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const cakePage = document.getElementById("cakePage");
  const exploreButton = document.getElementById("exploreButton");
  const beginButton = document.getElementById("beginCake");
  const blowButton = document.getElementById("blowCandles");
  const cutButton = document.getElementById("cutCake");
  const backButton = document.getElementById("cakeBack");

  const cakeIntro = document.getElementById("cakeIntro");
  const cakeScene = document.getElementById("cakeScene");
  const cakeActions = document.getElementById("cakeActions");
  const finalMessage = document.getElementById("cakeFinal");
  const flame = document.getElementById("cakeFlame");
  const cakeAudio = document.getElementById("birthdayGuitar");

  if (!cakePage || !exploreButton) return;

  function showCakePage() {
    document.querySelectorAll("body > section").forEach(section => {
      section.style.display = "none";
    });

    cakePage.hidden = false;
    cakePage.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function returnToWelcome() {
    cakePage.classList.remove("active");
    cakePage.hidden = true;

    document.querySelectorAll("body > section").forEach(section => {
      if (section.id !== "cakePage") {
        section.style.display = "";
      }
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  exploreButton.addEventListener("click", showCakePage);

  if (beginButton) {
    beginButton.addEventListener("click", () => {
      if (cakeIntro) cakeIntro.classList.add("cake-hidden");
      if (cakeScene) cakeScene.classList.remove("cake-hidden");
      if (cakeActions) cakeActions.classList.remove("cake-hidden");
    });
  }

  if (blowButton) {
    blowButton.addEventListener("click", () => {
      if (flame) flame.classList.add("off");

      blowButton.disabled = true;
      blowButton.textContent = "Candles blown out ♡";

      if (cutButton) {
        cutButton.disabled = false;
        cutButton.classList.remove("cake-hidden");
      }

      const message = document.getElementById("cakeWish");
      if (message) {
        message.textContent = "Make a beautiful wish, Bani. ♡";
      }
    });
  }

  function makeConfetti() {
    const pieces = 90;

    for (let i = 0; i < pieces; i++) {
      const piece = document.createElement("div");
      piece.className = "cake-confetti";

      piece.style.left = Math.random() * 100 + "vw";
      piece.style.animationDelay = Math.random() * 1.5 + "s";
      piece.style.background = [
        "#ff6fae",
        "#ffd166",
        "#c9a0ff",
        "#ffffff",
        "#ff9f68"
      ][Math.floor(Math.random() * 5)];

      document.body.appendChild(piece);

      setTimeout(() => piece.remove(), 5000);
    }
  }

  function playClappingSound() {
    try {
      const AudioContext =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContext) return;

      const context = new AudioContext();

      for (let i = 0; i < 24; i++) {
        const start = context.currentTime + i * 0.13;
        const buffer = context.createBuffer(
          1,
          context.sampleRate * 0.055,
          context.sampleRate
        );

        const data = buffer.getChannelData(0);

        for (let j = 0; j < data.length; j++) {
          data[j] = (Math.random() * 2 - 1) * Math.exp(-j / 500);
        }

        const source = context.createBufferSource();
        const gain = context.createGain();

        source.buffer = buffer;
        gain.gain.value = 0.12;

        source.connect(gain);
        gain.connect(context.destination);
        source.start(start);
      }

      setTimeout(() => context.close(), 5000);
    } catch (error) {
      console.log("Clapping audio unavailable:", error);
    }
  }

  function playBirthdayVoice() {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
      "Happy birthday, Bani! May your life always be filled with love, happiness and beautiful moments. You deserve all the happiness in the world."
    );

    speech.rate = 0.9;
    speech.pitch = 1.15;
    speech.volume = 1;

    window.speechSynthesis.speak(speech);
  }

  function showFinalMessage() {
    if (finalMessage) {
      finalMessage.classList.remove("cake-hidden");
    }

    if (cakeActions) {
      cakeActions.classList.add("cake-hidden");
    }

    if (cakeScene) {
      cakeScene.classList.add("cake-hidden");
    }

    if (cakeIntro) {
      cakeIntro.classList.add("cake-hidden");
    }
  }

  if (cutButton) {
    cutButton.disabled = true;

    cutButton.addEventListener("click", () => {
      cutButton.disabled = true;

      if (cakePage) {
        cakePage.classList.add("cake-cutting");
      }

      makeConfetti();
      playClappingSound();
      playBirthdayVoice();

      if (cakeAudio) {
        cakeAudio.currentTime = 0;
        cakeAudio.play().catch(error => {
          console.log("Birthday guitar audio could not play:", error);
        });
      }

      setTimeout(() => {
        if (cakePage) {
          cakePage.classList.remove("cake-cutting");
        }

        showFinalMessage();
      }, 18145);
    });
  }

  if (backButton) {
    backButton.addEventListener("click", returnToWelcome);
  }
});
