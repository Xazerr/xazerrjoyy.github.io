/* ===================================================================
   FOR JOY — SCRIPT
   =================================================================== */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* -----------------------------------------------------------------
     0. EDIT ME: the date you two became official.
     The "forever counter" in the hero is calculated from this date.
     ----------------------------------------------------------------- */
  var RELATIONSHIP_START_DATE = "2024-12-12T00:00:00";

  /* -----------------------------------------------------------------
     1. ENVELOPE INTRO
     ----------------------------------------------------------------- */
  function initEnvelope() {
    var screen = document.getElementById("envelopeScreen");
    var button = document.getElementById("envelopeButton");
    if (!screen || !button) return;

    document.body.classList.add("locked");

    function openEnvelope() {
      screen.classList.add("is-open");
      document.body.classList.remove("locked");
      button.setAttribute("aria-disabled", "true");
      window.setTimeout(function () {
        screen.style.display = "none";
      }, 750);
    }

    button.addEventListener("click", openEnvelope);
    button.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openEnvelope();
      }
    });
  }

  /* -----------------------------------------------------------------
     2. FOREVER COUNTER
     ----------------------------------------------------------------- */
  function initForeverCounter() {
    var yEl = document.getElementById("cYears");
    var mEl = document.getElementById("cMonths");
    var dEl = document.getElementById("cDays");
    if (!yEl || !mEl || !dEl) return;

    var start = new Date(RELATIONSHIP_START_DATE);
    var now = new Date();

    var years = now.getFullYear() - start.getFullYear();
    var months = now.getMonth() - start.getMonth();
    var days = now.getDate() - start.getDate();

    if (days < 0) {
      months -= 1;
      var prevMonthLastDay = new Date(
        now.getFullYear(),
        now.getMonth(),
        0
      ).getDate();
      days += prevMonthLastDay;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    yEl.textContent = String(Math.max(years, 0)).padStart(2, "0");
    mEl.textContent = String(Math.max(months, 0)).padStart(2, "0");
    dEl.textContent = String(Math.max(days, 0)).padStart(2, "0");
  }

  /* -----------------------------------------------------------------
     3. AMBIENT FLOATING HEARTS
     ----------------------------------------------------------------- */
  function initAmbientHearts() {
    var layer = document.getElementById("ambientLayer");
    if (!layer || prefersReducedMotion) return;

    var glyphs = ["💗", "💌", "✨", "🌸", "💕"];

    function spawnHeart() {
      var heart = document.createElement("span");
      heart.className = "ambient-heart";
      heart.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.setProperty("--drift", Math.random() * 80 - 40 + "px");
      var duration = 9 + Math.random() * 7;
      heart.style.animationDuration = duration + "s";
      heart.style.fontSize = 0.9 + Math.random() * 0.9 + "rem";
      layer.appendChild(heart);
      window.setTimeout(function () {
        heart.remove();
      }, duration * 1000 + 200);
    }

    window.setInterval(spawnHeart, 1100);
    spawnHeart();
  }

  /* -----------------------------------------------------------------
     4. SCROLL REVEAL
     ----------------------------------------------------------------- */
  function initScrollReveal() {
    var targets = document.querySelectorAll(
      ".section, .mailroute__stop, .reason-card, .future-card, .memory-frame, .seal-divider"
    );

    if (!targets.length) return;

    targets.forEach(function (el, i) {
      el.classList.add("reveal");
      if (
        el.classList.contains("reason-card") ||
        el.classList.contains("future-card") ||
        el.classList.contains("memory-frame")
      ) {
        el.style.transitionDelay = (i % 4) * 0.08 + "s";
      }
    });

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* -----------------------------------------------------------------
     5. THE QUESTION: YES / NO GAME
     ----------------------------------------------------------------- */
  function initAskGame() {
    var stage = document.getElementById("askStage");
    var yesBtn = document.getElementById("yesBtn");
    var noBtn = document.getElementById("noBtn");
    var hint = document.getElementById("askHint");
    var result = document.getElementById("askResult");
    if (!stage || !yesBtn || !noBtn || !result) return;

    var dodgeCount = 0;
    var maxDodges = 6;
    var yesScale = 1;

    function placeNoRandomly() {
      var stageRect = stage.getBoundingClientRect();
      var btnRect = noBtn.getBoundingClientRect();
      var maxX = Math.max(stageRect.width - btnRect.width, 0);
      var maxY = Math.max(stageRect.height - btnRect.height, 0);
      var x = Math.random() * maxX;
      var y = Math.random() * maxY;
      noBtn.style.left = x + "px";
      noBtn.style.top = y + "px";
    }

    function dodge() {
      if (dodgeCount >= maxDodges) return;
      dodgeCount += 1;

      placeNoRandomly();

      var noScale = Math.max(1 - dodgeCount * 0.13, 0.3);
      var noOpacity = Math.max(1 - dodgeCount * 0.12, 0.25);
      noBtn.style.transform = "scale(" + noScale + ")";
      noBtn.style.opacity = String(noOpacity);

      yesScale = Math.min(1 + dodgeCount * 0.09, 1.6);
      yesBtn.style.transform = "scale(" + yesScale + ")";

      if (hint) {
        var messages = [
          '("no" is camera-shy, fair warning)',
          "nice try 😏",
          "it's getting away from you, literally",
          "at this point it's basically a yes",
          "okay this is just exercise for your cursor now",
          "i think we both know where this is going",
        ];
        hint.textContent = messages[Math.min(dodgeCount, messages.length - 1)];
      }

      if (dodgeCount >= maxDodges) {
        noBtn.style.opacity = "0";
        noBtn.style.pointerEvents = "none";
        if (hint) hint.textContent = "guess that settles it 💍";
      }
    }

    // Position the "no" button once on load so it starts centered-ish.
    window.setTimeout(function () {
      var stageRect = stage.getBoundingClientRect();
      noBtn.style.left = stageRect.width / 2 + 70 + "px";
      noBtn.style.top = stageRect.height / 2 - 20 + "px";
    }, 50);

    noBtn.addEventListener("pointerenter", dodge);
    noBtn.addEventListener("click", function (e) {
      e.preventDefault();
      dodge();
    });

    function revealYes() {
      stage.style.display = "none";
      if (hint) hint.style.display = "none";
      result.hidden = false;
      result.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "center",
      });
    }

    yesBtn.addEventListener("click", revealYes);
  }

  /* -----------------------------------------------------------------
     6. BALLOON RELEASE
     ----------------------------------------------------------------- */
  function initBalloons() {
    var btn = document.getElementById("balloonBtn");
    if (!btn) return;

    var colors = ["#FF8FAB", "#D4A056", "#B33A5B", "#FFC2D1", "#F1D9AE"];

    btn.addEventListener("click", function () {
      var count = prefersReducedMotion ? 0 : 16;
      for (var i = 0; i < count; i++) {
        spawnBalloon(i);
      }
    });

    function spawnBalloon(i) {
      var balloon = document.createElement("div");
      balloon.className = "balloon";
      balloon.style.left = Math.random() * 92 + "vw";
      balloon.style.background =
        colors[Math.floor(Math.random() * colors.length)];
      balloon.style.setProperty("--sway", Math.random() * 70 - 35 + "px");
      var duration = 5 + Math.random() * 3;
      balloon.style.animationDuration = duration + "s";
      balloon.style.animationDelay = i * 0.06 + "s";
      document.body.appendChild(balloon);
      window.setTimeout(function () {
        balloon.remove();
      }, (duration + i * 0.06) * 1000 + 300);
    }
  }

  /* -----------------------------------------------------------------
     INIT
     ----------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initEnvelope();
    initForeverCounter();
    initAmbientHearts();
    initScrollReveal();
    initAskGame();
    initBalloons();
  });
})();
