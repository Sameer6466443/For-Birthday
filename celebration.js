
/* =========================================
   FOR BANI — CUTE WISH + CAKE CELEBRATION
   Homepage, login and existing theme untouched.
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const SUPABASE_URL = "https://dfhitwpjwdhzevraftut.supabase.co";
  const SUPABASE_KEY = "sb_publishable_w2LeDdIMeq_I-VG8ALR_bQ_ryH7whbb";

  const privatePage = document.getElementById("privatePage");
  const cakePage = document.getElementById("cakeCelebration");
  const exploreButton = document.getElementById("exploreButton");

  const intro = document.getElementById("cakeIntro");
  const stage = document.getElementById("cakeStage");
  const instruction = document.getElementById("cakeInstruction");

  const startButton = document.getElementById("cakeStartButton");
  const blowButton = document.getElementById("blowCandlesButton");
  const cutButton = document.getElementById("cutCakeButton");

  const finalMessage = document.getElementById("cakeFinalMessage");
  const guitarSong = document.getElementById("birthdayGuitarSong");

  if (!cakePage || !exploreButton || !stage || !startButton) {
    console.error("Birthday celebration: Required HTML elements missing.");
    return;
  }

  /* Remove old back buttons */
  document.getElementById("cakeReturnButton")?.remove();
  document.getElementById("cakeBackButton")?.remove();

  /* Load cute fonts */
  if (!document.getElementById("birthdayCuteFonts")) {
    const fontLink = document.createElement("link");
    fontLink.id = "birthdayCuteFonts";
    fontLink.rel = "stylesheet";
    fontLink.href =
      "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@500;600;700&family=Nunito:wght@400;500;600;700;800&display=swap";
    document.head.appendChild(fontLink);
  }

  /* Cute wish box and proper popup styling */
  const styles = document.createElement("style");
  styles.textContent = `
    .birthday-wish-box {
      position: relative;
      isolation: isolate;
      width: min(100% - 30px, 450px);
      box-sizing: border-box;
      margin: 24px auto;
      padding: 25px 21px 22px;
      overflow: hidden;
      border: 1px solid rgba(255,177,220,.38);
      border-radius: 27px;
      background:
        radial-gradient(circle at 10% 0%, rgba(255,183,222,.15), transparent 45%),
        linear-gradient(145deg, rgba(94,48,111,.32), rgba(31,19,58,.78));
      box-shadow:
        0 15px 45px rgba(0,0,0,.22),
        0 0 28px rgba(255,139,204,.09),
        inset 0 1px 0 rgba(255,255,255,.08);
      text-align: center;
    }

    .birthday-wish-box::before {
      content: "♡";
      position: absolute;
      z-index: -1;
      top: 5px;
      right: 17px;
      color: rgba(255,184,220,.13);
      font-size: 75px;
      transform: rotate(15deg);
    }

    .birthday-wish-heading {
      margin: 0 0 7px;
      color: #ffd0e9;
      font-family: 'Dancing Script', cursive;
      font-size: 34px;
      font-weight: 700;
      line-height: 1.25;
    }

    .birthday-wish-subtitle {
      margin: 0 0 20px;
      color: #e5d3ef;
      font-family: 'Nunito', sans-serif;
      font-size: 13px;
      line-height: 1.7;
    }

    .birthday-wish-label {
      display: block;
      margin: 0 0 9px;
      color: #ffc5e3;
      font-family: 'Nunito', sans-serif;
      font-size: 13px;
      font-weight: 800;
      text-align: left;
    }

    .birthday-wish-input {
      display: block;
      width: 100%;
      min-height: 125px;
      box-sizing: border-box;
      resize: vertical;
      padding: 16px 17px;
      border: 1.5px solid rgba(255,174,218,.35);
      border-radius: 19px;
      outline: none;
      color: #fff5fc;
      background: rgba(17,9,35,.72);
      font-family: 'Nunito', sans-serif;
      font-size: 14px;
      font-weight: 600;
      line-height: 1.8;
      transition: border-color .25s, box-shadow .25s, background .25s;
    }

    .birthday-wish-input::placeholder {
      color: #c5adcf;
      font-weight: 500;
    }

    .birthday-wish-input:focus {
      border-color: #ffadd9;
      background: rgba(30,14,49,.9);
      box-shadow: 0 0 0 4px rgba(255,166,215,.09),
                  0 0 22px rgba(255,145,207,.15);
    }

    .birthday-wish-submit {
      display: block;
      width: 100%;
      min-height: 51px;
      margin-top: 16px;
      padding: 12px 18px;
      border: 1px solid rgba(255,255,255,.28);
      border-radius: 50px;
      color: #51234d;
      background: linear-gradient(110deg, #ffd0e8, #f5b5e9, #d9c0ff);
      box-shadow: 0 7px 22px rgba(235,139,207,.22);
      font-family: 'Nunito', sans-serif;
      font-size: 14px;
      font-weight: 800;
      letter-spacing: .2px;
      cursor: pointer;
      transition: transform .2s, box-shadow .2s, opacity .2s;
    }

    .birthday-wish-submit:active {
      transform: scale(.97);
    }

    .birthday-wish-submit:hover {
      box-shadow: 0 9px 27px rgba(235,139,207,.35);
    }

    .birthday-wish-submit:disabled {
      opacity: .65;
      cursor: wait;
    }

    .birthday-wish-note {
      margin: 13px 0 0;
      color: #d8c4e4;
      font-family: 'Nunito', sans-serif;
      font-size: 11px;
      letter-spacing: .3px;
    }

    .birthday-wish-status {
      min-height: 18px;
      margin: 12px 0 0;
      color: #ffd0e9;
      font-family: 'Nunito', sans-serif;
      font-size: 12px;
      line-height: 1.6;
      text-align: center;
    }

    /* Full-screen popup backdrop */
    .birthday-popup-overlay {
      position: fixed;
      z-index: 999999;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      padding: 22px;
      background: rgba(9,4,20,.78);
      backdrop-filter: blur(9px);
      -webkit-backdrop-filter: blur(9px);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity .3s ease, visibility .3s ease;
    }

    .birthday-popup-overlay.show {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
    }

    .birthday-popup-card {
      position: relative;
      width: min(100%, 365px);
      box-sizing: border-box;
      padding: 30px 24px 25px;
      overflow: hidden;
      border: 1px solid rgba(255,190,226,.55);
      border-radius: 30px;
      background:
        radial-gradient(circle at 50% 0%, rgba(255,196,229,.22), transparent 48%),
        linear-gradient(145deg, #392047, #211632 72%);
      box-shadow: 0 20px 75px rgba(0,0,0,.48),
                  0 0 35px rgba(255,151,211,.19);
      text-align: center;
      transform: translateY(22px) scale(.91);
      transition: transform .35s cubic-bezier(.2,.8,.2,1);
    }

    .birthday-popup-overlay.show .birthday-popup-card {
      transform: translateY(0) scale(1);
    }

    .birthday-popup-close {
      position: absolute;
      top: 12px;
      right: 15px;
      width: 32px;
      height: 32px;
      border: 1px solid rgba(255,255,255,.13);
      border-radius: 50%;
      color: #f9d8ec;
      background: rgba(255,255,255,.07);
      font-size: 19px;
      cursor: pointer;
    }

    .birthday-popup-heart {
      display: block;
      margin: 0 auto 10px;
      color: #ffacd8;
      font-size: 48px;
      line-height: 1.2;
      filter: drop-shadow(0 0 13px rgba(255,132,199,.5));
      animation: birthdayHeartBeat 1.3s ease-in-out infinite;
    }

    .birthday-popup-card h3 {
      margin: 0 0 13px;
      color: #ffd0e9;
      font-family: 'Dancing Script', cursive;
      font-size: 36px;
      font-weight: 700;
    }

    .birthday-popup-card p {
      margin: 0;
      color: #f5e5f3;
      font-family: 'Nunito', sans-serif;
      font-size: 14px;
      font-weight: 600;
      line-height: 1.85;
    }

    .birthday-popup-button {
      width: 100%;
      min-height: 48px;
      margin-top: 23px;
      padding: 11px 15px;
      border: 0;
      border-radius: 50px;
      color: #542648;
      background: linear-gradient(110deg, #ffd2e9, #e9c4ff);
      box-shadow: 0 7px 20px rgba(255,165,216,.2);
      font-family: 'Nunito', sans-serif;
      font-size: 13px;
      font-weight: 800;
      cursor: pointer;
    }

    .birthday-popup-sparkle {
      position: absolute;
      color: rgba(255,207,233,.5);
      pointer-events: none;
    }

    .birthday-popup-sparkle.one {
      top: 65px;
      left: 20px;
      font-size: 19px;
    }

    .birthday-popup-sparkle.two {
      right: 24px;
      bottom: 105px;
      font-size: 23px;
    }

    @keyframes birthdayHeartBeat {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.13); }
    }

    .birthday-wish-box[hidden],
    #cakeStage[hidden] {
      display: none !important;
    }

    @media (prefers-reduced-motion: reduce) {
      .birthday-popup-heart {
        animation: none;
      }
    }
  `;
  document.head.appendChild(styles);

  /* Create the wish form */
  const wishBox = document.createElement("div");
  wishBox.className = "birthday-wish-box";
  wishBox.innerHTML = `
    <h2 class="birthday-wish-heading">A little wish, just for you ♡</h2>

    <p class="birthday-wish-subtitle">
      Before the birthday magic begins, tell the universe one thing
      your heart wishes for. ✨
    </p>

    <label class="birthday-wish-label" for="baniBirthdayWish">
      💗 Your birthday wish
    </label>

    <textarea
      id="baniBirthdayWish"
      class="birthday-wish-input"
      maxlength="1000"
      placeholder="Close your eyes for a second... what does your heart wish for? ♡"
    ></textarea>

    <button type="button" class="birthday-wish-submit" id="birthdayWishSubmit">
      Send my little wish ♡
    </button>

    <p class="birthday-wish-note">
      ✧ A little wish can make a little magic ✧
    </p>

    <p class="birthday-wish-status" id="birthdayWishStatus"
       role="status" aria-live="polite"></p>
  `;

  stage.before(wishBox);
  stage.hidden = true;

  const wishInput = wishBox.querySelector("#baniBirthdayWish");
  const wishSubmit = wishBox.querySelector("#birthdayWishSubmit");
  const status = wishBox.querySelector("#birthdayWishStatus");

  /* Create a real popup outside the wish box */
  const popupOverlay = document.createElement("div");
  popupOverlay.className = "birthday-popup-overlay";
  popupOverlay.id = "birthdayWishPopup";
  popupOverlay.hidden = true;
  popupOverlay.setAttribute("aria-hidden", "true");

  popupOverlay.innerHTML = `
    <div class="birthday-popup-card" role="dialog"
         aria-modal="true" aria-labelledby="birthdayPopupTitle">
      <button type="button" class="birthday-popup-close"
              aria-label="Close popup">×</button>

      <span class="birthday-popup-sparkle one">✧</span>
      <span class="birthday-popup-sparkle two">✦</span>

      <span class="birthday-popup-heart">♡</span>

      <h3 id="birthdayPopupTitle">Ohooo, Bani! 😏</h3>

      <p>
        Madam, you can't just look this cute, skip the wish and
        expect the magic to happen! At least give me one little
        wish to work with. 😂💕
      </p>

      <button type="button" class="birthday-popup-button">
        Okay, I'll make a wish 💕
      </button>
    </div>
  `;

  document.body.appendChild(popupOverlay);

  const popupClose = popupOverlay.querySelector(".birthday-popup-close");
  const popupOkay = popupOverlay.querySelector(".birthday-popup-button");

  function openWishPopup() {
    popupOverlay.hidden = false;
    popupOverlay.setAttribute("aria-hidden", "false");

    requestAnimationFrame(() => {
      popupOverlay.classList.add("show");
      popupOkay.focus();
    });
  }

  function closeWishPopup() {
    popupOverlay.classList.remove("show");
    popupOverlay.setAttribute("aria-hidden", "true");

    setTimeout(() => {
      if (!popupOverlay.classList.contains("show")) {
        popupOverlay.hidden = true;
      }
    }, 320);

    wishInput.focus();
  }

  popupClose.addEventListener("click", closeWishPopup);
  popupOkay.addEventListener("click", closeWishPopup);

  popupOverlay.addEventListener("click", event => {
    if (event.target === popupOverlay) {
      closeWishPopup();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" &&
        popupOverlay.classList.contains("show")) {
      closeWishPopup();
    }
  });

  let wishSaved = false;
  let candlesBlown = false;
  let cakeCut = false;
  let finalTimer = null;

  function resetCelebration() {
    wishSaved = false;
    candlesBlown = false;
    cakeCut = false;

    if (finalTimer) clearTimeout(finalTimer);
    finalTimer = null;

    wishInput.value = "";
    status.textContent = "";

    popupOverlay.classList.remove("show");
    popupOverlay.hidden = true;
    popupOverlay.setAttribute("aria-hidden", "true");

    wishBox.hidden = false;
    stage.hidden = true;

    if (intro) {
      intro.textContent =
        "I made a little birthday moment just for you.";
      intro.hidden = false;
    }

    if (instruction) {
      instruction.textContent =
        "Your birthday wish is waiting. ♡";
    }

    startButton.hidden = false;
    startButton.disabled = false;
    startButton.textContent = "Begin the surprise ♡";

    wishSubmit.disabled = false;
    wishSubmit.textContent = "Send my little wish ♡";

    if (blowButton) {
      blowButton.hidden = true;
      blowButton.disabled = false;
    }

    if (cutButton) {
      cutButton.hidden = true;
      cutButton.disabled = false;
    }

    if (finalMessage) finalMessage.hidden = true;

    stage.classList.remove("cake-enter", "candles-out", "cake-cut");

    if (guitarSong) {
      guitarSong.pause();
      guitarSong.currentTime = 0;
    }
  }

  function showCakePage() {
    if (privatePage) privatePage.hidden = true;

    cakePage.hidden = false;
    cakePage.classList.add("active");

    resetCelebration();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* Save wish to Supabase */
  function saveWishToSupabase(wish) {
    return fetch(SUPABASE_URL + "/rest/v1/birthday_wishes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": SUPABASE_KEY,
        "Authorization": "Bearer " + SUPABASE_KEY,
        "Prefer": "return=minimal"
      },
      body: JSON.stringify({ wish: wish })
    }).then(async response => {
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Could not save the wish.");
      }

      return true;
    });
  }

  /* Save the wish before unlocking the cake */
  async function submitBirthdayWish() {
    const wish = wishInput.value.trim();

    if (!wish) {
      openWishPopup();
      return;
    }

    if (wish.length > 1000) {
      status.textContent =
        "Please keep your wish under 1000 characters. ♡";
      return;
    }

    if (wishSaved) return;

    wishSubmit.disabled = true;
    wishSubmit.textContent = "Sending your wish to the stars... ✨";
    startButton.disabled = true;
    startButton.textContent = "Saving your wish... ♡";
    status.textContent = "A little magic is on its way...";

    try {
      await saveWishToSupabase(wish);

      wishSaved = true;
      status.textContent = "Your wish is saved. Let the magic begin! ♡";

      wishBox.hidden = true;

      if (intro) intro.hidden = true;

      stage.hidden = false;
      stage.classList.add("cake-enter");

      if (instruction) {
        instruction.textContent =
          "Your wish is safe. Now blow out your birthday candles! ♡";
      }

      startButton.hidden = true;

      if (blowButton) {
        blowButton.hidden = false;
        blowButton.disabled = false;
      }

      stage.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

    } catch (error) {
      console.error("Birthday wish save error:", error);

      wishSubmit.disabled = false;
      wishSubmit.textContent = "Try again, pretty girl ♡";

      startButton.disabled = false;
      startButton.textContent = "Try again ♡";

      status.textContent =
        "Oops! Your wish couldn't reach the stars. Check your internet and try again. 💗";
    }
  }

  wishSubmit.addEventListener("click", submitBirthdayWish);

  /* Keep the original cake intro button working too */
  startButton.addEventListener("click", submitBirthdayWish);

  /* Blow candles */
  if (blowButton) {
    blowButton.addEventListener("click", () => {
      if (!wishSaved || candlesBlown) return;

      candlesBlown = true;
      stage.classList.add("candles-out");

      blowButton.hidden = true;

      if (cutButton) {
        cutButton.hidden = false;
        cutButton.disabled = false;
      }

      instruction.textContent =
        "Wish made! Now let's cut your birthday cake. ♡";
    });
  }

  /* Confetti */
  function launchConfetti(amount) {
    const colors = [
      "#ffacd8", "#bd8cff", "#fff1c9",
      "#f58bc5", "#d9c2ff"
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

  /* Applause */
  function playClappingSound() {
    try {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) return;

      const context = new AudioContextClass();

      for (let i = 0; i < 34; i++) {
        const start = context.currentTime + Math.random() * 2.2;
        const duration = 0.04;

        const buffer = context.createBuffer(
          1,
          Math.floor(context.sampleRate * duration),
          context.sampleRate
        );

        const data = buffer.getChannelData(0);

        for (let j = 0; j < data.length; j++) {
          data[j] =
            (Math.random() * 2 - 1) * (1 - j / data.length);
        }

        const source = context.createBufferSource();
        const filter = context.createBiquadFilter();
        const gain = context.createGain();

        source.buffer = buffer;
        filter.type = "highpass";
        filter.frequency.value = 1000;
        gain.gain.value = 0.12;

        source.connect(filter);
        filter.connect(gain);
        gain.connect(context.destination);
        source.start(start);
      }

      setTimeout(() => context.close(), 2800);

    } catch (error) {
      console.warn("Applause unavailable:", error);
    }
  }

  /* Spoken birthday wish */
  function playBirthdayVoice() {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
      "Happy Birthday, Bani! May your life always be filled with love, happiness and beautiful moments. You deserve all the happiness in the world."
    );

    speech.rate = 0.9;
    speech.pitch = 1.12;
    speech.volume = 1;

    window.speechSynthesis.speak(speech);
  }

  /* Cake cutting */
  if (cutButton) {
    cutButton.addEventListener("click", () => {
      if (!candlesBlown || cakeCut) return;

      cakeCut = true;
      cutButton.hidden = true;

      stage.classList.add("cake-cut");

      instruction.textContent =
        "A little celebration, made with all my love. ♡";

      launchConfetti(95);
      playClappingSound();
      playBirthdayVoice();

      if (guitarSong) {
        guitarSong.currentTime = 0;

        guitarSong.play().catch(error => {
          console.warn("Guitar audio unavailable:", error);
        });
      }

      finalTimer = setTimeout(showFinalMessage, 18145);
    });
  }

  function showFinalMessage() {
    if (!finalMessage || !finalMessage.hidden) return;

    if (finalTimer) clearTimeout(finalTimer);
    finalTimer = null;

    finalMessage.hidden = false;

    instruction.textContent =
      "Today is all about you. Happy Birthday, Bani! ♡";

    finalMessage.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }

  /* Explore button opens the cake and wish screen */
  exploreButton.addEventListener("click", showCakePage);

  /* Initial state */
  resetCelebration();
});
