(function () {
  "use strict";

  var SESSION_KEY = "portfolio_sim_seen_v1";

  var AGENTS = [
    { name: "go-api", color: "#e52421" },
    { name: "mongodb", color: "#22c55e" },
    { name: "ranker", color: "#3b9eff" },
    { name: "react-ui", color: "#f59e0b" },
    { name: "rag-agent", color: "#14b8a6" },
    { name: "ci", color: "#ec4899" }
  ];

  var TOTAL_COMPONENTS = 24;

  var reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var mobileQuery = window.matchMedia("(max-width: 768px)");

  var overlayEl = document.getElementById("sim-overlay");
  var cursorsLayer = document.getElementById("sim-cursors-layer");
  var dockEl = document.getElementById("sim-dock");
  var counterEl = document.getElementById("sim-counter");
  var modeEl = document.getElementById("sim-mode");
  var agentsLabelEl = document.getElementById("sim-agents-label");
  var skipBtn = document.getElementById("sim-skip-btn");
  var replayBtn = document.getElementById("sim-replay-btn");
  var footerReplayBtn = document.getElementById("footer-replay-btn");

  var activeTimeline = null;
  var ambientTimers = [];
  var ambientNodes = [];
  var safetyTimer = null;
  var scrollFadeTimer = null;

  /* --------------------------------------------------------------------------
     DOM BUILDERS FOR CURSORS & BLUE SELECTION BOXES
     -------------------------------------------------------------------------- */
  function createCursorNode(agent) {
    var wrap = document.createElement("div");
    wrap.className = "sim-cursor";
    wrap.innerHTML =
      '<svg class="sim-cursor-arrow" viewBox="0 0 14 16" fill="none">' +
      '<path d="M1 1L12.5 7.5L6.8 9.2L4.2 14.8L1 1Z" fill="' +
      agent.color +
      '" stroke="#0a0a0a" stroke-width="1.2"/>' +
      "</svg>" +
      '<span class="sim-cursor-tag" style="background:' +
      agent.color +
      '">' +
      agent.name +
      "</span>";
    return wrap;
  }

  function createSelectionBox(labelText) {
    var box = document.createElement("div");
    box.className = "sim-sel-box";
    box.innerHTML =
      '<span class="sim-sel-label">' +
      labelText +
      "</span>" +
      '<span class="sim-sel-handle tl"></span>' +
      '<span class="sim-sel-handle tr"></span>' +
      '<span class="sim-sel-handle bl"></span>' +
      '<span class="sim-sel-handle br"></span>';
    return box;
  }

  function getTargetRect(selector) {
    var el = document.querySelector(selector);
    if (!el) {
      return { left: 40, top: 80, width: 320, height: 140 };
    }
    var r = el.getBoundingClientRect();
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var left = Math.max(8, Math.min(r.left, vw - 60));
    var top = Math.max(8, Math.min(r.top, vh - 60));
    var width = Math.max(80, Math.min(r.width, vw - left - 8));
    var height = Math.max(44, Math.min(r.height, vh - top - 8));
    return { left: left, top: top, width: width, height: height };
  }

  function syncDockClearance() {
    if (!dockEl || dockEl.hidden) {
      document.body.style.paddingBottom = "";
      return;
    }
    var h = dockEl.offsetHeight || 36;
    document.body.style.paddingBottom = h + 20 + "px";
  }

  function setDockState(count, modeText, isRunning) {
    if (!dockEl) return;
    dockEl.hidden = false;
    if (counterEl) {
      counterEl.textContent = count + "/" + TOTAL_COMPONENTS + " components";
    }
    if (modeEl) {
      modeEl.textContent = modeText;
    }
    if (agentsLabelEl) {
      agentsLabelEl.textContent = AGENTS.length + " agents";
    }
    if (skipBtn) skipBtn.hidden = !isRunning;
    if (replayBtn) replayBtn.hidden = isRunning;
    syncDockClearance();
  }

  /* --------------------------------------------------------------------------
     CLEANUP & AMBIENT CURSORS (DESKTOP MARGINS ONLY, MAX 2, BELOW CONTENT)
     -------------------------------------------------------------------------- */
  function clearAmbient() {
    ambientTimers.forEach(function (t) {
      clearTimeout(t);
    });
    ambientTimers = [];
    ambientNodes.forEach(function (n) {
      if (n.parentNode) n.parentNode.removeChild(n);
    });
    ambientNodes = [];
  }

  function getGutterRange(side) {
    var containerEl = document.querySelector(".hero-section .container");
    var vw = window.innerWidth;
    if (!containerEl) return null;

    var rect = containerEl.getBoundingClientRect();
    // Content inside .container has 24px horizontal padding
    var contentLeft = rect.left + 24;
    var contentRight = rect.right - 24;
    var cursorW = 86;

    if (side === "left") {
      var maxLeft = contentLeft - cursorW - 8;
      if (maxLeft < 10) return null;
      return { minX: 8, maxX: maxLeft };
    }

    var minRight = contentRight + 10;
    var maxRight = vw - cursorW - 10;
    if (maxRight <= minRight) return null;
    return { minX: minRight, maxX: maxRight };
  }

  function startAmbientCursors() {
    clearAmbient();
    if (reducedMotionQuery.matches || mobileQuery.matches) return;
    if (typeof window.gsap === "undefined" || !cursorsLayer) return;

    cursorsLayer.classList.add("is-ambient");

    var leftGutter = getGutterRange("left");
    var rightGutter = getGutterRange("right");
    if (!leftGutter && !rightGutter) return;

    var ambientConfig = [
      { agent: AGENTS[0], side: "left" }, // go-api in left margin
      { agent: AGENTS[2], side: "right" } // ranker in right margin
    ];

    ambientConfig.forEach(function (item, idx) {
      var range = getGutterRange(item.side) || leftGutter || rightGutter;
      if (!range) return;

      var node = createCursorNode(item.agent);
      node.style.opacity = "0";
      cursorsLayer.appendChild(node);
      ambientNodes.push(node);

      var minY = 84;
      var maxY = Math.max(140, window.innerHeight - 100);
      var startX = range.minX + (range.maxX - range.minX) * 0.5;
      var startY = minY + (idx === 0 ? 0.25 : 0.6) * (maxY - minY);

      window.gsap.set(node, { x: startX, y: startY, opacity: 0.28 });

      function drift() {
        if (document.hidden || reducedMotionQuery.matches || mobileQuery.matches) {
          var retry = setTimeout(drift, 3000);
          ambientTimers.push(retry);
          return;
        }
        var currentRange = getGutterRange(item.side);
        if (!currentRange) {
          window.gsap.to(node, { opacity: 0, duration: 0.4 });
          var checkLater = setTimeout(drift, 3500);
          ambientTimers.push(checkLater);
          return;
        }
        var nextX = currentRange.minX + Math.random() * Math.max(0, currentRange.maxX - currentRange.minX);
        var curMaxY = Math.max(140, window.innerHeight - 100);
        var nextY = minY + Math.random() * (curMaxY - minY);
        var nextOpacity = Math.min(0.35, 0.2 + Math.random() * 0.14);

        window.gsap.to(node, {
          x: nextX,
          y: nextY,
          opacity: nextOpacity,
          duration: 3.4 + Math.random() * 2.2,
          ease: "sine.inOut",
          onComplete: function () {
            var pause = setTimeout(drift, 1600 + Math.random() * 2200);
            ambientTimers.push(pause);
          }
        });
      }

      var initialDelay = setTimeout(drift, 900 + idx * 750);
      ambientTimers.push(initialDelay);
    });
  }

  function finishSimulation(markSeen) {
    if (safetyTimer) {
      clearTimeout(safetyTimer);
      safetyTimer = null;
    }
    if (activeTimeline) {
      activeTimeline.kill();
      activeTimeline = null;
    }

    document.documentElement.classList.remove("sim-pending");
    document.documentElement.classList.remove("sim-running");

    if (overlayEl) overlayEl.innerHTML = "";
    if (cursorsLayer) cursorsLayer.innerHTML = "";

    var targets = document.querySelectorAll("[data-sim-target]");
    targets.forEach(function (el) {
      el.style.opacity = "";
      el.style.transform = "";
      el.style.clipPath = "";
    });

    if (markSeen) {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch (e) {
        // Ignore storage restrictions
      }
    }

    setDockState(TOTAL_COMPONENTS, "Deployed", false);
    startAmbientCursors();
    try {
      window.dispatchEvent(new CustomEvent("portfolio:sim-done"));
    } catch (e) {}
  }

  /* --------------------------------------------------------------------------
     MAIN INTRO SEQUENCE (MAX ~4.4s DESKTOP, ~2.1s MOBILE)
     -------------------------------------------------------------------------- */
  function runSimulation(isReplay) {
    if (reducedMotionQuery.matches || typeof window.gsap === "undefined") {
      finishSimulation(true);
      return;
    }

    clearAmbient();
    if (overlayEl) overlayEl.innerHTML = "";
    if (cursorsLayer) {
      cursorsLayer.innerHTML = "";
      cursorsLayer.classList.remove("is-ambient");
    }

    if (isReplay) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    var gsap = window.gsap;
    var isMobile = mobileQuery.matches;
    var scale = isMobile ? 0.48 : 1; // ~2.1s on mobile, ~4.4s on desktop

    document.documentElement.classList.remove("sim-pending");
    document.documentElement.classList.add("sim-running");
    setDockState(0, "Layout", true);

    // Safety guarantee: page can never get stuck hidden
    safetyTimer = setTimeout(function () {
      finishSimulation(true);
    }, 5200);

    var cursorEls = AGENTS.map(function (agent, idx) {
      var node = createCursorNode(agent);
      cursorsLayer.appendChild(node);
      var angle = (idx / AGENTS.length) * Math.PI * 2;
      var startX = window.innerWidth * 0.5 + Math.cos(angle) * (window.innerWidth * 0.48);
      var startY = window.innerHeight * 0.45 + Math.sin(angle) * (window.innerHeight * 0.42);
      gsap.set(node, { x: startX, y: startY, opacity: 0 });
      return node;
    });

    var tl = gsap.timeline({
      onComplete: function () {
        finishSimulation(true);
      }
    });
    activeTimeline = tl;

    var progressState = { count: 0 };
    function advanceCount(targetCount, phaseLabel) {
      return function () {
        if (targetCount > progressState.count) {
          progressState.count = targetCount;
        }
        setDockState(progressState.count, phaseLabel, true);
      };
    }

    function addBlueSelection(selector, label, startTimeSec, dragDurationSec) {
      var rect = getTargetRect(selector);
      var box = createSelectionBox(label);
      overlayEl.appendChild(box);

      gsap.set(box, {
        left: rect.left,
        top: rect.top,
        width: 14,
        height: 14,
        opacity: 0
      });

      tl.to(
        box,
        {
          opacity: 1,
          duration: 0.08 * scale,
          ease: "none"
        },
        startTimeSec * scale
      ).to(
        box,
        {
          width: rect.width,
          height: rect.height,
          duration: dragDurationSec * scale,
          ease: "power2.out"
        },
        startTimeSec * scale
      );

      return { box: box, rect: rect };
    }

    // ------------------------------------------------------------------------
    // PHASE 1: LAYOUT (0.0s -> 1.1s)
    // ------------------------------------------------------------------------
    tl.to(
      cursorEls,
      {
        opacity: 1,
        duration: 0.22 * scale,
        stagger: 0.04 * scale
      },
      0
    );

    var navSel = addBlueSelection('[data-sim-target="nav"]', "nav.grid", 0.1, 0.35);
    var heroSel = addBlueSelection('[data-sim-target="hero"]', "hero.frame", 0.28, 0.45);
    var statsSel = addBlueSelection('[data-sim-target="stats"]', "stats.strip", 0.55, 0.4);

    // Move cursors to drag layout corners
    tl.to(
      cursorEls[5], // ci
      { x: navSel.rect.left + navSel.rect.width - 28, y: navSel.rect.top + 18, duration: 0.42 * scale, ease: "power2.out" },
      0.08 * scale
    )
      .to(
        cursorEls[0], // go-api
        { x: heroSel.rect.left + heroSel.rect.width * 0.45, y: heroSel.rect.top + 48, duration: 0.5 * scale, ease: "power2.out" },
        0.16 * scale
      )
      .to(
        cursorEls[4], // rag-agent
        { x: statsSel.rect.left + statsSel.rect.width * 0.72, y: statsSel.rect.top + 28, duration: 0.5 * scale, ease: "power2.out" },
        0.4 * scale
      )
      .fromTo(
        '[data-sim-target="nav"]',
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.32 * scale, ease: "power2.out", onStart: advanceCount(4, "Layout") },
        0.35 * scale
      )
      .fromTo(
        '[data-sim-target="hero"]',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.36 * scale, ease: "power2.out", onStart: advanceCount(7, "Layout") },
        0.65 * scale
      );

    // ------------------------------------------------------------------------
    // PHASE 2: TYPOGRAPHY (1.1s -> 2.15s)
    // ------------------------------------------------------------------------
    var titleSel = addBlueSelection('[data-sim-target="hero-title"]', "type.display [9.2rem]", 1.05, 0.38);

    tl.call(advanceCount(9, "Typography"), null, 1.08 * scale)
      .to(
        cursorEls[3], // react-ui
        {
          x: titleSel.rect.left + titleSel.rect.width + 4,
          y: titleSel.rect.top + titleSel.rect.height - 6,
          duration: 0.42 * scale,
          ease: "power2.inOut"
        },
        1.05 * scale
      )
      .fromTo(
        '[data-sim-target="hero-title"]',
        { opacity: 0, scaleX: 0.92, transformOrigin: "left center" },
        {
          opacity: 1,
          scaleX: 1,
          duration: 0.42 * scale,
          ease: "power3.out",
          onComplete: advanceCount(11, "Typography")
        },
        1.2 * scale
      )
      .fromTo(
        '[data-sim-target="stats"]',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.35 * scale, ease: "power2.out", onComplete: advanceCount(14, "Typography") },
        1.55 * scale
      )
      .to([navSel.box, heroSel.box, titleSel.box, statsSel.box], { opacity: 0, duration: 0.25 * scale }, 1.95 * scale);

    // ------------------------------------------------------------------------
    // PHASE 3: CONTENT (2.15s -> 3.55s)
    // ------------------------------------------------------------------------
    var aboutSel = addBlueSelection('[data-sim-target="about-copy"]', "sec_01.about", 2.1, 0.42);
    var portraitSel = addBlueSelection('[data-sim-target="portrait"]', "img.duotone", 2.25, 0.42);

    tl.call(advanceCount(16, "Content"), null, 2.12 * scale)
      .to(
        cursorEls[1], // mongodb
        { x: aboutSel.rect.left + 80, y: aboutSel.rect.top + 36, duration: 0.45 * scale, ease: "power2.out" },
        2.1 * scale
      )
      .to(
        cursorEls[2], // ranker
        { x: portraitSel.rect.left + portraitSel.rect.width * 0.55, y: portraitSel.rect.top + 64, duration: 0.45 * scale, ease: "power2.out" },
        2.2 * scale
      )
      .fromTo(
        '[data-sim-target="about-copy"]',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.35 * scale, ease: "power2.out", onStart: advanceCount(18, "Content") },
        2.4 * scale
      )
      .fromTo(
        '[data-sim-target="portrait"]',
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.38 * scale, ease: "power2.out", onComplete: advanceCount(20, "Content") },
        2.5 * scale
      )
      .fromTo(
        '[data-sim-target="projects"], [data-sim-target="stack"], [data-sim-target="contact"]',
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.35 * scale,
          stagger: 0.1 * scale,
          ease: "power2.out",
          onComplete: advanceCount(22, "Content")
        },
        2.85 * scale
      )
      .to([aboutSel.box, portraitSel.box], { opacity: 0, duration: 0.25 * scale }, 3.25 * scale);

    // ------------------------------------------------------------------------
    // PHASE 4: DEPLOY (3.55s -> 4.35s)
    // ------------------------------------------------------------------------
    tl.call(advanceCount(23, "Deploy"), null, 3.55 * scale)
      .to(
        cursorEls,
        {
          opacity: 0,
          y: "-=18",
          duration: 0.38 * scale,
          stagger: 0.03 * scale,
          ease: "power2.in"
        },
        3.75 * scale
      )
      .call(advanceCount(TOTAL_COMPONENTS, "Deploy"), null, 4.1 * scale)
      .to({}, { duration: 0.2 * scale });
  }

  /* --------------------------------------------------------------------------
     CONTROLS & INIT
     -------------------------------------------------------------------------- */
  if (skipBtn) {
    skipBtn.addEventListener("click", function () {
      finishSimulation(true);
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener("click", function () {
      runSimulation(true);
    });
  }

  if (footerReplayBtn) {
    footerReplayBtn.addEventListener("click", function () {
      runSimulation(true);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && document.documentElement.classList.contains("sim-running")) {
      var drawerBackdrop = document.getElementById("detail-backdrop");
      if (drawerBackdrop && !drawerBackdrop.hidden) return;
      finishSimulation(true);
    }
  });

  window.addEventListener(
    "scroll",
    function () {
      if (!dockEl || dockEl.hidden) return;
      dockEl.classList.add("is-scrolling");
      if (scrollFadeTimer) clearTimeout(scrollFadeTimer);
      scrollFadeTimer = setTimeout(function () {
        dockEl.classList.remove("is-scrolling");
      }, 360);
    },
    { passive: true }
  );

  window.addEventListener(
    "resize",
    function () {
      syncDockClearance();
    },
    { passive: true }
  );

  function init() {
    var alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch (e) {
      alreadySeen = false;
    }

    if (reducedMotionQuery.matches || alreadySeen || typeof window.gsap === "undefined") {
      document.documentElement.classList.remove("sim-pending");
      setDockState(TOTAL_COMPONENTS, "Deployed", false);
      if (!reducedMotionQuery.matches) {
        startAmbientCursors();
      }
      try {
        window.dispatchEvent(new CustomEvent("portfolio:sim-done"));
      } catch (e) {}
      return;
    }

    runSimulation(false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
