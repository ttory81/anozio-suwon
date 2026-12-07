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

  /* ------------------------------------------------------ works gallery */
  var worksGrid = document.getElementById("worksGrid");
  var lightbox = document.getElementById("lightbox");

  if (worksGrid && lightbox) {
    var tiles = Array.prototype.slice.call(worksGrid.querySelectorAll(".work"));
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".works-tab"));
    var countEl = document.getElementById("worksCount");
    var visible = tiles.slice();
    var index = 0;
    var opener = null;

    var lbImage = document.getElementById("lbImage");
    var lbCaption = document.getElementById("lbCaption");
    var lbCount = document.getElementById("lbCount");
    var lbClose = document.getElementById("lbClose");
    var lbPrev = document.getElementById("lbPrev");
    var lbNext = document.getElementById("lbNext");

    var preload = function (i) {
      if (!visible.length) return;
      var t = visible[(i + visible.length) % visible.length];
      var img = new Image();
      img.src = t.getAttribute("data-full");
    };

    var render = function () {
      var tile = visible[index];
      if (!tile) return;
      var thumb = tile.querySelector("img");
      lbImage.src = tile.getAttribute("data-full");
      lbImage.alt = thumb ? thumb.alt : tile.getAttribute("data-caption");
      lbCaption.textContent = tile.getAttribute("data-caption");
      lbCount.textContent = index + 1 + " / " + visible.length;
      preload(index + 1);
      preload(index - 1);
    };

    var openLightbox = function (tile) {
      opener = tile;
      index = visible.indexOf(tile);
      if (index < 0) index = 0;
      render();
      lightbox.hidden = false;
      document.body.classList.add("is-lb-open");
      if (lbClose) lbClose.focus();
    };

    var closeLightbox = function () {
      lightbox.hidden = true;
      document.body.classList.remove("is-lb-open");
      lbImage.removeAttribute("src");
      if (opener && typeof opener.focus === "function") opener.focus();
    };

    var step = function (dir) {
      if (visible.length < 2) return;
      index = (index + dir + visible.length) % visible.length;
      render();
    };

    tiles.forEach(function (tile) {
      tile.addEventListener("click", function () { openLightbox(tile); });
    });

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var filter = tab.getAttribute("data-filter");
        tabs.forEach(function (t) {
          var on = t === tab;
          t.classList.toggle("is-active", on);
          t.setAttribute("aria-selected", on ? "true" : "false");
        });
        visible = tiles.filter(function (tile) {
          var show = filter === "all" || tile.getAttribute("data-site") === filter;
          tile.hidden = !show;
          return show;
        });
        if (countEl) countEl.textContent = visible.length + "장";
      });
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () { step(-1); });
    if (lbNext) lbNext.addEventListener("click", function () { step(1); });

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (lightbox.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); closeLightbox(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    });

    /* swipe on touch devices */
    var startX = 0;
    var startY = 0;
    var tracking = false;
    lightbox.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      tracking = true;
      startX = e.clientX;
      startY = e.clientY;
    });
    lightbox.addEventListener("pointerup", function (e) {
      if (!tracking) return;
      tracking = false;
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    });
    lightbox.addEventListener("pointercancel", function () { tracking = false; });
  }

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
