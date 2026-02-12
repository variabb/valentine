(function () {
  "use strict";

  const NO_PHRASES = [
    "No",
    "Are you sure?",
    "Whyy?",
    "Please?..",
    "If you say no, I will be really sad.",
    "I’m gonna cry 😭",
    "I will be very sad...",
    "I will be very very sad...",
    "Ok fine, I will stop asking...",
    "Just kidding, PLEASE SAY YES ❤️",
  ];

  const IMAGES = {
    question: "https://media.giphy.com/media/IzXiddo2twMmdmU8Lv/giphy.gif",
    success:
      "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExc3lwY204ZmVweHB1YTRqa21icWN6MWdlcGI1YjkwdDRxZGF5bHRrNSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/wPnbkEcr2tXiTN0Lmq/giphy.gif",
  };

  const state = {
    noClickCount: 0,
    showingSuccess: false,
  };

  const $app = document.getElementById("app");
  const $particles = document.getElementById("particles");

  function getDisplayPhrase() {
    if (state.noClickCount === 0) return "";
    const index = Math.min(state.noClickCount, NO_PHRASES.length - 1);
    return NO_PHRASES[index];
  }

  function updatePhraseDisplay() {
    const el = document.getElementById("phrase-text");
    if (el) {
      el.textContent = getDisplayPhrase();
      el.classList.toggle(
        "question-view__phrase--visible",
        state.noClickCount > 0,
      );
    }
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function createParticles() {
    if (!$particles) return;
    const count = 12;
    const sizes = ["particle--small", "particle--medium", "particle--large"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.className = "particle " + sizes[i % sizes.length];
      el.style.left = Math.random() * 100 + "%";
      el.style.top = Math.random() * 100 + "%";
      el.style.animationDelay = Math.random() * 10 + "s";
      el.style.animationDuration = 12 + Math.random() * 6 + "s";
      $particles.appendChild(el);
    }
  }

  function renderQuestionView() {
    const container = document.createElement("div");
    container.className = "page__container";

    const view = document.createElement("section");
    view.className = "question-view";
    view.setAttribute("aria-label", "Valentine question");
    view.style.setProperty("--yes-scale", String(getYesScale()));

    view.innerHTML =
      '<div class="question-view__image-wrap">' +
      '<img class="question-view__image" src="' +
      escapeHtml(IMAGES.question) +
      '" alt="Cute bears with hearts" loading="lazy" />' +
      '<div class="question-view__hearts" aria-hidden="true">' +
      '<img src="assets/hearts.svg" alt="" class="question-view__hearts-img" width="220" height="220" />' +
      "</div>" +
      "</div>" +
      '<h1 class="question-view__title">Will you be my Valentine?</h1>' +
      '<p class="question-view__phrase" id="phrase-text">' +
      escapeHtml(getDisplayPhrase()) +
      "</p>" +
      '<div class="question-view__buttons">' +
      '<button type="button" class="btn btn--yes btn--yes-scale" id="btn-yes">Yes</button>' +
      '<button type="button" class="btn btn--no" id="btn-no">No</button>' +
      "</div>";

    view.querySelector("#btn-yes").addEventListener("click", handleYesClick);
    const btnNo = view.querySelector("#btn-no");
    btnNo.addEventListener("click", handleNoClick);
    btnNo.addEventListener("mouseenter", handleNoHover);

    container.appendChild(view);
    return container;
  }

  function getYesScale() {
    if (state.noClickCount === 0) return 1;
    const n = state.noClickCount;
    const total = NO_PHRASES.length;
    if (n >= total) {
      return 2.7;
    }
    return 1 + (n / (total - 1)) * 0.32;
  }

  function escalateYesSize() {
    const view = document.querySelector(".question-view");
    if (view) {
      view.style.setProperty("--yes-scale", String(getYesScale()));
    }
  }

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function fleeNoButtonOnHover() {
    const btnNo = document.getElementById("btn-no");
    if (!btnNo) return;
    if (state.noClickCount < NO_PHRASES.length) return;

    if (Math.random() < 0.35) {
      btnNo.style.left = Math.random() * 90 + 5 + "vw";
      btnNo.style.top = Math.random() * 75 + 5 + "dvh";
      btnNo.style.position = "fixed";
      btnNo.style.zIndex = "6";
    } else {
      const wrap = document.querySelector(".question-view__buttons");
      if (wrap) {
        btnNo.style.position = "absolute";
        const wrapRect = wrap.getBoundingClientRect();
        const padding = 8;
        const maxX = Math.max(0, wrapRect.width - btnNo.offsetWidth - padding * 2);
        const maxY = Math.max(0, wrapRect.height - btnNo.offsetHeight - padding * 2);
        const x = padding + (maxX > 0 ? Math.random() * maxX : 0);
        const y = padding + (maxY > 0 ? Math.random() * maxY : 0);
        const rot = (Math.random() * 2 - 1) * 60;
        btnNo.style.left = x + "px";
        btnNo.style.top = y + "px";
        btnNo.style.right = "auto";
        btnNo.style.transform = "translate(0,0) rotate(" + rot + "deg)";
      }
    }
  }

  function handleNoHover() {
    if (state.noClickCount >= NO_PHRASES.length) {
      fleeNoButtonOnHover();
    }
  }

  function chaosMoveNoButton() {
    const btnNo = document.getElementById("btn-no");
    const wrap = document.querySelector(".question-view__buttons");
    if (!btnNo || !wrap) return;

    if (Math.random() < 0.2) {
      btnNo.style.left = Math.random() * 95 + "vw";
      btnNo.style.top = Math.random() * 80 + "dvh";
      btnNo.style.position = "fixed";
      btnNo.style.zIndex = "6";
    } else {
      btnNo.style.position = "absolute";
      const wrapRect = wrap.getBoundingClientRect();

      /* межі руху (щоб не вилітало з контейнера) */
      const padding = 8;
      const maxX = wrapRect.width - btnNo.offsetWidth - padding;
      const maxY = wrapRect.height - btnNo.offsetHeight - padding;

      /* хаос збільшується з кожним кліком */
      const chaos = clamp(state.noClickCount * 10, 15, 85);

      const x = clamp(Math.random() * maxX, padding, maxX);
      const y = clamp(Math.random() * maxY, padding, maxY);
      const rot = (Math.random() * 2 - 1) * chaos; /* -chaos..+chaos */
      const squish = 1 - Math.min(0.35, state.noClickCount * 0.03);

      btnNo.style.left = x + "px";
      btnNo.style.top = y + "px";
      btnNo.style.right = "auto";

      /* трошки "помирає" */
      btnNo.style.opacity = String(
        Math.max(0.25, 1 - state.noClickCount * 0.08),
      );
      btnNo.style.transform = `translate(0,0) rotate(${rot}deg) scale(${squish})`;
    }
  }

  function triggerNoShake() {
    const btnNo = document.getElementById("btn-no");
    if (!btnNo) return;
    btnNo.classList.remove("shake");
    void btnNo.offsetWidth;
    btnNo.classList.add("shake");
    setTimeout(function () {
      btnNo.classList.remove("shake");
    }, 500);
  }

  function handleNoClick() {
    state.noClickCount += 1;
    escalateYesSize();

    updatePhraseDisplay();
    const btnNo = document.getElementById("btn-no");
    if (btnNo) {
      triggerNoShake();
      chaosMoveNoButton();
    }
  }

  function handleYesClick() {
    state.showingSuccess = true;
    $app.innerHTML = "";
    $app.appendChild(renderSuccessView());
    triggerConfetti();
  }

  function triggerConfetti() {
    const container = document.createElement("div");
    container.className = "confetti";
    container.setAttribute("aria-hidden", "true");

    const colors = ["#f50057", "#e91e63", "#ff80ab", "#c2185b"];
    const count = 50;

    for (let i = 0; i < count; i++) {
      const piece = document.createElement("div");
      piece.className =
        "confetti-piece " +
        (Math.random() > 0.5
          ? "confetti-piece--heart"
          : "confetti-piece--circle");
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.animationDelay = Math.random() * 0.5 + "s";
      piece.style.animationDuration = 2 + Math.random() * 1.5 + "s";
      if (piece.classList.contains("confetti-piece--circle")) {
        piece.style.background =
          colors[Math.floor(Math.random() * colors.length)];
        piece.style.width = 8 + Math.random() * 8 + "px";
        piece.style.height = piece.style.width;
      }
      container.appendChild(piece);
    }

    document.body.appendChild(container);
    setTimeout(function () {
      container.remove();
    }, 4000);
  }

  function renderSuccessView() {
    const container = document.createElement("div");
    container.className = "page__container";

    const view = document.createElement("section");
    view.className = "success-view";
    view.setAttribute("aria-label", "Valentine accepted");

    view.innerHTML =
      '<div class="success-view__image-wrap">' +
      '<img class="success-view__image" src="' +
      escapeHtml(IMAGES.success) +
      '" alt="Bears hugging with hearts" loading="lazy" />' +
      "</div>" +
      '<h1 class="success-view__title">Knew you would say yes!</h1>' +
      '<p class="success-view__caption">Yay ❤️</p>';

    container.appendChild(view);
    return container;
  }

  function init() {
    createParticles();
    $app.appendChild(renderQuestionView());
  }

  init();
})();
