/* =========================================================
   EPASIO – Application (routeur + rendu des pages)
   ========================================================= */
(() => {
  const S = window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const app = $("#app");

  /* ---------------------------------------------------------
     Icônes SVG
     --------------------------------------------------------- */
  const ICONS = {
    excavator: '<path d="M3 17h11v3H3zM5 17v-4h6l2 4M11 13l3-7 5 2-2 4M19 8l2 5h-3" />',
    truck: '<path d="M2 6h11v10H2zM13 10h5l3 3v3h-8z"/><circle cx="6" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
    mine: '<path d="M3 20l6-11 4 6 2-3 6 8z"/><path d="M14 4l3 3m0-3l-3 3"/>',
    sand: '<path d="M3 19h18M5 19c1-5 4-9 7-9s6 4 7 9"/><circle cx="9" cy="6" r="1"/><circle cx="14" cy="4" r="1"/><circle cx="16" cy="8" r="1"/>',
    handshake: '<path d="M2 12l4-4 4 2 4-3 4 3 4 2M6 8v6l5 4 2-1 4-3 3-2"/><path d="M11 18l-2-2M14 16l-2-2"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14c2.8 0 5 2.2 5 5"/>',
    home: '<path d="M3 11l9-7 9 7v9H3z"/><path d="M10 20v-5h4v5"/>',
    phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0114 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M5 12l5 5L20 7"/>',
    quote: '<path d="M7 17c-2 0-3-1.5-3-4 0-3 2-6 5-7l.5 1.2C7.8 8 7 9.5 7 11h2v6zM17 17c-2 0-3-1.5-3-4 0-3 2-6 5-7l.5 1.2C17.8 8 17 9.5 17 11h2v6z"/>',
    chevL: '<path d="M15 5l-7 7 7 7"/>',
    chevR: '<path d="M9 5l7 7-7 7"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 014 0v4M12 10v7"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  };
  // Seuls les symboles nécessaires aux commandes restent (thème, flèches du slider).
  // Toutes les autres icônes décoratives ont été retirées du site.
  const CONTROL_ICONS = ["sun", "moon", "chevL", "chevR"];
  const icon = (name, size = 24) => !CONTROL_ICONS.includes(name) ? "" :
    `<svg class="icon" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;

  const link = (path, label, cls = "", attrs = "") =>
    `<a href="#${path}" class="${cls}" ${attrs}>${label}</a>`;

  /* ---------------------------------------------------------
     En-tête
     --------------------------------------------------------- */
  function renderHeader() {
    const items = S.nav.map(item => item.children ? `
      <li class="nav__item has-sub">
        <a href="#${item.path}" class="nav__link" data-path="${item.path}">${item.label}
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 9l6 6 6-6"/></svg>
        </a>
        <ul class="nav__sub">
          ${item.children.map(c => `<li><a href="#${c.path}" data-path="${c.path}">${c.label}</a></li>`).join("")}
        </ul>
      </li>` : `
      <li class="nav__item"><a href="#${item.path}" class="nav__link" data-path="${item.path}">${item.label}</a></li>`
    ).join("");

    $("#header").innerHTML = `
      <div class="container header__inner">
        <a href="#/" class="logo" aria-label="EPASIO – accueil">
          <img src="${S.brand.logo}" alt="EPASIO">
        </a>
        <nav class="nav" id="nav" aria-label="Navigation principale">
          <ul class="nav__list">${items}</ul>
        </nav>
        <div class="header__actions">
          <button class="theme-toggle" id="themeToggle" aria-label="Changer de thème">
            <span class="theme-toggle__sun">${icon("sun", 20)}</span>
            <span class="theme-toggle__moon">${icon("moon", 20)}</span>
          </button>
          <button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
        </div>
      </div>`;

    const burger = $("#burger");
    burger.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-open");
      burger.setAttribute("aria-expanded", open);
    });
    $("#nav").addEventListener("click", e => {
      if (e.target.closest("a")) document.body.classList.remove("menu-open");
    });
    $("#themeToggle").addEventListener("click", toggleTheme);
  }

  /* ---------------------------------------------------------
     Pied de page
     --------------------------------------------------------- */
  function renderFooter() {
    const c = S.contact;
    $("#footer").innerHTML = `
      <div class="footer__glow"></div>
      <div class="container">
        <div class="footer__cta" data-reveal="up">
          <h2>Un projet minier ou de chantier ?<br><span class="text-accent">Parlons-en.</span></h2>
          <a href="#/contact" class="btn btn--primary btn--lg" data-magnetic>Nous contacter ${icon("arrow", 18)}</a>
        </div>
        <div class="footer__grid">
          <div class="footer__brand">
            <img src="${S.brand.logo}" alt="EPASIO" class="footer__logo">
            <p>Location d'engins, exploitation minière, transport de minerais et fourniture de matériaux BTP.</p>
            <div class="socials">
              <a href="${c.facebook}" target="_blank" rel="noopener">Facebook</a>
              <a href="${c.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
            </div>
          </div>
          <div>
            <h4>Navigation</h4>
            <ul class="footer__links">
              <li>${link("/", "Accueil")}</li>
              <li>${link("/entreprise", "Qui sommes-nous ?")}</li>
              <li>${link("/services", "Nos services")}</li>
              <li>${link("/realisations", "Réalisations")}</li>
              <li>${link("/contact", "Contacts")}</li>
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul class="footer__links">
              ${S.services.map(s => `<li>${link("/services", s.title.split(" – ")[0])}</li>`).join("")}
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul class="footer__contact">
              <li><small>Adresse</small><span>${c.location}</span></li>
              <li><small>Téléphone</small><a href="${c.phoneHref}">${c.phone}</a></li>
              <li><small>E-mail</small><a href="mailto:${c.email}">${c.email}</a></li>
            </ul>
          </div>
        </div>
        <div class="footer__bottom">
          <p>© ${new Date().getFullYear()} EPASIO. Tous droits réservés.</p>
          <p>Ouagadougou · Burkina Faso</p>
        </div>
      </div>`;
  }

  /* ---------------------------------------------------------
     Blocs réutilisables
     --------------------------------------------------------- */
  const sectionHead = (kicker, title, text = "", center = true) => `
    <div class="section-head ${center ? "is-center" : ""}">
      <span class="kicker" data-reveal="up">${kicker}</span>
      <h2 data-reveal="up" data-delay="80">${title}</h2>
      ${text ? `<p data-reveal="up" data-delay="160">${text}</p>` : ""}
    </div>`;

  const pageHero = (kicker, title, text, image) => `
    <section class="page-hero">
      <div class="page-hero__bg"><img src="${image}" alt="" data-parallax="0.2"></div>
      <div class="page-hero__overlay"></div>
      <div class="container page-hero__content">
        <nav class="crumbs" data-reveal="up">${link("/", "Accueil")} <span>/</span> ${kicker}</nav>
        <h1 data-split><span class="line">${title}</span></h1>
        <p data-reveal="up" data-delay="500">${text}</p>
      </div>
      <div class="page-hero__shape"></div>
    </section>`;

  const partnersMarquee = () => `
    <section class="section section--tight partners">
      <div class="container">
        <p class="partners__label" data-reveal="up">Ils nous font confiance</p>
      </div>
      <div class="marquee" data-reveal="fade">
        <div class="marquee__track">
          ${[...S.partners, ...S.partners, ...S.partners, ...S.partners].map(p =>
            `<div class="marquee__item" title="${p.name}"><img src="${p.logo}" alt="${p.name}" loading="lazy"></div>`).join("")}
        </div>
      </div>
    </section>`;

  /* ---------------------------------------------------------
     PAGE : Accueil
     --------------------------------------------------------- */
  function pageHome() {
    const h = S.hero;
    return `
    <section class="hero">
      <div class="hero__bg" id="heroSlides">
        ${h.slides.map((s, i) => `
          <div class="hero__slide ${i === 0 ? "is-active" : ""}">
            <img src="${s.src}" srcset="${s.mobile} 1000w, ${s.src} 1920w" sizes="100vw"
                 alt="${s.alt}" style="object-position:${s.pos || "50% 50%"}"
                 ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
          </div>`).join("")}
      </div>
      <div class="hero__dots" id="heroDots" style="--slide-time:${h.slideTime}ms" role="tablist" aria-label="Photos">
        ${h.slides.map((s, i) => `<button class="hero__dot ${i === 0 ? "is-active" : ""}" data-i="${i}" aria-label="Photo ${i + 1} : ${s.alt}"><span></span></button>`).join("")}
      </div>
      <div class="hero__overlay"></div>
      <canvas id="dust" class="hero__dust"></canvas>
      <div class="container hero__content">
        <span class="kicker kicker--light" data-reveal="up"><span class="pulse"></span>${h.kicker}</span>
        <h1 class="hero__title" data-split>
          ${h.title.map((l, i) => `<span class="line ${i === 2 ? "text-accent" : ""}">${l}</span>`).join("")}
        </h1>
        <p class="hero__text" data-reveal="up" data-delay="900">${h.text}</p>
        <div class="hero__actions" data-reveal="up" data-delay="1050">
          <a href="#/entreprise" class="btn btn--primary btn--lg" data-magnetic>En savoir plus ${icon("arrow", 18)}</a>
          <a href="#/contact" class="btn btn--ghost btn--lg" data-magnetic>Contactez-nous</a>
        </div>
      </div>
      <div class="hero__scroll" aria-hidden="true"><span></span></div>
      <nav class="hero__strip" aria-label="Nos activités">
        <div class="container hero__strip-grid">
          ${S.services.map((s, i) => `
            <a href="#/services" class="strip-item" style="--n:${i}">
              <span class="strip-item__thumb"><img src="${s.image}" alt="" loading="lazy"></span>
              <span class="strip-item__text">
                <small>0${i + 1}</small>
                <strong>${s.label}</strong>
                <span>${s.tag}</span>
              </span>
              <span class="strip-item__arrow">${icon("arrow", 16)}</span>
            </a>`).join("")}
        </div>
      </nav>
    </section>

    <section class="photo-band" aria-label="Nos engins en photos">
      <div class="photo-band__track">
        ${[...S.gallery, ...S.gallery].map((g, i) => `
          <figure class="photo-band__item" ${i >= S.gallery.length ? 'aria-hidden="true"' : ""}>
            <img src="${g.src}" alt="${i < S.gallery.length ? g.caption : ""}" loading="lazy" decoding="async">
            <figcaption>${g.caption}</figcaption>
          </figure>`).join("")}
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${sectionHead("Nos services", "Ce que nous faisons pour vous", "Des prestations complètes pour les secteurs minier, industriel et du BTP.")}
        <div class="services-grid" data-stagger="110">
          ${S.services.map((s, i) => `
            <a href="#/services" class="service-card" data-reveal="up" data-tilt="4">
              <div class="service-card__img">
                <img src="${s.image}" alt="" loading="lazy">
              </div>
              <div class="service-card__body">
                <span class="service-card__icon">0${i + 1}</span>
                <h3>${s.title}</h3>
                <p>${s.short}</p>
                <span class="service-card__more">Découvrir ${icon("arrow", 16)}</span>
              </div>
            </a>`).join("")}
        </div>
        <div class="center mt-lg" data-reveal="up">
          <a href="#/services" class="btn btn--outline" data-magnetic>Tous nos services ${icon("arrow", 18)}</a>
        </div>
      </div>
    </section>

    <section class="section section--dark about">
      <div class="container about__grid">
        <div class="about__media" data-reveal="left">
          <div class="about__img about__img--main"><img src="${S.why[2].image}" alt="Engins EPASIO sur chantier" loading="lazy"></div>
          <div class="about__img about__img--sub" data-reveal="zoom" data-delay="300"><img src="${S.why[5].image}" alt="" loading="lazy"></div>
          <div class="about__badge" data-reveal="zoom" data-delay="500"><span>Sécurité &amp;<br>conformité</span></div>
        </div>
        <div class="about__content">
          <span class="kicker" data-reveal="up">Qui sommes-nous</span>
          <h2 data-reveal="up" data-delay="80">${S.about.title}</h2>
          <p data-reveal="up" data-delay="160">${S.about.text}</p>
          <ul class="checklist" data-stagger="90">
            ${["Parc d'engins moderne et entretenu", "Équipe expérimentée et qualifiée", "Respect des délais et des normes", "Solutions sur mesure"].map(t =>
              `<li data-reveal="up">${icon("check", 18)}${t}</li>`).join("")}
          </ul>
          <a href="#/entreprise" class="btn btn--primary" data-reveal="up" data-magnetic>En savoir plus ${icon("arrow", 18)}</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${sectionHead("Pourquoi nous choisir ?", "Six raisons de travailler avec EPASIO")}
        <div class="why-grid" data-stagger="90">
          ${S.why.map((w, i) => `
            <article class="why-card" data-reveal="up">
              <div class="why-card__img"><img src="${w.image}" alt="" loading="lazy"></div>
              <div class="why-card__body">
                <span class="why-card__num">0${i + 1}</span>
                <h3>${w.title}</h3>
                <p>${w.text}</p>
              </div>
            </article>`).join("")}
        </div>
      </div>
    </section>

    <section class="section section--alt values">
      <div class="container">
        ${sectionHead(S.values.kicker, S.values.title)}
        <div class="values-grid" data-stagger="120">
          ${S.values.items.map((v, k) => `
            <div class="value-card" data-reveal="up" data-tilt="4">
              <div class="value-card__img"><img src="${v.image}" alt="" loading="lazy"></div>
              <div class="value-card__body">
                <span class="value-card__icon">0${k + 1}</span>
                <h3>${v.title}</h3>
                <p>${v.text}</p>
              </div>
            </div>`).join("")}
        </div>
      </div>
    </section>

    ${homeProjects()}

    ${partnersMarquee()}

    <section class="section testimonials">
      <div class="container">
        ${sectionHead("Témoignages", "Ce que disent nos partenaires", "La satisfaction de nos clients et de nos collaborateurs est notre priorité.")}
        <div class="slider" data-slider data-reveal="up">
          <div class="slider__viewport">
            <div class="slider__track">
              ${S.testimonials.map(t => `
                <figure class="testimonial">
                  <span class="testimonial__quote" aria-hidden="true">“</span>
                  <blockquote>${t.text}</blockquote>
                  <figcaption>
                    <img src="${t.image}" alt="" loading="lazy">
                    <div><strong>${t.role}</strong><span>${t.company}</span></div>
                  </figcaption>
                </figure>`).join("")}
            </div>
          </div>
          <div class="slider__controls">
            <button class="slider__prev" aria-label="Précédent">${icon("chevL", 20)}</button>
            <div class="slider__dots"></div>
            <button class="slider__next" aria-label="Suivant">${icon("chevR", 20)}</button>
          </div>
        </div>
      </div>
    </section>`;
  }

  /* ---------------------------------------------------------
     PAGE : Qui sommes-nous ?
     --------------------------------------------------------- */
  function pageCompany() {
    const c = S.company;
    return `
    ${pageHero("Qui sommes-nous ?", "Qui sommes-nous ?","Un partenaire engagé au service des secteurs minier et du BTP.", S.why[0].image)}

    <section class="section">
      <div class="container intro-grid">
        <div>
          <span class="kicker" data-reveal="up">L'entreprise</span>
          <h2 data-reveal="up" data-delay="80">Logistique, mines &amp; BTP : <span class="text-accent">un seul partenaire</span></h2>
          <p class="lead" data-reveal="up" data-delay="160">${c.intro}</p>
        </div>
        <div class="mission-card" data-reveal="right" data-tilt="4">
          <span class="mission-card__kicker">Ce qui nous guide</span>
          <h3>Notre mission</h3>
          <p>${c.mission}</p>
        </div>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container">
        ${sectionHead("Pourquoi nous choisir ?", "Un partenaire qui comprend vos enjeux", c.whyIntro)}
        <div class="feature-list" data-stagger="100">
          ${c.why.map((w, i) => `
            <div class="feature" data-reveal="up">
              <span class="feature__num">0${i + 1}</span>
              <div>
                <h3>${w.title}</h3>
                <p>${w.text}</p>
              </div>
            </div>`).join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${sectionHead("Nos partenariats", "Comment nous gérons nos partenariats", c.partnershipIntro)}
        <ol class="timeline" id="timeline">
          <span class="timeline__line"><span class="timeline__fill"></span></span>
          ${c.partnership.map((p, i) => `
            <li class="timeline__item ${i % 2 ? "is-right" : ""}" data-reveal="${i % 2 ? "right" : "left"}">
              <span class="timeline__dot">${i + 1}</span>
              <div class="timeline__card">
                <h3>${p.title}</h3>
                <p>${p.text}</p>
              </div>
            </li>`).join("")}
        </ol>
      </div>
    </section>

    <section class="section section--dark values">
      <div class="container">
        ${sectionHead(S.values.kicker, S.values.title)}
        <div class="values-grid" data-stagger="120">
          ${S.values.items.map((v, k) => `
            <div class="value-card" data-reveal="up" data-tilt="4">
              <div class="value-card__img"><img src="${v.image}" alt="" loading="lazy"></div>
              <div class="value-card__body">
                <span class="value-card__icon">0${k + 1}</span>
                <h3>${v.title}</h3>
                <p>${v.text}</p>
              </div>
            </div>`).join("")}
        </div>
      </div>
    </section>

    ${partnersMarquee()}`;
  }

  /* ---------------------------------------------------------
     PAGE : Nos services
     --------------------------------------------------------- */
  function pageServices() {
    const steps = [
      ["Prise de contact", "Vous nous présentez votre projet et vos besoins."],
      ["Analyse & devis", "Nous étudions vos contraintes et vous proposons une offre adaptée."],
      ["Mobilisation", "Engins, équipes et logistique sont déployés sur votre site."],
      ["Suivi", "Nous assurons un suivi rapproché jusqu'à la fin de la mission."],
    ];
    return `
    ${pageHero("Nos services", "Nos services", "Des solutions complètes, de la location d'engins au transport de minerais.", S.services[0].image)}

    <section class="section">
      <div class="container">
        <nav class="service-tabs" data-reveal="up" aria-label="Services">
          ${S.services.map((s, i) => `<a href="#/services" data-scroll="${s.id}" class="service-tab"><img src="${s.image}" alt="" loading="lazy"><span><small>0${i + 1}</small>${s.label}</span></a>`).join("")}
        </nav>
        ${S.services.map((s, i) => `
          <article class="service-row ${i % 2 ? "is-reverse" : ""}" id="svc-${s.id}">
            <div class="service-row__media" data-reveal="${i % 2 ? "right" : "left"}">
              <img src="${s.image}" alt="${s.title}" loading="lazy">
              <span class="service-row__num">0${i + 1}</span>
            </div>
            <div class="service-row__content">
              <span class="kicker" data-reveal="up">Service 0${i + 1}</span>
              <h2 data-reveal="up" data-delay="80">${s.title}</h2>
              <p data-reveal="up" data-delay="160">${s.long}</p>
              <ul class="checklist" data-stagger="90">
                ${s.points.map(p => `<li data-reveal="up">${icon("check", 18)}${p}</li>`).join("")}
              </ul>
              <a href="#/contact" class="btn btn--primary" data-reveal="up" data-magnetic>Demander un devis ${icon("arrow", 18)}</a>
            </div>
          </article>`).join("")}
      </div>
    </section>

    <section class="section section--dark">
      <div class="container">
        ${sectionHead("Notre méthode", "Comment se déroule une mission")}
        <div class="steps" data-stagger="140">
          ${steps.map(([t, d], i) => `
            <div class="step" data-reveal="up">
              <span class="step__num">${i + 1}</span>
              <h3>${t}</h3>
              <p>${d}</p>
            </div>`).join("")}
        </div>
      </div>
    </section>`;
  }

  /* ---------------------------------------------------------
     PAGE : Réalisations
     --------------------------------------------------------- */
  const serviceById = id => S.services.find(s => s.id === id) || { label: id, icon: "star" };
  const demoBadge = () => S.realisationsDemo ? `<span class="badge-demo">Exemple</span>` : "";

  const projectCard = (p, i) => {
    const svc = serviceById(p.category);
    return `
      <article class="project" data-cat="${p.category}" data-reveal="up" data-index="${i}" tabindex="0" role="button" aria-label="Voir le projet : ${p.title}">
        <div class="project__img">
          <img src="${p.image}" alt="" loading="lazy">
          <span class="project__cat">${icon(svc.icon, 16)} ${svc.label}</span>
          ${demoBadge()}
          <span class="project__zoom">Voir le projet</span>
        </div>
        <div class="project__body">
          <div class="project__meta"><span>${icon("pin", 15)} ${p.location}</span><span>${p.year}</span></div>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
        </div>
      </article>`;
  };

  function pageProjects() {
    const cats = [...new Set(S.realisations.map(p => p.category))];
    return `
    ${pageHero("Réalisations", "Nos réalisations", "Quelques missions menées pour nos clients des secteurs minier et du BTP.", S.why[2].image)}

    <section class="section">
      <div class="container">
        ${S.realisationsDemo ? `<p class="demo-note" data-reveal="up">${icon("star", 16)} Projets d'exemple : les vraies réalisations d'EPASIO seront bientôt publiées.</p>` : ""}
        <div class="filters" data-reveal="up" role="tablist" aria-label="Filtrer par activité">
          <button class="filter is-active" data-filter="all">Tous <small>${S.realisations.length}</small></button>
          ${cats.map(c => `<button class="filter" data-filter="${c}">${serviceById(c).label} <small>${S.realisations.filter(p => p.category === c).length}</small></button>`).join("")}
        </div>
        <div class="projects-grid" id="projectsGrid" data-stagger="90">
          ${S.realisations.map(projectCard).join("")}
        </div>
      </div>
    </section>

    <section class="section section--dark">
      <div class="container center">
        <span class="kicker" data-reveal="up">Votre projet</span>
        <h2 data-reveal="up" data-delay="80">Et si votre chantier était le prochain ?</h2>
        <p class="cta-text" data-reveal="up" data-delay="160">Parlez-nous de vos besoins : nous vous proposons une solution adaptée.</p>
        <a href="#/contact" class="btn btn--primary btn--lg" data-reveal="up" data-delay="240" data-magnetic>Nous contacter ${icon("arrow", 18)}</a>
      </div>
    </section>

    <div class="modal" id="projectModal" aria-hidden="true">
      <div class="modal__backdrop" data-close></div>
      <div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <button class="modal__close" data-close aria-label="Fermer">&times;</button>
        <div class="modal__content"></div>
      </div>
    </div>`;
  }

  function bindProjects() {
    // Sur l'accueil, un clic sur un projet mène à la page Réalisations
    document.querySelectorAll(".projects-grid--home .project").forEach(c => {
      const go = () => { location.hash = "#/realisations"; };
      c.addEventListener("click", go);
      c.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
    });
    const grid = $("#projectsGrid");
    if (!grid) return;
    const cards = [...grid.children];

    // Filtres avec animation sortie / entrée
    document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach(b => b.classList.toggle("is-active", b === btn));
      const f = btn.dataset.filter;
      cards.forEach(c => c.classList.add("is-leaving"));
      setTimeout(() => {
        let k = 0;
        cards.forEach(c => {
          const show = f === "all" || c.dataset.cat === f;
          c.hidden = !show;
          c.classList.remove("is-leaving");
          if (show) { c.style.animationDelay = (k++ * 70) + "ms"; c.classList.remove("is-entering"); void c.offsetWidth; c.classList.add("is-entering"); }
        });
      }, 280);
    }));

    // Fenêtre de détail
    const modal = $("#projectModal");
    const content = modal.querySelector(".modal__content");
    const open = i => {
      const p = S.realisations[i], svc = serviceById(p.category);
      content.innerHTML = `
        <div class="modal__img"><img src="${p.image}" alt="">${demoBadge()}</div>
        <div class="modal__body">
          <span class="project__cat project__cat--inline">${icon(svc.icon, 16)} ${svc.label}</span>
          <h2 id="modalTitle">${p.title}</h2>
          <ul class="modal__facts">
            <li>${icon("users", 18)}<span><small>Client</small>${p.client}</span></li>
            <li>${icon("pin", 18)}<span><small>Lieu</small>${p.location}</span></li>
            <li>${icon("star", 18)}<span><small>Année · durée</small>${p.year} · ${p.duration}</span></li>
          </ul>
          <p>${p.summary}</p>
          <p>${p.details}</p>
          <div class="modal__figures">
            ${p.figures.map(([v, l]) => `<div><strong>${v}</strong><span>${l}</span></div>`).join("")}
          </div>
          <a href="#/contact" class="btn btn--primary" data-close-nav>Un projet similaire ? Contactez-nous ${icon("arrow", 18)}</a>
        </div>`;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      modal.querySelector(".modal__close").focus();
    };
    const close = () => {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };
    grid.addEventListener("click", e => { const c = e.target.closest(".project"); if (c) open(+c.dataset.index); });
    grid.addEventListener("keydown", e => {
      const c = e.target.closest(".project");
      if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(+c.dataset.index); }
    });
    modal.addEventListener("click", e => {
      if (e.target.closest("[data-close]")) close();
      if (e.target.closest("[data-close-nav]")) close();
    });
    const onKey = e => { if (e.key === "Escape" && modal.classList.contains("is-open")) close(); };
    addEventListener("keydown", onKey);
    FX.onCleanup(() => { removeEventListener("keydown", onKey); document.body.style.overflow = ""; });
  }

  /* Diaporama de l'accueil : fondu enchaîné + zoom lent, barres cliquables */
  function bindHeroSlides() {
    const wrap = $("#heroSlides"), dotsWrap = $("#heroDots");
    if (!wrap) return;
    const slides = [...wrap.children], dots = [...dotsWrap.children];
    const time = S.hero.slideTime || 6000;
    let index = 0, timer = null;

    const go = i => {
      const prev = index;
      index = (i + slides.length) % slides.length;
      if (prev !== index) {
        slides[prev].classList.remove("is-active");
        slides[prev].classList.add("is-leaving");
        setTimeout(() => slides[prev].classList.remove("is-leaving"), 1500);
      }
      // relance le zoom et l'animation de la barre
      slides[index].classList.remove("is-active"); void slides[index].offsetWidth;
      slides[index].classList.add("is-active");
      dots.forEach((d, k) => {
        d.classList.toggle("is-done", k < index);
        d.classList.remove("is-active"); void d.offsetWidth;
        d.classList.toggle("is-active", k === index);
      });
    };
    const start = () => {
      clearInterval(timer);
      if (FX.reduced || slides.length < 2) return;
      timer = setInterval(() => go(index + 1), time);
    };
    dotsWrap.addEventListener("click", e => {
      const b = e.target.closest(".hero__dot");
      if (b) { go(+b.dataset.i); start(); }
    });
    // Pause quand l'onglet n'est pas visible (économise la batterie)
    const onVis = () => { if (document.hidden) { clearInterval(timer); dotsWrap.classList.add("is-paused"); } else { dotsWrap.classList.remove("is-paused"); go(index); start(); } };
    document.addEventListener("visibilitychange", onVis);
    // Précharge la photo suivante pour un fondu sans à-coup
    slides.slice(1).forEach(s => { const img = s.querySelector("img"); img.loading = "eager"; });

    start();
    FX.onCleanup(() => { clearInterval(timer); document.removeEventListener("visibilitychange", onVis); });
  }

  /* Aperçu sur l'accueil : les 3 projets les plus récents */
  const homeProjects = () => `
    <section class="section section--alt">
      <div class="container">
        ${sectionHead("Nos réalisations", "Des missions menées sur le terrain", "Un aperçu des chantiers et des sites sur lesquels nous intervenons.")}
        <div class="projects-grid projects-grid--home" data-stagger="110">
          ${S.realisations.slice(0, 3).map(projectCard).join("")}
        </div>
        <div class="center mt-lg" data-reveal="up">
          <a href="#/realisations" class="btn btn--outline" data-magnetic>Toutes nos réalisations ${icon("arrow", 18)}</a>
        </div>
      </div>
    </section>`;

  /* ---------------------------------------------------------
     PAGE : Contacts
     --------------------------------------------------------- */
  function pageContact() {
    const c = S.contact;
    const d = 0.01;
    const bbox = [c.lng - d, c.lat - d, c.lng + d, c.lat + d].join(",");
    return `
    ${pageHero("Contacts", "Contactez-nous", "Une question, un devis, un projet ? Notre équipe vous répond rapidement.", S.why[4].image)}

    <section class="section">
      <div class="container">
        <div class="contact-cards" data-stagger="120">
          <a class="contact-card" href="${c.phoneHref}" data-reveal="up" data-tilt="5">
            <span class="contact-card__kicker">Appelez-nous</span>
            <h3>Téléphone</h3><p>${c.phone}</p>
          </a>
          <a class="contact-card" href="mailto:${c.email}" data-reveal="up" data-tilt="5">
            <span class="contact-card__kicker">Écrivez-nous</span>
            <h3>E-mail</h3><p>${c.email}</p>
          </a>
          <a class="contact-card" href="https://www.google.com/maps?q=${c.lat},${c.lng}" target="_blank" rel="noopener" data-reveal="up" data-tilt="5">
            <span class="contact-card__kicker">Venez nous voir</span>
            <h3>Adresse</h3><p>${c.location}</p>
          </a>
        </div>

        <div class="contact-grid">
          <form class="form" id="contactForm" novalidate data-reveal="left">
            <h2>Envoyez-nous un message</h2>
            <p class="form__intro">Les champs marqués d'un * sont obligatoires.</p>
            <div class="form__row">
              <div class="field">
                <input id="f-name" name="name" type="text" placeholder=" " required autocomplete="name">
                <label for="f-name">Votre nom *</label>
                <small class="field__error">Veuillez indiquer votre nom.</small>
              </div>
              <div class="field">
                <input id="f-email" name="email" type="email" placeholder=" " required autocomplete="email">
                <label for="f-email">Votre e-mail *</label>
                <small class="field__error">Adresse e-mail invalide.</small>
              </div>
            </div>
            <div class="field">
              <select id="f-subject" name="subject" required>
                <option value="" disabled selected hidden></option>
                ${S.services.map(s => `<option>${s.title}</option>`).join("")}
                <option>Autre demande</option>
              </select>
              <label for="f-subject">Objet *</label>
              <small class="field__error">Veuillez choisir un objet.</small>
            </div>
            <div class="field">
              <textarea id="f-message" name="message" rows="5" placeholder=" "></textarea>
              <label for="f-message">Votre message (facultatif)</label>
            </div>
            <button type="submit" class="btn btn--primary btn--lg btn--block" data-magnetic>
              <span class="btn__label">Envoyer le message</span> ${icon("arrow", 18)}
            </button>
          </form>

          <div class="map" data-reveal="right">
            <iframe title="Localisation EPASIO – Ouaga 2000" loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${c.lat},${c.lng}"></iframe>
            <div class="map__card">
              ${icon("pin", 22)}
              <div><strong>EPASIO</strong><span>${c.location}</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>`;
  }

  /* Formulaire : validation animée puis ouverture du client mail */
  function bindContactForm() {
    const form = $("#contactForm");
    if (!form) return;
    const rules = {
      name: v => v.trim().length >= 2,
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
      subject: v => v !== "",
    };
    const check = el => {
      const ok = !rules[el.name] || rules[el.name](el.value);
      el.closest(".field").classList.toggle("is-invalid", !ok);
      return ok;
    };
    form.querySelectorAll("input, select, textarea").forEach(el => {
      el.addEventListener("blur", () => check(el));
      el.addEventListener("input", () => el.closest(".field").classList.contains("is-invalid") && check(el));
      el.addEventListener("change", () => el.closest(".field").classList.toggle("has-value", !!el.value));
    });
    form.addEventListener("submit", e => {
      e.preventDefault();
      const fields = [...form.querySelectorAll("[name]")];
      const valid = fields.map(check).every(Boolean);
      if (!valid) {
        form.classList.remove("shake"); void form.offsetWidth; form.classList.add("shake");
        toast("Merci de compléter les champs obligatoires.", "error");
        return;
      }
      const data = Object.fromEntries(new FormData(form));
      const body = `Nom : ${data.name}\nE-mail : ${data.email}\n\n${data.message || ""}`;
      const btn = form.querySelector("button[type=submit]");
      btn.classList.add("is-loading");
      setTimeout(() => {
        window.location.href = `mailto:${S.contact.email}?subject=${encodeURIComponent("[Site web] " + data.subject)}&body=${encodeURIComponent(body)}`;
        btn.classList.remove("is-loading");
        form.reset();
        form.querySelectorAll(".field").forEach(f => f.classList.remove("has-value"));
        toast("Votre messagerie s'ouvre pour finaliser l'envoi. Merci !", "success");
      }, 700);
    });
  }

  /* Page 404 */
  const pageNotFound = () => `
    <section class="notfound">
      <div class="container center">
        <h1 data-split><span class="line">404</span></h1>
        <p data-reveal="up" data-delay="400">Cette page n'existe pas ou a été déplacée.</p>
        <a href="#/" class="btn btn--primary" data-reveal="up" data-delay="550" data-magnetic>Retour à l'accueil</a>
      </div>
    </section>`;

  /* ---------------------------------------------------------
     Routeur (hash) avec transition « rideau »
     --------------------------------------------------------- */
  const routes = {
    "/": { view: pageHome, title: "EPASIO – Logistique, Mines & BTP" },
    "/entreprise": { view: pageCompany, title: "Qui sommes-nous ? – EPASIO" },
    "/services": { view: pageServices, title: "Nos services – EPASIO" },
    "/realisations": { view: pageProjects, title: "Nos réalisations – EPASIO" },
    "/contact": { view: pageContact, title: "Contacts – EPASIO" },
  };
  const currentPath = () => (location.hash.replace(/^#/, "") || "/").split("?")[0];
  let first = true, busy = false;

  async function navigate() {
    if (busy) return;
    busy = true;
    const path = currentPath();
    const route = routes[path] || { view: pageNotFound, title: "Page introuvable – EPASIO" };
    const curtain = $("#curtain");

    if (!first && !FX.reduced) {
      curtain.className = "curtain is-in";
      await wait(550);
    }

    FX.reset();
    app.innerHTML = route.view();
    document.title = route.title;
    window.scrollTo(0, 0);
    setActiveNav(path);
    FX.init(app);
    FX.init($("#footer"));
    FX.magnetic($("#header"));
    bindContactForm();
    bindServiceTabs();
    bindTimeline();
    bindProjects();
    bindHeroSlides();
    app.focus({ preventScroll: true });

    if (!first && !FX.reduced) {
      curtain.className = "curtain is-out";
      await wait(600);
      curtain.className = "curtain";
    }
    first = false;
    busy = false;
    // Si l'utilisateur a cliqué ailleurs pendant la transition, on suit
    if (currentPath() !== path) navigate();
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));

  function setActiveNav(path) {
    document.querySelectorAll("#nav [data-path]").forEach(a => {
      a.classList.toggle("is-active", a.dataset.path === path);
    });
  }

  /* Navigation interne de la page services */
  function bindServiceTabs() {
    document.querySelectorAll("[data-scroll]").forEach(a => a.addEventListener("click", e => {
      e.preventDefault();
      const target = document.getElementById("svc-" + a.dataset.scroll);
      if (target) window.scrollTo({ top: target.offsetTop - 110, behavior: "smooth" });
    }));
  }

  /* Ligne de la timeline qui se remplit au scroll */
  function bindTimeline() {
    const tl = $("#timeline");
    if (!tl) return;
    const fill = tl.querySelector(".timeline__fill");
    const onScroll = () => {
      const r = tl.getBoundingClientRect();
      const p = Math.min(Math.max((innerHeight * 0.7 - r.top) / r.height, 0), 1);
      fill.style.transform = `scaleY(${p})`;
    };
    addEventListener("scroll", onScroll, { passive: true });
    FX.onCleanup(() => removeEventListener("scroll", onScroll));
    onScroll();
  }

  /* ---------------------------------------------------------
     Thème clair / sombre
     --------------------------------------------------------- */
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
  }
  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("epasio-theme", next); } catch (_) {}
  }
  (() => {
    let saved = null;
    try { saved = localStorage.getItem("epasio-theme"); } catch (_) {}
    applyTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  })();

  /* ---------------------------------------------------------
     Toast de notification
     --------------------------------------------------------- */
  let toastTimer;
  function toast(msg, type = "success") {
    const t = $("#toast");
    t.textContent = msg;
    t.className = `toast is-${type} is-visible`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-visible"), 4000);
  }

  /* ---------------------------------------------------------
     Comportements globaux au scroll
     --------------------------------------------------------- */
  function globalScroll() {
    const header = $("#header"), bar = $("#scrollProgress"), top = $("#toTop");
    let lastY = 0;
    const onScroll = () => {
      const y = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      header.classList.toggle("is-scrolled", y > 40);
      header.classList.toggle("is-hidden", y > 300 && y > lastY && !document.body.classList.contains("menu-open"));
      top.classList.toggle("is-visible", y > 600);
      lastY = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    onScroll();
  }

  /* ---------------------------------------------------------
     Démarrage
     --------------------------------------------------------- */
  renderHeader();
  renderFooter();
  globalScroll();
  addEventListener("hashchange", navigate);
  navigate();

  // Le préchargeur disparaît au chargement, ou au plus tard après 3,5 s
  let loaded = false;
  const finishLoading = () => {
    if (loaded) return;
    loaded = true;
    $("#preloader").classList.add("is-done");
    document.body.classList.add("is-loaded");
  };
  addEventListener("load", () => setTimeout(finishLoading, 500));
  setTimeout(finishLoading, 3500);
})();
