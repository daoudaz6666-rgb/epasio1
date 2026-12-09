/* =========================================================
   EPASIO – Moteur d'animations (vanilla JS)
   ========================================================= */
window.FX = (() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cleanups = [];
  const onCleanup = fn => cleanups.push(fn);

  /* Nettoie les écouteurs/boucles de la page précédente */
  function reset() {
    while (cleanups.length) { try { cleanups.pop()(); } catch (_) {} }
  }

  /* ---------- Apparition au scroll (fade / slide / zoom) ---------- */
  function reveal(root = document) {
    const els = root.querySelectorAll("[data-reveal]");
    if (reduced || !("IntersectionObserver" in window)) {
      els.forEach(el => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = el.dataset.delay || 0;
        el.style.transitionDelay = delay + "ms";
        el.classList.add("is-visible");
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
    els.forEach(el => io.observe(el));
    onCleanup(() => io.disconnect());
  }

  /* Stagger automatique : les enfants [data-reveal] d'un [data-stagger] */
  function stagger(root = document) {
    root.querySelectorAll("[data-stagger]").forEach(group => {
      const step = +group.dataset.stagger || 100;
      group.querySelectorAll(":scope > [data-reveal]").forEach((el, i) => {
        if (!el.dataset.delay) el.dataset.delay = i * step;
      });
    });
  }

  /* ---------- Découpage du texte en lettres animées ---------- */
  function splitText(root = document) {
    root.querySelectorAll("[data-split]").forEach(el => {
      if (el.dataset.splitDone) return;
      el.dataset.splitDone = "1";
      const lines = el.querySelectorAll(".line");
      let i = 0;
      (lines.length ? lines : [el]).forEach(line => {
        // On ne coupe pas sur les espaces insécables (ex. « nous ? »)
        const words = line.textContent.trim().split(/[ \t\n\r]+/);
        line.innerHTML = words.map(w =>
          `<span class="word">${[...w].map(c =>
            `<span class="char" style="--i:${i++}">${c}</span>`).join("")}</span>`
        ).join(" ");
      });
      el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
      requestAnimationFrame(() => setTimeout(() => el.classList.add("is-split"), 50));
    });
  }

  /* ---------- Compteurs animés ---------- */
  function counters(root = document) {
    const els = root.querySelectorAll("[data-count]");
    const run = el => {
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || "";
      if (reduced) { el.textContent = target + suffix; return; }
      const dur = 1800, t0 = performance.now();
      const tick = now => {
        const p = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
    }), { threshold: 0.6 });
    els.forEach(el => io.observe(el));
    onCleanup(() => io.disconnect());
  }

  /* ---------- Cartes 3D qui suivent la souris ---------- */
  function tilt(root = document) {
    if (reduced || matchMedia("(hover: none)").matches) return;
    root.querySelectorAll("[data-tilt]").forEach(card => {
      const max = +card.dataset.tilt || 8;
      const move = e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${-y * max}deg) rotateY(${x * max}deg) translateY(-6px)`;
        card.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
        card.style.setProperty("--my", `${(y + 0.5) * 100}%`);
      };
      const leave = () => { card.style.transform = ""; };
      card.addEventListener("mousemove", move);
      card.addEventListener("mouseleave", leave);
      onCleanup(() => { card.removeEventListener("mousemove", move); card.removeEventListener("mouseleave", leave); });
    });
  }

  /* ---------- Boutons magnétiques ---------- */
  function magnetic(root = document) {
    if (reduced || matchMedia("(hover: none)").matches) return;
    root.querySelectorAll("[data-magnetic]").forEach(btn => {
      const move = e => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      };
      const leave = () => { btn.style.transform = ""; };
      btn.addEventListener("mousemove", move);
      btn.addEventListener("mouseleave", leave);
      onCleanup(() => { btn.removeEventListener("mousemove", move); btn.removeEventListener("mouseleave", leave); });
    });
  }

  /* ---------- Parallaxe légère ---------- */
  function parallax(root = document) {
    if (reduced) return;
    const els = [...root.querySelectorAll("[data-parallax]")];
    if (!els.length) return;
    let ticking = false;
    const update = () => {
      const vh = innerHeight;
      els.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const speed = +el.dataset.parallax || 0.15;
        const offset = (r.top + r.height / 2 - vh / 2) * speed;
        el.style.transform = `translate3d(0, ${offset}px, 0) scale(1.12)`;
      });
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } };
    addEventListener("scroll", onScroll, { passive: true });
    update();
    onCleanup(() => removeEventListener("scroll", onScroll));
  }

  /* ---------- Particules de poussière (canvas du hero) ---------- */
  function dust(canvas) {
    if (!canvas || reduced) return;
    const ctx = canvas.getContext("2d");
    let w, h, particles, raf, mouse = { x: -999, y: -999 };
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((w * h) / 14000);
      particles = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.8 + 0.4,
        vx: Math.random() * 0.4 + 0.1, vy: (Math.random() - 0.5) * 0.2,
        a: Math.random() * 0.5 + 0.15,
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 120) { p.x += dx / d * 1.2; p.y += dy / d * 1.2; }
        p.x += p.vx; p.y += p.vy;
        if (p.x > w + 5) p.x = -5;
        if (p.y > h + 5) p.y = -5; else if (p.y < -5) p.y = h + 5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 196, 92, ${p.a})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    const onMove = e => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    resize(); draw();
    addEventListener("resize", resize);
    canvas.parentElement.addEventListener("mousemove", onMove);
    onCleanup(() => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      canvas.parentElement.removeEventListener("mousemove", onMove);
    });
  }

  /* ---------- Slider de témoignages ---------- */
  function slider(el) {
    if (!el) return;
    const track = el.querySelector(".slider__track");
    const slides = [...track.children];
    const dots = el.querySelector(".slider__dots");
    let index = 0, timer;
    dots.innerHTML = slides.map((_, i) =>
      `<button aria-label="Témoignage ${i + 1}" data-i="${i}"></button>`).join("");
    const go = i => {
      index = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      slides.forEach((s, k) => s.classList.toggle("is-active", k === index));
      [...dots.children].forEach((d, k) => d.classList.toggle("is-active", k === index));
    };
    const auto = () => { clearInterval(timer); if (!reduced) timer = setInterval(() => go(index + 1), 6000); };
    dots.addEventListener("click", e => { if (e.target.dataset.i) { go(+e.target.dataset.i); auto(); } });
    el.querySelector(".slider__prev").addEventListener("click", () => { go(index - 1); auto(); });
    el.querySelector(".slider__next").addEventListener("click", () => { go(index + 1); auto(); });
    // Swipe tactile
    let x0 = null;
    track.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    track.addEventListener("touchend", e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) { go(index + (dx < 0 ? 1 : -1)); auto(); }
      x0 = null;
    });
    el.addEventListener("mouseenter", () => clearInterval(timer));
    el.addEventListener("mouseleave", auto);
    go(0); auto();
    onCleanup(() => clearInterval(timer));
  }

  /* Lance tout sur un conteneur fraîchement rendu */
  function init(root) {
    stagger(root);
    reveal(root);
    splitText(root);
    counters(root);
    tilt(root);
    magnetic(root);
    parallax(root);
    dust(root.querySelector("#dust"));
    slider(root.querySelector("[data-slider]"));
  }

  return { init, reset, reduced, magnetic, onCleanup };
})();
