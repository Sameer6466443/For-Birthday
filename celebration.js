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

  document.getElementById("cakeReturnButton")?.remove();
  document.getElementById("cakeBackButton")?.remove();

  if (!document.getElementById("birthdayCuteFonts")) {
    const fontLink = document.createElement("link");
    fontLink.id = "birthdayCuteFonts";
    fontLink.rel = "stylesheet";
    fontLink.href =
      "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@500;600;700&family=Nunito:wght@400;500;600;700;800&display=swap";
    document.head.appendChild(fontLink);
  }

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
        radial-gradient(circle at 50% 0%, rgba(255,196,229,.24), transparent 48%),
        radial-gradient(circle at 100% 100%, rgba(178,137,255,.12), transparent 42%),
        linear-gradient(145deg, #392047, #211632 72%);
      box-shadow: 0 20px 75px rgba(0,0,0,.48),
                  0 0 35px rgba(255,151,211,.22),
                  inset 0 1px 0 rgba(255,255,255,.10);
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
      position: relative;
      display: grid;
      place-items: center;
      width: 58px;
      height: 58px;
      margin: 0 auto 10px;
      border: 1px solid rgba(255,203,232,.34);
      border-radius: 50%;
      color: #ffd0e9;
      background: radial-gradient(circle, rgba(255,173,218,.18), rgba(255,173,218,.035) 72%);
      font-size: 43px;
      line-height: 1;
      text-shadow: 0 0 18px rgba(255,132,199,.7);
      box-shadow: 0 0 25px rgba(255,132,199,.13), inset 0 0 15px rgba(255,255,255,.06);
      animation: birthdayHeartBeat 1.6s ease-in-out infinite;
    }

    .birthday-popup-card h3 {
      margin: 0 0 13px;
      color: #ffe0f0;
      font-family: 'Dancing Script', cursive;
      font-size: 36px;
      font-weight: 700;
      line-height: 1.15;
      text-shadow: 0 0 18px rgba(255,166,215,.22);
    }

    .birthday-popup-card p {
      margin: 0;
      color: #f7eaf5;
      font-family: 'Nunito', sans-serif;
      font-size: 14px;
      font-weight: 600;
      line-height: 1.85;
      text-wrap: pretty;
    }

    .birthday-popup-button {
      width: 100%;
      min-height: 48px;
      margin-top: 23px;
      padding: 11px 15px;
      border: 1px solid rgba(255,255,255,.42);
      border-radius: 50px;
      color: #512747;
      background: linear-gradient(110deg, #ffe0ef 0%, #f4c9ee 52%, #dfd0ff 100%);
      box-shadow: 0 8px 23px rgba(255,165,216,.24), inset 0 1px 0 rgba(255,255,255,.65);
      font-family: 'Nunito', sans-serif;
      font-size: 13px;
      font-weight: 800;
      letter-spacing: .15px;
      cursor: pointer;
      transition: transform .2s ease, box-shadow .2s ease;
    }

    .birthday-popup-button:hover {
      transform: translateY(-1px);
      box-shadow: 0 10px 27px rgba(255,165,216,.32), inset 0 1px 0 rgba(255,255,255,.7);
    }

    .birthday-popup-button:active {
      transform: scale(.98);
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

    .birthday-wish-success {
      position: relative;
      padding: 12px 3px 5px;
      text-align: center;
      animation: birthdaySuccessReveal .7s cubic-bezier(.2,.8,.2,1) both;
    }

    .birthday-success-kicker {
      margin: 0 0 10px;
      color: #d9b9ee;
      font-family: 'Nunito', sans-serif;
      font-size: 9px;
      font-weight: 800;
      letter-spacing: 2.1px;
      text-transform: uppercase;
    }

    .birthday-success-ornament {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin: 0 auto 10px;
      color: #eac3ed;
      font-size: 13px;
      text-shadow: 0 0 12px rgba(255,177,220,.55);
    }

    .birthday-success-ornament::before,
    .birthday-success-ornament::after {
      content: "";
      width: 34px;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(255,195,229,.62));
    }

    .birthday-success-ornament::after {
      transform: rotate(180deg);
    }

    @keyframes birthdaySuccessReveal {
      from { opacity: 0; transform: translateY(9px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .birthday-wish-success[hidden],
    .birthday-wish-form[hidden],
    .birthday-loading-screen[hidden] {
      display: none !important;
    }

    .birthday-success-heart {
      display: block;
      margin-bottom: 7px;
      color: #ffc3e5;
      font-size: 45px;
      line-height: 1;
      text-shadow: 0 0 20px rgba(255,150,211,.55);
      animation: birthdayHeartBeat 1.6s ease-in-out infinite;
      filter: drop-shadow(0 0 12px rgba(255,150,211,.4));
    }

    .birthday-success-title {
      margin: 0 0 11px;
      color: #ffe0f0;
      font-family: 'Dancing Script', cursive;
      font-size: 35px;
      line-height: 1.2;
      text-shadow: 0 0 17px rgba(255,166,215,.2);
    }

    .birthday-success-copy {
      max-width: 340px;
      margin: 0 auto;
      color: #eee0f2;
      font-family: 'Nunito', sans-serif;
      font-size: 13px;
      font-weight: 600;
      line-height: 1.85;
      text-wrap: pretty;
    }

    .birthday-loading-screen {
      position: fixed;
      z-index: 1000000;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      padding: 24px;
      box-sizing: border-box;
      background:
        radial-gradient(ellipse at 50% 42%, rgba(135,74,160,.36), transparent 48%),
        radial-gradient(ellipse at 15% 10%, rgba(255,129,195,.13), transparent 40%),
        linear-gradient(145deg, #10091f, #21102f 55%, #10091f);
      opacity: 0;
      visibility: hidden;
      transition: opacity .45s ease, visibility .45s ease;
    }

    .birthday-loading-screen.show {
      opacity: 1;
      visibility: visible;
    }

    .birthday-loading-card {
      position: relative;
      z-index: 2;
      width: min(100%, 390px);
      text-align: center;
    }

    .birthday-loading-orbit {
      position: relative;
      width: 142px;
      height: 142px;
      margin: 0 auto 27px;
      border: 1px solid rgba(255,194,229,.22);
      border-radius: 50%;
      box-shadow: 0 0 35px rgba(231,143,208,.12), inset 0 0 30px rgba(231,143,208,.08);
      animation: birthdayOrbit 8s linear infinite;
    }

    .birthday-loading-orbit::before,
    .birthday-loading-orbit::after {
      content: "";
      position: absolute;
      inset: 12px;
      border: 1px dashed rgba(255,205,235,.32);
      border-radius: 50%;
    }

    .birthday-loading-orbit::after {
      inset: 27px;
      border-style: solid;
      border-color: rgba(191,160,255,.28);
    }

    .birthday-loading-core {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      color: #ffd0e9;
      font-size: 54px;
      text-shadow: 0 0 25px rgba(255,156,214,.75);
      animation: birthdayCorePulse 1.6s ease-in-out infinite;
    }

    .birthday-loading-title {
      margin: 0 0 11px;
      color: #ffd4eb;
      font-family: 'Dancing Script', cursive;
      font-size: clamp(31px, 8vw, 39px);
      font-weight: 700;
    }

    .birthday-loading-message {
      min-height: 27px;
      margin: 0 0 25px;
      color: #e8d9f1;
      font-family: 'Nunito', sans-serif;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: .2px;
    }

    .birthday-progress-track {
      width: min(100%, 285px);
      height: 7px;
      margin: 0 auto;
      overflow: hidden;
      border: 1px solid rgba(255,211,239,.2);
      border-radius: 30px;
      background: rgba(255,255,255,.09);
    }

    .birthday-progress-fill {
      width: 0;
      height: 100%;
      border-radius: inherit;
      background: linear-gradient(90deg, #e9a5d7, #ffd4e9, #c9b4ff);
      box-shadow: 0 0 15px rgba(255,176,221,.6);
    }

    .birthday-loading-screen.show .birthday-progress-fill {
      animation: birthdayProgress 4s linear forwards;
    }

    .birthday-loading-caption {
      margin: 15px 0 0;
      color: rgba(235,215,245,.68);
      font-family: 'Nunito', sans-serif;
      font-size: 11px;
      letter-spacing: 1.4px;
      text-transform: uppercase;
    }

    .birthday-loading-float {
      position: absolute;
      z-index: 1;
      bottom: -45px;
      color: rgba(255,190,225,.55);
      pointer-events: none;
      animation: birthdayFloatUp 4.5s ease-in infinite;
    }

    .birthday-loading-float:nth-child(1) { left: 8%; font-size: 21px; animation-delay: 0s; }
    .birthday-loading-float:nth-child(2) { left: 22%; font-size: 14px; animation-delay: .8s; }
    .birthday-loading-float:nth-child(3) { left: 76%; font-size: 23px; animation-delay: .3s; }
    .birthday-loading-float:nth-child(4) { left: 90%; font-size: 16px; animation-delay: 1.2s; }
    .birthday-loading-float:nth-child(5) { left: 48%; font-size: 13px; animation-delay: 1.6s; }

    @keyframes birthdayOrbit {
      to { transform: rotate(360deg); }
    }

    @keyframes birthdayCorePulse {
      0%, 100% { transform: scale(.94); opacity: .85; }
      50% { transform: scale(1.09); opacity: 1; }
    }

    @keyframes birthdayProgress {
      from { width: 0; }
      to { width: 100%; }
    }

    @keyframes birthdayFloatUp {
      0% { transform: translateY(0) rotate(0); opacity: 0; }
      15% { opacity: .8; }
      85% { opacity: .7; }
      100% { transform: translateY(-110vh) rotate(35deg); opacity: 0; }
    }

    @media (prefers-reduced-motion: reduce) {
      .birthday-popup-heart,
      .birthday-success-heart,
      .birthday-wish-success,
      .birthday-loading-orbit,
      .birthday-loading-core,
      .birthday-loading-float {
        animation: none;
      }
      .birthday-loading-screen.show .birthday-progress-fill {
        animation: none;
        width: 100%;
      }
    }
  `;
  document.head.appendChild(styles);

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

  const wishForm = document.createElement("div");
  wishForm.className = "birthday-wish-form";
  wishForm.innerHTML = wishBox.innerHTML;
  wishBox.innerHTML = "";
  wishBox.appendChild(wishForm);

  const successPanel = document.createElement("div");
  successPanel.className = "birthday-wish-success";
  successPanel.hidden = true;
  successPanel.innerHTML = `
    <p class="birthday-success-kicker">A wish made under the stars</p>
    <span class="birthday-success-ornament" aria-hidden="true">✧</span>
    <span class="birthday-success-heart" aria-hidden="true">♡</span>
    <h2 class="birthday-success-title">The stars heard you, Bani...</h2>
    <p class="birthday-success-copy">
      Your little wish has found its place in this universe.
      And now, a birthday surprise is waiting to unfold.
      Ready to make a little magic, birthday girl?
    </p>
  `;
  wishBox.appendChild(successPanel);

  const wishInput = wishBox.querySelector("#baniBirthdayWish");
  const wishSubmit = wishBox.querySelector("#birthdayWishSubmit");
  const status = wishBox.querySelector("#birthdayWishStatus");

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

      <h3 id="birthdayPopupTitle">Ohooo, Bani!</h3>

      <p>
        Madam, you can't just look this cute, skip the wish and
        expect the magic to happen! At least give me one little
        wish to work with.
      </p>

      <button type="button" class="birthday-popup-button">
        Alright, let me make a wish
      </button>
    </div>
  `;

  document.body.appendChild(popupOverlay);

  const popupClose = popupOverlay.querySelector(".birthday-popup-close");
  const popupOkay = popupOverlay.querySelector(".birthday-popup-button");

  const loadingScreen = document.createElement("div");
  loadingScreen.className = "birthday-loading-screen";
  loadingScreen.hidden = true;
  loadingScreen.setAttribute("aria-hidden", "true");
  loadingScreen.innerHTML = `
    <span class="birthday-loading-float" aria-hidden="true">♡</span>
    <span class="birthday-loading-float" aria-hidden="true">✧</span>
    <span class="birthday-loading-float" aria-hidden="true">♡</span>
    <span class="birthday-loading-float" aria-hidden="true">✦</span>
    <span class="birthday-loading-float" aria-hidden="true">♡</span>
    <div class="birthday-loading-card" role="status" aria-live="polite">
      <div class="birthday-loading-orbit">
        <div class="birthday-loading-core">♡</div>
      </div>
      <h2 class="birthday-loading-title">A little magic for you</h2>
      <p class="birthday-loading-message" id="birthdayLoadingMessage">
        Preparing something special for you...
      </p>
      <div class="birthday-progress-track">
        <div class="birthday-progress-fill"></div>
      </div>
      <p class="birthday-loading-caption">Made with love, just for Bani</p>
    </div>
  `;
  document.body.appendChild(loadingScreen);

  let loadingTimer = null;
  let messageTimerOne = null;
  let messageTimerTwo = null;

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

  /*
   * A short applause sound for the candle-blowing moment.
   * It is synthesized locally so no extra audio file or network request is needed.
   */
  let applauseAudioContext = null;

  function playApplauseSound() {
    try {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) return;

      if (!applauseAudioContext) {
        applauseAudioContext = new AudioContextClass();
      }

      const context = applauseAudioContext;

      const playClap = (when, volume) => {
        const duration = 0.12 + Math.random() * 0.055;
        const frameCount = Math.ceil(context.sampleRate * duration);
        const noiseBuffer = context.createBuffer(
          1,
          frameCount,
          context.sampleRate
        );
        const channel = noiseBuffer.getChannelData(0);

        for (let i = 0; i < frameCount; i++) {
          const fade = Math.pow(1 - i / frameCount, 2.2);
          channel[i] = (Math.random() * 2 - 1) * fade;
        }

        const noise = context.createBufferSource();
        noise.buffer = noiseBuffer;

        const filter = context.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = 1450 + Math.random() * 850;
        filter.Q.value = 0.7;

        const gain = context.createGain();
        gain.gain.setValueAtTime(0.0001, when);
        gain.gain.exponentialRampToValueAtTime(volume, when + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(context.destination);

        noise.start(when);
        noise.stop(when + duration);
      };

      const playApplauseBurst = () => {
        const begin = context.currentTime + 0.03;
        for (let i = 0; i < 13; i++) {
          playClap(
            begin + i * (0.105 + Math.random() * 0.045),
            0.22 + Math.random() * 0.13
          );
        }
      };

      if (context.state === "suspended") {
        context.resume().then(playApplauseBurst).catch(error => {
          console.warn("Applause audio unavailable:", error);
        });
      } else {
        playApplauseBurst();
      }
    } catch (error) {
      console.warn("Applause audio unavailable:", error);
    }
  }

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
    wishForm.hidden = false;
    successPanel.hidden = true;
    stage.hidden = true;

    loadingScreen.classList.remove("show");
    loadingScreen.hidden = true;
    loadingScreen.setAttribute("aria-hidden", "true");

    if (loadingTimer) clearTimeout(loadingTimer);
    if (messageTimerOne) clearTimeout(messageTimerOne);
    if (messageTimerTwo) clearTimeout(messageTimerTwo);
    loadingTimer = messageTimerOne = messageTimerTwo = null;

    if (intro) {
      intro.textContent =
        "I made a little birthday moment just for you.";
      intro.hidden = false;
    }

    if (instruction) {
      instruction.textContent =
        "Get ready for a little birthday celebration. ♡";
    }

    startButton.hidden = true;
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

    stage.classList.remove("cake-enter", "candles-out", "cake-cut", "cake-cut-ready");
    stage.querySelectorAll(".cake-cut-half, .cake-cut-knife, .cake-cut-crumb")
      .forEach(element => element.remove());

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
    status.textContent = "A little magic is on its way...";

    try {
      await saveWishToSupabase(wish);

      wishSaved = true;
      wishForm.hidden = true;
      successPanel.hidden = false;

      if (intro) {
        intro.textContent = "Your little wish has been safely sent to the stars. ♡";
      }

      if (instruction) {
        instruction.textContent =
          "Your wish is saved. Tap below when you're ready for your surprise. ♡";
      }

      startButton.hidden = false;
      startButton.disabled = false;
      startButton.textContent = "Begin the surprise ♡";

      wishBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

    } catch (error) {
      console.error("Birthday wish save error:", error);

      wishSubmit.disabled = false;
      wishSubmit.textContent = "Try again, pretty girl ♡";

      status.textContent =
        "Oops! Your wish couldn't reach the stars. Check your internet and try again. 💗";
    }
  }

  wishSubmit.addEventListener("click", submitBirthdayWish);

  function startMagicalJourney() {
    if (!wishSaved || startButton.disabled) return;

    startButton.disabled = true;
    startButton.hidden = true;

    if (intro) intro.hidden = true;
    wishBox.hidden = true;

    if (blowButton) blowButton.hidden = true;
    if (cutButton) cutButton.hidden = true;
    if (finalMessage) finalMessage.hidden = true;

    const loadingMessage = loadingScreen.querySelector("#birthdayLoadingMessage");

    loadingScreen.hidden = false;
    loadingScreen.setAttribute("aria-hidden", "false");

    requestAnimationFrame(() => {
      loadingScreen.classList.add("show");
    });

    loadingMessage.textContent = "Preparing something special for you...";

    messageTimerOne = setTimeout(() => {
      loadingMessage.textContent = "Adding a little birthday magic...";
    }, 1300);

    messageTimerTwo = setTimeout(() => {
      loadingMessage.textContent = "Almost there, birthday girl...";
    }, 2650);

    loadingTimer = setTimeout(() => {
      loadingScreen.classList.remove("show");
      loadingScreen.setAttribute("aria-hidden", "true");

      setTimeout(() => {
        loadingScreen.hidden = true;

        stage.hidden = false;
        stage.classList.add("cake-enter");

        if (instruction) {
          instruction.textContent =
            "It's your moment, birthday girl. Blow out those candles! ♡";
        }

        if (blowButton) {
          blowButton.hidden = false;
          blowButton.disabled = false;
        }

        if (intro) intro.hidden = true;

        stage.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }, 450);

      loadingTimer = null;
      messageTimerOne = messageTimerTwo = null;
    }, 4000);
  }

  startButton.addEventListener("click", startMagicalJourney);

  if (blowButton) {
    blowButton.addEventListener("click", () => {
      if (!wishSaved || candlesBlown) return;

      candlesBlown = true;
      playApplauseSound();
      stage.classList.add("candles-out");

      blowButton.hidden = true;

      if (cutButton) {
        cutButton.hidden = false;
        cutButton.disabled = false;
      }

      instruction.textContent =
        "Now for the sweetest part... let's cut your birthday cake. ♡";
    });
  }

  /*
   * Continuous birthday decoration rain.
   * A fixed pool of lightweight elements keeps the page smooth
   * instead of creating hundreds of new DOM nodes at once.
   */
  let birthdayRainStarted = false;

  function launchConfetti() {
    if (birthdayRainStarted) return;
    birthdayRainStarted = true;

    if (!document.getElementById("birthdayRainStyles")) {
      const rainStyles = document.createElement("style");
      rainStyles.id = "birthdayRainStyles";
      rainStyles.textContent = `
        .birthday-rain-piece {
          position: fixed;
          z-index: 9998;
          top: -35px;
          left: 0;
          display: block;
          width: var(--rain-width);
          height: var(--rain-height);
          border-radius: var(--rain-radius);
          opacity: 0;
          pointer-events: none;
          will-change: transform, opacity;
          animation: birthdayRainFall var(--rain-duration) linear var(--rain-delay) infinite;
        }

        @keyframes birthdayRainFall {
          0% {
            transform: translate3d(0, -5vh, 0) rotate(0deg);
            opacity: 0;
          }
          7% {
            opacity: var(--rain-opacity);
          }
          90% {
            opacity: var(--rain-opacity);
          }
          100% {
            transform: translate3d(var(--rain-drift), 110vh, 0) rotate(var(--rain-spin));
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .birthday-rain-piece {
            animation-duration: 18s;
          }
        }
      `;
      document.head.appendChild(rainStyles);
    }

    const colors = [
      "#ffacd8", "#bd8cff", "#fff1c9",
      "#f58bc5", "#d9c2ff", "#ffd7ed",
      "#e8c5ff"
    ];

    // 90 continuously recycled decorations for a steady, lighter rain.
    const decorationCount = 90;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < decorationCount; i++) {
      const piece = document.createElement("span");
      piece.className = "birthday-rain-piece";

      const shape = i % 5;
      const width = shape === 0 ? 5 : shape === 1 ? 7 : 4 + Math.random() * 4;
      const height = shape === 0 ? 13 : shape === 1 ? 7 : 8 + Math.random() * 8;

      piece.style.left = Math.random() * 100 + "vw";
      piece.style.background = colors[i % colors.length];
      piece.style.borderRadius = shape === 1 ? "50%" : "2px";
      piece.style.width = width + "px";
      piece.style.height = height + "px";
      piece.style.setProperty("--rain-width", width + "px");
      piece.style.setProperty("--rain-height", height + "px");
      piece.style.setProperty("--rain-radius", shape === 1 ? "50%" : "2px");
      piece.style.setProperty("--rain-duration", (6.5 + Math.random() * 3.5) + "s");
      piece.style.setProperty("--rain-delay", (-Math.random() * 9) + "s");
      piece.style.setProperty("--rain-drift", ((Math.random() - 0.5) * 150) + "px");
      piece.style.setProperty("--rain-spin", (360 + Math.random() * 900) + "deg");
      piece.style.setProperty("--rain-opacity", (0.65 + Math.random() * 0.3).toFixed(2));

      fragment.appendChild(piece);
    }

    document.body.appendChild(fragment);
  }


  /*
   * Some versions of the homepage contain the plate but omit the actual
   * cake markup. Add a self-contained cake in that case so the celebration
   * never opens on an empty plate. Existing cake markup is left untouched.
   */
  function ensureVisibleCake() {
    // Always provide a visible fallback cake. Some existing .cake-body
    // elements are present in the HTML but hidden by old CSS, so checking
    // only whether the element exists can leave the plate empty.
    if (stage.querySelector(".birthday-fallback-cake-body")) return;

    if (!document.getElementById("birthdayFallbackCakeStyles")) {
      const fallbackStyles = document.createElement("style");
      fallbackStyles.id = "birthdayFallbackCakeStyles";
      fallbackStyles.textContent = `
        #cakeStage { position: relative; min-height: 230px; overflow: visible; }
        #cakeStage > .birthday-fallback-cake-body {
          position: absolute; z-index: 30; left: 25%; bottom: 20%;
          width: 50%; height: 34%; min-height: 64px; box-sizing: border-box;
          border: 2px solid rgba(255,225,245,.82); border-radius: 13px 13px 18px 18px;
          background: linear-gradient(90deg, #b95f9a 0%, #f2a8d4 18%, #d879b5 52%, #a94d91 100%);
          box-shadow: inset 0 8px 0 rgba(255,235,248,.25), 0 8px 18px rgba(18,5,30,.3);
        }
        #cakeStage > .birthday-fallback-cake-body::before {
          content: ""; position: absolute; left: -2px; right: -2px; top: -8px;
          height: 17px; border: 2px solid rgba(255,238,250,.9); border-radius: 50%;
          background: linear-gradient(180deg, #fff0fa, #f4b9df 75%, #e58bc5);
        }
        #cakeStage > .birthday-fallback-cake-top {
          position: absolute; z-index: 31; left: 25%; bottom: 48%;
          width: 50%; height: 15%; min-height: 27px; box-sizing: border-box;
          border: 2px solid rgba(255,238,250,.95); border-radius: 50%;
          background: radial-gradient(ellipse at 35% 25%, #fff7fd, #ffc8e8 58%, #e88bc7);
          box-shadow: 0 2px 8px rgba(255,186,225,.3);
        }
        #cakeStage > .birthday-fallback-cake-top::before {
          content: "✦  ♥  ✦"; position: absolute; inset: 0; display: grid;
          place-items: center; color: #b64f91; font-size: clamp(9px, 2.5vw, 15px);
          letter-spacing: 2px; text-shadow: 0 1px rgba(255,255,255,.7);
        }
        #cakeStage > .birthday-fallback-cake-body,
        #cakeStage > .birthday-fallback-cake-top { pointer-events: none; }
        #cakeStage.candles-out > .birthday-fallback-cake-top::before { content: "✦  ♡  ✦"; }
        @media (max-width: 420px) {
          #cakeStage { min-height: 205px; }
          #cakeStage > .birthday-fallback-cake-body { left: 21%; width: 58%; }
          #cakeStage > .birthday-fallback-cake-top { left: 21%; width: 58%; }
        }
      `;
      document.head.appendChild(fallbackStyles);
    }

    const body = document.createElement("div");
    body.className = "cake-body birthday-fallback-cake-body";
    body.setAttribute("aria-label", "Pink birthday cake");
    const top = document.createElement("div");
    top.className = "cake-top birthday-fallback-cake-top";
    top.setAttribute("aria-hidden", "true");
    // Put the fallback first so cake-cutting finds and animates it even
    // when the page has an older, invisible .cake-body element.
    stage.prepend(body, top);
  }

  ensureVisibleCake();

  /*
   * Build two visible cake halves from the existing cake elements.
   * This keeps the original HTML structure intact while making the cut
   * visibly split the cake on screen.
   */
  function prepareCakeCutAnimation() {
    stage.querySelectorAll(".cake-cut-half, .cake-cut-knife, .cake-cut-crumb")
      .forEach(element => element.remove());

    const stageRect = stage.getBoundingClientRect();

    const makeHalf = (source, side, layer) => {
      if (!source) return null;

      const rect = source.getBoundingClientRect();
      const half = source.cloneNode(true);
      half.classList.add("cake-cut-half", `cake-cut-${layer}-${side}`);
      half.removeAttribute("id");
      half.setAttribute("aria-hidden", "true");

      Object.assign(half.style, {
        position: "absolute",
        left: `${rect.left - stageRect.left}px`,
        top: `${rect.top - stageRect.top}px`,
        width: `${rect.width}px`,
        height: `${rect.height}px`,
        margin: "0",
        pointerEvents: "none",
        boxSizing: "border-box"
      });

      half.style.clipPath = side === "left"
        ? "inset(0 50% 0 0)"
        : "inset(0 0 0 50%)";

      stage.appendChild(half);
      return half;
    };

    const body = stage.querySelector(".cake-body");
    const top = stage.querySelector(".cake-top");

    if (!body) {
      console.warn("Cake cutting: .cake-body was not found.");
      return;
    }

    makeHalf(body, "left", "body");
    makeHalf(body, "right", "body");
    if (top) {
      makeHalf(top, "left", "top");
      makeHalf(top, "right", "top");
    }

    const knife = document.createElement("div");
    knife.className = "cake-cut-knife";
    knife.setAttribute("aria-hidden", "true");
    stage.appendChild(knife);

    for (let i = 0; i < 12; i++) {
      const crumb = document.createElement("span");
      crumb.className = "cake-cut-crumb";
      crumb.setAttribute("aria-hidden", "true");
      crumb.style.setProperty("--crumb-x", `${(Math.random() - 0.5) * 100}px`);
      crumb.style.setProperty("--crumb-y", `${-15 - Math.random() * 55}px`);
      crumb.style.setProperty("--crumb-delay", `${Math.random() * 0.18}s`);
      stage.appendChild(crumb);
    }

    stage.classList.add("cake-cut-ready");
  }

  if (!document.getElementById("cakeCutAnimationStyles")) {
    const cutStyles = document.createElement("style");
    cutStyles.id = "cakeCutAnimationStyles";
    cutStyles.textContent = `
      #cakeStage { isolation: isolate; }
      #cakeStage.cake-cut-ready > .cake-body,
      #cakeStage.cake-cut-ready > .cake-top { opacity: 0 !important; }
      #cakeStage .cake-cut-half {
        z-index: 8;
        transform-origin: center center;
        will-change: transform, opacity;
      }
      #cakeStage .cake-cut-body-left {
        animation: cakeCutLeft 1.45s cubic-bezier(.2,.75,.25,1) forwards;
      }
      #cakeStage .cake-cut-body-right {
        animation: cakeCutRight 1.45s cubic-bezier(.2,.75,.25,1) forwards;
      }
      #cakeStage .cake-cut-top-left {
        z-index: 10;
        animation: cakeCutTopLeft 1.45s cubic-bezier(.2,.75,.25,1) forwards;
      }
      #cakeStage .cake-cut-top-right {
        z-index: 10;
        animation: cakeCutTopRight 1.45s cubic-bezier(.2,.75,.25,1) forwards;
      }
      #cakeStage .cake-cut-knife {
        position: absolute;
        z-index: 15;
        left: 50%;
        top: 13%;
        width: 3px;
        height: 72%;
        border-radius: 8px;
        background: linear-gradient(90deg, #fff, #c9d0df 45%, #fff);
        box-shadow: 0 0 8px rgba(255,255,255,.65);
        transform: translateX(-50%) rotate(18deg) scaleY(0);
        transform-origin: top center;
        animation: cakeKnifeSlice .8s ease-in-out .08s forwards;
        pointer-events: none;
      }
      #cakeStage .cake-cut-crumb {
        position: absolute;
        z-index: 16;
        left: 50%;
        top: 54%;
        width: 6px;
        height: 6px;
        border-radius: 2px;
        background: #ffd2a6;
        opacity: 0;
        pointer-events: none;
        animation: cakeCrumbPop .7s ease-out .35s forwards;
        animation-delay: var(--crumb-delay);
      }
      @keyframes cakeCutLeft {
        to { transform: translate(-17px, 5px) rotate(-7deg); }
      }
      @keyframes cakeCutRight {
        to { transform: translate(17px, 5px) rotate(7deg); }
      }
      @keyframes cakeCutTopLeft {
        to { transform: translate(-19px, -2px) rotate(-8deg); }
      }
      @keyframes cakeCutTopRight {
        to { transform: translate(19px, -2px) rotate(8deg); }
      }
      @keyframes cakeKnifeSlice {
        0% { transform: translateX(-50%) rotate(18deg) scaleY(0); }
        55% { transform: translateX(-50%) rotate(18deg) scaleY(1); }
        100% { transform: translateX(-50%) rotate(18deg) scaleY(0); opacity: 0; }
      }
      @keyframes cakeCrumbPop {
        0% { opacity: 0; transform: translate(0,0) scale(.4); }
        20% { opacity: 1; }
        100% { opacity: 0; transform: translate(var(--crumb-x), var(--crumb-y)) scale(1); }
      }
      @media (prefers-reduced-motion: reduce) {
        #cakeStage .cake-cut-half,
        #cakeStage .cake-cut-knife,
        #cakeStage .cake-cut-crumb { animation-duration: .01ms !important; }
      }
    `;
    document.head.appendChild(cutStyles);
  }

  /* Cake cutting — guitar music only */
  if (cutButton) {
    cutButton.addEventListener("click", () => {
      if (!candlesBlown || cakeCut) return;

      cakeCut = true;
      cutButton.hidden = true;

      prepareCakeCutAnimation();
      stage.classList.add("cake-cut");

      instruction.textContent =
        "A little celebration, made with all my love. ♡";

      launchConfetti();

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

    // The guitar song belongs only to the cake-cutting celebration.
    if (guitarSong) {
      guitarSong.pause();
      guitarSong.currentTime = 0;
    }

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

  exploreButton.addEventListener("click", showCakePage);

  resetCelebration();
});
