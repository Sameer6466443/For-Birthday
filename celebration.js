
(() => {
  "use strict";

  const privatePage = document.getElementById("privatePage");
  const cakePage = document.getElementById("cakeCelebration");
  const exploreButton = document.getElementById("exploreButton");

  const cakeReturnButton = document.getElementById("cakeReturnButton");
  const cakeBackButton = document.getElementById("cakeBackButton");

  const stage = document.getElementById("cakeStage");
  const intro = document.getElementById("cakeIntro");
  const instruction = document.getElementById("cakeInstruction");

  const startButton = document.getElementById("cakeStartButton");
  const blowButton = document.getElementById("blowCandlesButton");
  const cutButton = document.getElementById("cutCakeButton");

  const finalMessage = document.getElementById("cakeFinalMessage");
  const guitarSong = document.getElementById("birthdayGuitarSong");

  // Stop safely if required HTML elements are missing.
  if (
    !privatePage ||
    !cakePage ||
    !exploreButton ||
    !stage ||
    !startButton ||
    !blowButton ||
    !cutButton ||
    !finalMessage ||
    !instruction
  ) {
    console.error("Birthday cake: Required HTML elements are missing.");
    return;
  }

  let celebrationStarted = false;
  let candlesBlown = false;
  let cakeCut = false;
  let finalTimer = null;

  function showCakePage() {
    privatePage.hidden = true;
    cakePage.hidden = false;
    cakePage.classList.add("active");

    window.scrollTo({ top: 0, behavior: "smooth" });

    resetCelebration();
  }

  function showPrivatePage() {
    cakePage.hidden = true;
    cakePage.classList.remove("active");

    privatePage.hidden = false;

    if (guitarSong) {
      guitarSong.pause();
      guitarSong.currentTime = 0;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetCelebration() {
    celebrationStarted = false;
    candlesBlown = false;
    cakeCut = false;

    if (finalTimer) {
      clearTimeout(finalTimer);
      finalTimer = null;
    }

    stage.classList.remove(
      "cake-enter",
      "candles-out",
      "cake-cut"
    );

    stage.style.opacity = "0";
    stage.style.transform = "translateY(35px) scale(.88)";

    if (intro) {
      intro.textContent =
        "I made a little birthday moment just for you.";
    }

    instruction.textContent =
      "Your birthday wish is waiting. ♡";

    startButton.hidden = false;
    blowButton.hidden = true;
    cutButton.hidden = true;
    finalMessage.hidden = true;

    if (cakeReturnButton) {
      cakeReturnButton.hidden = false;
    }

    if (guitarSong) {
      guitarSong.pause();
      guitarSong.currentTime = 0;
    }
  }

  function beginCake() {
    if (celebrationStarted) return;

    celebrationStarted = true;

    stage.classList.add("cake-enter");

    startButton.hidden = true;
    blowButton.hidden = false;

    instruction.textContent =
      "Close your eyes, make a wish, and blow out the candles. ♡";

    if (intro) {
      intro.textContent =
        "This little cake is all yours, Bani.";
    }
  }

  function blowCandles() {
    if (!celebrationStarted || candlesBlown) return;

    candlesBlown = true;

    stage.classList.add("candles-out");

    blowButton.hidden = true;
    cutButton.hidden = false;

    instruction.textContent =
      "Wish made! Now let's cut your birthday cake. ♡";

    playSoftBlowSound();
  }

  function cutCake() {
    if (!candlesBlown || cakeCut) return;

    cakeCut = true;

    stage.classList.add("cake-cut");

    cutButton.hidden = true;

    instruction.textContent =
      "A little celebration, made with all my love. ♡";

    launchConfetti(95);
    playClappingSound();
    playBirthdayVoice();

    if (guitarSong) {
      guitarSong.currentTime = 0;

      const playPromise = guitarSong.play();

      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(error => {
          console.warn("Birthday guitar audio could not start:", error);
        });
      }

      guitarSong.addEventListener(
        "ended",
        showFinalMessage,
        { once: true }
      );
    }

    finalTimer = setTimeout(showFinalMessage, 18000);
  }

  function showFinalMessage() {
    if (!finalMessage.hidden) return;

    if (finalTimer) {
      clearTimeout(finalTimer);
      finalTimer = null;
    }

    finalMessage.hidden = false;

    if (cakeReturnButton) {
      cakeReturnButton.hidden = true;
    }

    instruction.textContent =
      "Today is all about you. Happy Birthday, Bani! ♡";

    finalMessage.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  }

  function launchConfetti(amount) {
    const colors = [
      "#ffacd8",
      "#bd8cff",
      "#fff1c9",
      "#f58bc5",
      "#d9c2ff"
    ];

    for (let i = 0; i < amount; i++) {
      const piece = document.createElement("span");

      piece.className = "cake-confetti";

      piece.style.left = Math.random() * 100 + "vw";
      piece.style.background = colors[i % colors.length];

      piece.style.setProperty(
        "--drift",
        ((Math.random() - 0.5) * 220) + "px"
      );

      piece.style.setProperty(
        "--spin",
        (Math.random() * 900 + 360) + "deg"
      );

      piece.style.setProperty(
        "--fall-time",
        (2.8 + Math.random() * 2.7) + "s"
      );

      document.body.appendChild(piece);

      setTimeout(() => piece.remove(), 5700);
    }
  }

  function playSoftBlowSound() {
    try {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) return;

      const context = new AudioContextClass();

      const bufferSize = Math.floor(context.sampleRate * 0.35);

      const buffer = context.createBuffer(
        1,
        bufferSize,
        context.sampleRate
      );

      const data = buffer.getChannelData(0);

      for (let i = 0; i < bufferSize; i++) {
        data[i] =
          (Math.random() * 2 - 1) *
          (1 - i / bufferSize) * 0.12;
      }

      const source = context.createBufferSource();
      const filter = context.createBiquadFilter();
      const gain = context.createGain();

      source.buffer = buffer;
      filter.type = "lowpass";
      filter.frequency.value = 900;
      gain.gain.value = 0.22;

      source.connect(filter);
      filter.connect(gain);
      gain.connect(context.destination);

      source.start();

      source.onended = () => context.close();

    } catch (error) {
      console.warn("Blow sound unavailable:", error);
    }
  }

  function playClappingSound() {
    try {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) return;

      const context = new AudioContextClass();
      const total = 2.2;

      for (let i = 0; i < 34; i++) {
        const start =
          context.currentTime + Math.random() * total;

        const duration = 0.035 + Math.random() * 0.045;

        const buffer = context.createBuffer(
          1,
          Math.floor(context.sampleRate * duration),
          context.sampleRate
        );

        const data = buffer.getChannelData(0);

        for (let j = 0; j < data.length; j++) {
          data[j] =
            (Math.random() * 2 - 1) *
            (1 - j / data.length);
        }

        const source = context.createBufferSource();
        const filter = context.createBiquadFilter();
        const gain = context.createGain();

        source.buffer = buffer;

        filter.type = "highpass";
        filter.frequency.value = 850 + Math.random() * 900;

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(
          0.12,
          start + 0.006
        );

        gain.gain.exponentialRampToValueAtTime(
          0.0001,
          start + duration
        );

        source.connect(filter);
        filter.connect(gain);
        gain.connect(context.destination);

        source.start(start);
      }

      setTimeout(() => context.close(), 2700);

    } catch (error) {
      console.warn("Applause sound unavailable:", error);
    }
  }

  function playBirthdayVoice() {
    if (!("speechSynthesis" in window)) return;

    try {
      window.speechSynthesis.cancel();

      const message = new SpeechSynthesisUtterance(
        "Happy Birthday, Bani! Wishing you a beautiful day filled with love and happiness."
      );

      message.rate = 0.88;
      message.pitch = 1.12;
      message.volume = 1;

      window.speechSynthesis.speak(message);

    } catch (error) {
      console.warn("Birthday voice unavailable:", error);
    }
  }

  // Connect all buttons.
  exploreButton.addEventListener("click", showCakePage);
  startButton.addEventListener("click", beginCake);
  blowButton.addEventListener("click", blowCandles);
  cutButton.addEventListener("click", cutCake);

  if (cakeReturnButton) {
    cakeReturnButton.addEventListener("click", showPrivatePage);
  }

  if (cakeBackButton) {
    cakeBackButton.addEventListener("click", showPrivatePage);
  }

  // Prepare the initial state.
  resetCelebration();

})();
