(function () {
  const rootEl = document.documentElement;
  const prefersReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const motion = rootEl.classList.contains("motion") && !prefersReduce;
  const reduceMotion = !motion;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const wideScreen = window.matchMedia("(min-width: 960px)").matches;

  rootEl.classList.add("js");

  function wipeOf(root) {
    const handle = root.querySelector(".compare-handle");
    return Number(handle && handle.getAttribute("aria-valuenow")) || 52;
  }

  function setWipe(root, percent) {
    const next = Math.min(96, Math.max(4, percent));
    const handle = root.querySelector(".compare-handle");
    root.style.setProperty("--wipe", next + "%");
    if (handle) handle.setAttribute("aria-valuenow", String(Math.round(next)));
  }

  function bindCompare(root) {
    const handle = root.querySelector(".compare-handle");
    if (!handle) return;

    let wiping = false;
    let axis = null;
    let startX = 0;
    let startY = 0;
    let intro = null;

    root._killIntro = function () {
      if (intro) {
        intro.kill();
        intro = null;
      }
    };

    function point(event) {
      return event.touches ? event.touches[0] : event;
    }

    function fromEvent(event) {
      const rect = root.getBoundingClientRect();
      return ((point(event).clientX - rect.left) / rect.width) * 100;
    }

    function capture(event) {
      if (!root.setPointerCapture || event.pointerId == null) return;
      try {
        root.setPointerCapture(event.pointerId);
      } catch (err) {}
    }

    function start(event) {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      root._killIntro();
      wiping = true;
      axis = event.pointerType === "touch" ? null : "x";
      const p = point(event);
      startX = p.clientX;
      startY = p.clientY;
      if (axis === "x") {
        capture(event);
        setWipe(root, fromEvent(event));
      }
    }

    function move(event) {
      if (!wiping) return;
      const p = point(event);
      if (axis == null) {
        const dx = Math.abs(p.clientX - startX);
        const dy = Math.abs(p.clientY - startY);
        if (dx < 8 && dy < 8) return;
        axis = dx > dy ? "x" : "y";
        if (axis === "y") {
          wiping = false;
          return;
        }
        capture(event);
      }
      if (axis !== "x") return;
      if (event.cancelable) event.preventDefault();
      setWipe(root, fromEvent(event));
    }

    function end() {
      wiping = false;
      axis = null;
    }

    root.addEventListener("pointerdown", start);
    root.addEventListener("pointermove", move, { passive: false });
    root.addEventListener("pointerup", end);
    root.addEventListener("pointercancel", end);

    handle.addEventListener("keydown", function (event) {
      root._killIntro();
      const current = wipeOf(root);
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setWipe(root, current - 4);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setWipe(root, current + 4);
      }
      if (event.key === "Home") {
        event.preventDefault();
        setWipe(root, 4);
      }
      if (event.key === "End") {
        event.preventDefault();
        setWipe(root, 96);
      }
    });

    root._introTo = function (from, to) {
      if (reduceMotion || !window.gsap) {
        setWipe(root, to);
        return;
      }
      const state = { wipe: from };
      setWipe(root, from);
      intro = window.gsap.to(state, {
        wipe: to,
        duration: 1.15,
        delay: 0.18,
        ease: "power3.out",
        onUpdate: function () {
          setWipe(root, state.wipe);
        },
        onComplete: function () {
          intro = null;
        },
      });
    };
  }

  document.querySelectorAll("[data-compare]").forEach(bindCompare);

  const menuBtn = document.querySelector(".menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    function setMenu(open) {
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      mobileNav.hidden = !open;
      document.body.classList.toggle("menu-open", open);
    }

    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMenu(false);
    });
  }

  document.querySelectorAll("[data-demo-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const status = form.querySelector(".form-status");
      if (status) status.hidden = false;
    });
  });

  const modal = document.getElementById("quote-modal");
  let lastFocus = null;

  function openModal() {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    window.clearTimeout(chatNudgeTimer);
    const first = modal.querySelector("input, select, button");
    if (first) first.focus();
    syncChatFab();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    try { sessionStorage.setItem("ec-quote-modal", "1"); } catch (err) {}
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    syncChatFab();
  }

  document.querySelectorAll("[data-open-modal]").forEach(function (btn) {
    btn.addEventListener("click", openModal);
  });
  document.querySelectorAll("[data-close-modal]").forEach(function (btn) {
    btn.addEventListener("click", closeModal);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeModal();
  });

  function maybeOpenModal() {
    if (!modal || !modal.hidden) return;
    let seen = false;
    try { seen = sessionStorage.getItem("ec-quote-modal") === "1"; } catch (err) {}
    if (seen) return;
    if (window.scrollY < window.innerHeight * 0.85) return;
    openModal();
  }

  window.addEventListener("scroll", maybeOpenModal, { passive: true });

  const header = document.querySelector(".site-header");
  let lastY = window.scrollY;
  let headerAway = false;
  let hideAcc = 0;
  let showAcc = 0;
  const HEADER_PIN = 160;
  const HEADER_HIDE_AFTER = 160;
  const HEADER_SHOW_AFTER = 40;

  function syncHeader() {
    if (!header) return;
    const y = window.scrollY;
    const delta = y - lastY;
    lastY = y;
    header.classList.toggle("is-scrolled", y > 12);

    const pin = document.body.classList.contains("menu-open");
    if (pin || y < HEADER_PIN) {
      hideAcc = 0;
      showAcc = 0;
      headerAway = false;
    } else if (delta > 0) {
      hideAcc += delta;
      showAcc = 0;
      if (hideAcc >= HEADER_HIDE_AFTER) headerAway = true;
    } else if (delta < 0) {
      showAcc -= delta;
      hideAcc = 0;
      if (showAcc >= HEADER_SHOW_AFTER) headerAway = false;
    }

    header.classList.toggle("is-hidden", headerAway);
  }
  const chatDock = document.querySelector(".chat-dock");
  const chatFab = document.querySelector(".chat-fab");
  const chatThink = document.querySelector(".chat-think");
  const chatMsg = document.querySelector(".chat-msg");
  const chatClose = document.querySelector(".chat-bubble-close");
  let chatReady = false;
  let chatHideTimer = 0;
  let chatThinkTimer = 0;
  let chatNudgeTimer = 0;
  function hideChatBubble() {
    if (!chatDock) return;
    window.clearTimeout(chatHideTimer);
    window.clearTimeout(chatThinkTimer);
    chatDock.classList.remove("is-think", "is-msg");
    window.setTimeout(function () {
      if (chatDock.classList.contains("is-think") || chatDock.classList.contains("is-msg")) return;
      if (chatThink) chatThink.hidden = true;
      if (chatMsg) chatMsg.hidden = true;
      if (chatClose) chatClose.hidden = true;
    }, reduceMotion ? 0 : 420);
  }
  function syncChatFab() {
    if (!chatDock) return;
    const blocked = document.body.classList.contains("modal-open") || document.body.classList.contains("menu-open");
    chatDock.classList.toggle("is-in", chatReady && !blocked);
    if (blocked) hideChatBubble();
  }
  const demoCall = document.querySelector(".demo-call");
  const findSection = document.getElementById("find");
  function syncDemoCall() {
    if (!demoCall || !findSection) return;
    const blocked = document.body.classList.contains("modal-open") || document.body.classList.contains("menu-open");
    const reached = findSection.getBoundingClientRect().top <= 120;
    demoCall.classList.toggle("is-in", reached && !blocked);
  }
  function startChatNudge() {
    if (!chatDock || !chatReady) return;
    if (document.body.classList.contains("modal-open") || document.body.classList.contains("menu-open")) return;
    if (!chatThink || !chatMsg) return;
    window.clearTimeout(chatHideTimer);
    window.clearTimeout(chatThinkTimer);
    chatThink.hidden = false;
    chatMsg.hidden = true;
    if (chatClose) chatClose.hidden = true;
    chatDock.classList.remove("is-msg");
    chatDock.classList.add("is-think");
    chatThinkTimer = window.setTimeout(function () {
      if (!chatDock.classList.contains("is-in") || !chatDock.classList.contains("is-think")) return;
      chatThink.hidden = true;
      chatMsg.hidden = false;
      if (chatClose) chatClose.hidden = false;
      chatDock.classList.remove("is-think");
      chatDock.classList.add("is-msg");
      chatHideTimer = window.setTimeout(hideChatBubble, 7000);
    }, reduceMotion ? 0 : 1200);
  }
  window.setTimeout(function () {
    chatReady = true;
    syncChatFab();
  }, reduceMotion ? 400 : 1600);
  chatNudgeTimer = window.setTimeout(startChatNudge, 10000);
  if (chatClose) {
    chatClose.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      hideChatBubble();
    });
  }
  if (chatMsg) {
    chatMsg.addEventListener("click", function () {
      if (chatFab) chatFab.click();
    });
  }
  syncHeader();
  syncChatFab();
  syncDemoCall();
  window.addEventListener("scroll", syncHeader, { passive: true });
  window.addEventListener("scroll", syncChatFab, { passive: true });
  window.addEventListener("scroll", syncDemoCall, { passive: true });
  window.addEventListener("resize", syncDemoCall);
  if (header) {
    header.addEventListener("focusin", function () {
      headerAway = false;
      header.classList.remove("is-hidden");
    });
  }

  const reduceBtn = document.getElementById("reduce-motion");
  if (reduceBtn) {
    try {
      if (localStorage.getItem("ec-reduce-motion") === "1") {
        reduceBtn.textContent = "Allow motion";
      }
    } catch (err) {}
    reduceBtn.addEventListener("click", function () {
      let next = "1";
      try {
        next = localStorage.getItem("ec-reduce-motion") === "1" ? "0" : "1";
        localStorage.setItem("ec-reduce-motion", next);
      } catch (err) {}
      window.location.reload();
    });
  }

  document.querySelectorAll("[data-stagger]").forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (child, index) {
      child.style.setProperty("--n", String(index));
    });
  });

  if (motion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.2, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-stagger]").forEach(function (el) {
      io.observe(el);
    });
  } else {
    document.querySelectorAll("[data-stagger]").forEach(function (el) {
      el.classList.add("in");
    });
  }

  document.querySelectorAll("[data-compare]").forEach(function (compare) {
    if (!compare._introTo) return;
    if (!("IntersectionObserver" in window)) {
      compare._introTo(88, wipeOf(compare));
      return;
    }
    const introIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        compare._introTo(88, wipeOf(compare));
        introIo.unobserve(compare);
      });
    }, { threshold: 0.4 });
    introIo.observe(compare);
  });

  (function bindReviews() {
    const viewport = document.querySelector("[data-review-viewport]");
    const track = document.querySelector("[data-review-track]");
    if (!viewport || !track) return;
    const cards = track.querySelectorAll("blockquote");
    const prev = document.querySelector("[data-review-prev]");
    const next = document.querySelector("[data-review-next]");

    function step() {
      const first = cards[0];
      if (!first) return viewport.clientWidth;
      const styles = window.getComputedStyle(track);
      const gap = parseFloat(styles.columnGap || styles.gap) || 16;
      return first.getBoundingClientRect().width + gap;
    }

    function go(dir) {
      viewport.scrollBy({ left: dir * step(), behavior: motion ? "smooth" : "auto" });
    }

    if (prev) prev.addEventListener("click", function () { go(-1); });
    if (next) next.addEventListener("click", function () { go(1); });

    track.querySelectorAll(".review-more").forEach(function (btn) {
      const card = btn.closest("blockquote");
      const copy = card && card.querySelector("p");
      if (!copy) return;
      function syncMore() {
        const clipped = copy.scrollHeight > copy.clientHeight + 2;
        btn.hidden = !clipped && !card.classList.contains("is-open");
      }
      syncMore();
      window.addEventListener("resize", syncMore);
      btn.addEventListener("click", function () {
        const open = card.classList.toggle("is-open");
        btn.textContent = open ? "Show less" : "Read more";
        syncMore();
      });
    });

    if (!motion || cards.length < 2) return;
    let timer = 0;
    function play() {
      window.clearInterval(timer);
      timer = window.setInterval(function () {
        const max = viewport.scrollWidth - viewport.clientWidth - 8;
        if (viewport.scrollLeft >= max) {
          viewport.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          go(1);
        }
      }, 5600);
    }
    function stop() { window.clearInterval(timer); }
    play();
    viewport.addEventListener("pointerenter", stop);
    viewport.addEventListener("pointerleave", play);
    viewport.addEventListener("focusin", stop);
    viewport.addEventListener("focusout", play);
    if (prev) prev.addEventListener("click", function () { stop(); play(); });
    if (next) next.addEventListener("click", function () { stop(); play(); });
  })();

  const ribbon = document.querySelector(".service-ribbon");
  const ribbonTrack = ribbon && ribbon.querySelector(".ribbon-track");
  if (ribbon && ribbonTrack && motion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        ribbon.classList.toggle("is-offscreen", !entry.isIntersecting);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    io.observe(ribbon);
  }

  if (reduceMotion || !window.gsap) return;

  const gsap = window.gsap;
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

  if (window.Lenis && finePointer && wideScreen) {
    const lenis = new window.Lenis({
      autoRaf: false,
      anchors: true,
      autoToggle: true,
      allowNestedScroll: true,
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
    });
    rootEl.classList.add("lenis-on");
    lenis.on("scroll", function () {
      syncHeader();
      syncChatFab();
      syncDemoCall();
      maybeOpenModal();
      if (window.ScrollTrigger) window.ScrollTrigger.update();
    });
    gsap.ticker.add(function (time) {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }
})();
