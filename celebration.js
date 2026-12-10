
/* =========================================
   FOR BANI — BIRTHDAY WISH + CAKE
   Existing homepage and login remain untouched.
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

  /* Remove both old back buttons */
  document.getElementById("cakeReturnButton")?.remove();
  document.getElementById("cakeBackButton")?.remove();

  /* Add wish-box styling without changing the existing theme */
  const styles = document.createElement("style");
  styles.textContent = `
    .birthday-wish-box {
      width: min(100%, 440px);
      margin: 20px auto;
      padding: 22px;
      border: 1px solid rgba(255,172,216,.28);
      border-radius: 22px;
      background: rgba(255,255,255,.055);
      box-shadow: 0 10px 35px rgba(0,0,0,.15);
      text-align: left;
    }
    .birthday-wish-label {
      display: block;
      color: #ffacd8;
      font-size: 14px;
      margin-bottom: 12px;
      letter-spacing: .4px;
    }
    .birthday-wish-input {
      width: 100%;
      min-height: 115px;
      resize: vertical;
      box-sizing: border-box;
      padding: 15px;
      border: 1px solid rgba(255,172,216,.35);
      border-radius: 14px;
      outline: none;
      color: #fff5ff;
      background: rgba(15,7,29,.72);
      font: inherit;
      font-size: 14px;
      line-height: 1.7;
    }
    .birthday-wish-input::placeholder {
      color: #bca8ca;
    }
    .birthday-wish-input:focus {
      border-color: #ffacd8;
      box-shadow: 0 0 16px rgba(255,172,216,.14);
    }
    .birthday-wish-popup {
      display: none;
      margin-top: 16px;
      padding: 19px;
      border: 1px solid rgba(255,172,216,.35);
      border-radius: 17px;
      background: rgba(104,43,100,.28);
      text-align: center;
      animation: cakeMessageIn .35s ease both;
    }
    .birthday-wish-popup.show {
      display: block;
    }
    .birthday-wish-popup h3 {
      margin: 0 0 10px;
      color: #ffacd8;
      font-family: 'Cormorant Garamond',serif;
      font-size: 27px;
      font-weight: 500;
    }
    .birthday-wish-popup p {
      margin: 0;
      color: #f4e2f2;
      font-size: 13px;
      line-height: 1.9;
    }
    .birthday-wish-status {
      min-height: 20px;
      margin: 10px 0 0;
      color: #ffacd8;
      font-size: 12px;
      text-align: center;
    }
    .birthday-wish-box[hidden],
    #cakeStage[hidden] {
      display: none !important;
    }
  `;
  document.head.appendChild(styles);

  /* Create the wish box */
  const wishBox = document.createElement("div");
  wishBox.className = "birthday-wish-box";
  wishBox.innerHTML = `
    <label class="birthday-wish-label" for="baniBirthdayWish">
      ✧ Your little birthday wish ✧
    </label>

    <textarea
      id="baniBirthdayWish"
      class="birthday-wish-input"
      maxlength="1000"
      placeholder="If you could wish for anything..."
    ></textarea>

    <div class="birthday-wish-popup" id="birthdayWishPopup">
      <h3>Ohooo, Bani! 😏</h3>
      <p>
        Madam, you can't just look this cute, skip the wish and
        expect the magic to happen! At least give me one little
        wish to work with. 😂💕
      </p>
    </div>

    <p class="birthday-wish-status" id="birthdayWishStatus"
       role="status" aria-live="polite"></p>
  `;

  stage.before(wishBox);
  stage.hidden = true;

  const wishInput = document.getElementById("baniBirthdayWish");
  const popup = document.getElementById("birthdayWishPopup");
  const status = document.getElementById("birthdayWishStatus");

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
    popup.classList.remove("show");
    status.textContent = "";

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

    if (blowButton) blowButton.hidden = true;
    if (cutButton) cutButton.hidden = true;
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

  /* Begin surprise: validate and save before showing cake */
  startButton.addEventListener("click", async () => {
    const wish = wishInput.value.trim();

    popup.classList.remove("show");

    if (!wish) {
      popup.classList.add("show");
      wishInput.focus();
      return;
    }

    if (wish.length > 1000) {
      status.textContent = "Please keep your wish under 1000 characters.";
      return;
    }

    if (wishSaved) return;

    startButton.disabled = true;
    startButton.textContent = "Saving your wish... ♡";
    status.textContent = "Sending your wish to the stars... ✨";

    try {
      await saveWishToSupabase(wish);

      wishSaved = true;
      status.textContent = "Your wish is saved. Let the magic begin! ♡";

      wishBox.hidden = true;
      if (intro) intro.hidden = true;

      stage.hidden = false;
      stage.classList.add("cake-enter");

      instruction.textContent =
        "Your wish is safe. Now blow out your birthday candles! ♡";

      startButton.hidden = true;

      if (blowButton) {
        blowButton.hidden = false;
        blowButton.disabled = false;
      }

      stage.scrollIntoView({ behavior: "smooth", block: "center" });

    } catch (error) {
      console.error("Birthday wish save error:", error);

      startButton.disabled = false;
      startButton.textContent = "Try again ♡";
      status.textContent =
        "Your wish couldn't be saved. Please check your internet and try again.";
    }
  });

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
      piece.style.setProperty("--drift",
        ((Math.random() - 0.5) * 220) + "px");
      piece.style.setProperty("--spin",
        (Math.random() * 900 + 360) + "deg");
      piece.style.setProperty("--fall-time",
        (2.8 + Math.random() * 2.7) + "s");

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
          1, Math.floor(context.sampleRate * duration),
          context.sampleRate
        );

        const data = buffer.getChannelData(0);
        for (let j = 0; j < data.length; j++) {
          data[j] = (Math.random() * 2 - 1) * (1 - j / data.length);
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
