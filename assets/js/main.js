(function () {
  "use strict";

  /* ------------------------------------------------------- sticky header */
  var header = document.getElementById("header");
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* --------------------------------------------------------- mobile menu */
  var toggle = document.getElementById("menuToggle");
  var mobileNav = document.getElementById("mobileNav");

  function closeMenu() {
    if (!toggle || !mobileNav) return;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "메뉴 열기");
    mobileNav.classList.remove("is-open");
  }

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", open ? "false" : "true");
      toggle.setAttribute("aria-label", open ? "메뉴 열기" : "메뉴 닫기");
      mobileNav.classList.toggle("is-open", !open);
    });

    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 940) closeMenu();
    });
  }

  /* ---------------------------------------------------- before / after */
  document.querySelectorAll("[data-ba]").forEach(function (box) {
    var range = box.querySelector('input[type="range"]');
    if (!range) return;

    var set = function (v) {
      box.style.setProperty("--pos", v + "%");
    };

    set(parseFloat(range.value) || 50);

    range.addEventListener("input", function () {
      set(parseFloat(range.value));
    });

    /* comfortable keyboard steps (default step is 0.1 for smooth dragging) */
    range.addEventListener("keydown", function (e) {
      var step = 0;
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") step = -5;
      else if (e.key === "ArrowRight" || e.key === "ArrowUp") step = 5;
      else if (e.key === "Home") step = -101;
      else if (e.key === "End") step = 101;
      if (!step) return;
      e.preventDefault();
      var v = Math.max(0, Math.min(100, parseFloat(range.value) + step));
      range.value = v;
      set(v);
    });

    /* drag anywhere on the image, not only on the invisible thumb */
    var dragging = false;
    var move = function (clientX) {
      var rect = box.getBoundingClientRect();
      var p = ((clientX - rect.left) / rect.width) * 100;
      p = Math.max(0, Math.min(100, p));
      range.value = p;
      set(p);
    };
    var start = function (e) {
      dragging = true;
      if (e.clientX !== undefined) move(e.clientX);
    };
    var end = function () { dragging = false; };

    box.addEventListener("pointerdown", function (e) {
      if (e.target === range) return;
      start(e);
      box.setPointerCapture && box.setPointerCapture(e.pointerId);
    });
    box.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      move(e.clientX);
    });
    box.addEventListener("pointerup", end);
    box.addEventListener("pointercancel", end);
    box.addEventListener("pointerleave", end);
  });

  /* ---------------------------------------------------------------- faq */
  document.querySelectorAll(".qa").forEach(function (qa) {
    var btn = qa.querySelector(".qa__q");
    var panel = qa.querySelector(".qa__a");
    if (!btn || !panel) return;

    btn.addEventListener("click", function () {
      var isOpen = qa.classList.contains("is-open");

      /* one open panel at a time */
      document.querySelectorAll(".qa.is-open").forEach(function (other) {
        if (other === qa) return;
        other.classList.remove("is-open");
        other.querySelector(".qa__q").setAttribute("aria-expanded", "false");
        other.querySelector(".qa__a").style.height = "0px";
      });

      if (isOpen) {
        panel.style.height = panel.scrollHeight + "px";
        requestAnimationFrame(function () { panel.style.height = "0px"; });
        qa.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      } else {
        qa.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
        panel.style.height = panel.scrollHeight + "px";
      }
    });

    panel.addEventListener("transitionend", function (e) {
      if (e.propertyName !== "height") return;
      if (qa.classList.contains("is-open")) panel.style.height = "auto";
    });

    window.addEventListener("resize", function () {
      if (qa.classList.contains("is-open")) panel.style.height = "auto";
    });
  });

  /* ------------------------------------------------------------- reveal */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 6, 5) * 45 + "ms";
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add("is-in"); });
  }
})();
