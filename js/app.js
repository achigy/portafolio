(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  let currentView = "index";
  let isTransitioning = false;

  // Elementos clave
  const stage = document.getElementById("magazineStage");
  const menuOverlay = document.getElementById("tornMenuOverlay");
  const menuOpenBtn = document.getElementById("menuOpenBtn");
  const menuCloseBtn = document.getElementById("menuCloseBtn");
  const wipeCurtain = document.getElementById("paperWipeCurtain");
  const replayIntroBtn = document.getElementById("replayIntroBtn");
  const headerBrandBtn = document.getElementById("headerBrandBtn");
  const modal = document.getElementById("editorialModal");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  // =========================================================================
  // 1. ANIMACIÓN DE ENTRADA: DESPLIEGUE Y GIRO 360° DEL PLIEGO DE PAPEL
  // =========================================================================
  function runIntroAnimation() {
    window.scrollTo({ top: 0, behavior: "instant" });
    stage.classList.remove("is-intro-unfolding");
    stage.classList.add("is-intro-init");

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        stage.classList.remove("is-intro-init");
        stage.classList.add("is-intro-unfolding");
      });
    });

    const onEnd = () => {
      stage.classList.remove("is-intro-unfolding");
      stage.removeEventListener("animationend", onEnd);
    };
    stage.addEventListener("animationend", onEnd);
  }

  // =========================================================================
  // 2. MENÚ DE PAPEL RASGADO CON TACHADO ROJO
  // =========================================================================
  function openMenu() {
    menuOverlay.classList.remove("is-closing");
    menuOverlay.classList.add("is-open");
    menuOverlay.setAttribute("aria-hidden", "false");
    menuOpenBtn.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    menuOverlay.classList.remove("is-open");
    menuOverlay.classList.add("is-closing");
    menuOverlay.setAttribute("aria-hidden", "true");
    menuOpenBtn.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => {
      menuOverlay.classList.remove("is-closing");
    }, 800);
  }

  function updateMenuActiveState(view) {
    document.querySelectorAll(".torn-menu-link[data-nav]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.nav === view);
    });
  }

  // =========================================================================
  // 3. TRANSICIÓN ENTRE VISTAS CON CORTINA DE PAPEL CREMA RASGADO
  // =========================================================================
  function navigateTo(targetView) {
    if (isTransitioning) return;

    if (menuOverlay.classList.contains("is-open")) {
      closeMenu();
    }

    if (targetView === currentView) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    isTransitioning = true;
    wipeCurtain.classList.remove("is-wiping");
    void wipeCurtain.offsetWidth;
    wipeCurtain.classList.add("is-wiping");

    // Cambiar contenido justo cuando la hoja crema cubre la pantalla
    setTimeout(() => {
      document.querySelectorAll(".mag-view").forEach((el) => {
        el.classList.remove("is-active");
      });
      const nextEl = document.getElementById(`view-${targetView}`);
      if (nextEl) {
        nextEl.classList.add("is-active");
      }
      currentView = targetView;
      updateMenuActiveState(targetView);
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 430);

    setTimeout(() => {
      wipeCurtain.classList.remove("is-wiping");
      isTransitioning = false;
    }, 980);
  }

  // =========================================================================
  // 4. RENDERIZADO DE CABECERA, PORTADA, ARCHIVO Y PERFIL
  // =========================================================================
  function hydrateChrome() {
    const p = DATA.profile;
    document.getElementById("headerLocation").textContent = p.location;
    document.getElementById("headerIssue").textContent = p.issueLabel;
    document.getElementById("headerPublication").textContent = p.publicationName;
    document.getElementById("menuBrandTitle").textContent = p.publicationName;
    document.getElementById("mastheadTitle").textContent = p.masthead;
    document.getElementById("mastheadStamp").textContent = `EDICIÓN ${p.editionYear}`;
    document.getElementById("railPublication").textContent = p.publicationName;
    document.getElementById("railLocation").textContent = p.location;
    document.getElementById("footerCopy").textContent =
      `${p.masthead} © ${p.editionYear} · REVISTA EN PAPEL CREMA`;

    const socialHtml = p.socials
      .map((s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label}</a>`)
      .join('<span aria-hidden="true">·</span>');
    document.getElementById("menuSocials").innerHTML = socialHtml;
    document.getElementById("footerSocials").innerHTML = p.socials
      .map((s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label}</a>`)
      .join("");
  }

  function renderIndexView() {
    const { topShowcase, coverFeature, profile, stackedEditorialCards } = DATA;
    const leftProject = DATA.projects.find((p) => p.id === topShowcase.leftId) || DATA.projects[0];
    const rightProject = DATA.projects.find((p) => p.id === topShowcase.rightId) || DATA.projects[1];

    // 1) Tira superior de 3 columnas
    const strip = document.getElementById("topShowcaseStrip");
    strip.innerHTML = `
      <article class="showcase-card" data-open-project="${leftProject.id}">
        <div class="showcase-card__media">
          <img src="${leftProject.image}" alt="${leftProject.title}" loading="eager" />
        </div>
        <div class="showcase-card__head">
          <h2 class="showcase-card__title">${leftProject.title}</h2>
          ${leftProject.isNew ? '<span class="badge-red">NUEVO</span>' : ""}
        </div>
        <p class="showcase-card__desc">${leftProject.shortDesc}</p>
      </article>

      <div class="showcase-center">
        <h2 class="showcase-center__title">${topShowcase.centerTitle}</h2>
        <p class="showcase-center__sub">${topShowcase.centerSubtitle}</p>
        <p class="showcase-center__tip"><strong>TIP!</strong> ${topShowcase.centerTip.replace("TIP · ", "")}</p>
      </div>

      <article class="showcase-card showcase-card--right" data-open-project="${rightProject.id}">
        <div class="showcase-card__media">
          <img src="${rightProject.image}" alt="${rightProject.title}" loading="eager" />
        </div>
        <div class="showcase-card__head">
          <h2 class="showcase-card__title">${rightProject.title}</h2>
          ${rightProject.isNew ? '<span class="badge-red">NUEVO</span>' : ""}
        </div>
        <p class="showcase-card__desc">${rightProject.shortDesc}</p>
      </article>
    `;

    // 2) Pliego asimétrico principal
    const coverSpread = document.getElementById("coverSpread");
    coverSpread.innerHTML = `
      <div class="cover-spread__left">
        <h2 class="cover-spread__headline">
          ${coverFeature.leftTitle}
          <span class="line-red">${coverFeature.leftTitleItalic}</span>
        </h2>

        <figure class="cover-portrait-frame">
          <img src="${coverFeature.portraitImage}" alt="${profile.masthead} retrato editorial" />
          <figcaption class="cover-portrait-frame__caption">
            <span>${coverFeature.portraitCaption}</span>
            <span>FIG. 01</span>
          </figcaption>
        </figure>

        <p class="dropcap-paragraph">
          <span class="dropcap-box">${profile.introDropCap}</span>${profile.introLead}
        </p>

        <blockquote class="pull-quote">${coverFeature.pullQuote}</blockquote>
      </div>

      <div class="cover-spread__right">
        <div class="cover-feature-image" data-open-project="${leftProject.id}" style="cursor:pointer;">
          <span class="cover-feature-image__tag">${coverFeature.kicker}</span>
          <img src="${leftProject.image}" alt="Editorial destacada ${leftProject.title}" />
        </div>

        <div class="cover-manifesto">
          ${coverFeature.manifestoHeadline
            .map((line) => `<div class="cover-manifesto__line">${line}</div>`)
            .join("")}
        </div>

        <div class="cover-cta-row">
          <p style="max-width: 44ch; font-size: 19px; line-height: 1.38; color: var(--ink-soft);">
            ${profile.introSub}
          </p>
          <button class="oval-cta" id="goToWorkBtn" type="button">
            <span>${coverFeature.ctaLabel}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    `;

    document.getElementById("goToWorkBtn").addEventListener("click", () => navigateTo("work"));

    // 3) Tarjetas apiladas de revista
    const deck = document.getElementById("editorialDeck");
    deck.innerHTML = stackedEditorialCards
      .map(
        (card) => `
      <article class="editorial-deck__card ${card.accent === "red" ? "editorial-deck__card--red" : ""}" data-nav-card="work">
        <div>
          <div class="editorial-deck__top">
            <span class="editorial-deck__issue">${card.issue}</span>
            <span>${card.tag}</span>
          </div>
          <h3 class="editorial-deck__title">${card.title}</h3>
          <p class="editorial-deck__excerpt">${card.excerpt}</p>
        </div>
        <div class="editorial-deck__foot">
          <span>REVISTA ${profile.editionYear}</span>
          <span>${card.year} ↗</span>
        </div>
      </article>
    `
      )
      .join("");

    deck.querySelectorAll("[data-nav-card]").forEach((el) => {
      el.addEventListener("click", () => navigateTo(el.dataset.navCard));
    });

    // 4) Marquesina continua
    const marqueeItem = `
      <div class="marquee-item">
        <span>Creemos algo memorable juntos</span>
        <button class="marquee-item__cta" data-open-contact type="button">ESCRÍBEME</button>
        <span class="marquee-dot">◆</span>
        <span>${profile.availability}</span>
        <span class="marquee-dot">◆</span>
      </div>
    `;
    document.getElementById("marqueeTrack").innerHTML = marqueeItem.repeat(6);
  }

  function renderWorkView() {
    const { profile, projects, upcomingFeature } = DATA;

    // 1) Panel introductorio FEATURED WORK + sello rojo SVG
    document.getElementById("workIntroPanel").innerHTML = `
      <div>
        <div class="work-intro-top">
          <div class="work-featured-block">
            <h2 class="work-featured-block__title">OBRAS<br/>SELECTAS</h2>
          </div>
          <div class="editorial-stamp" aria-label="Sello editorial">
            <svg width="42" height="42" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="32" r="26" stroke="#c4281c" stroke-width="1.8" stroke-dasharray="3 3" />
              <path d="M18 36 L32 16 L46 36" stroke="#1b1815" stroke-width="2" />
              <path d="M14 40 H50" stroke="#c4281c" stroke-width="2" />
              <circle cx="32" cy="28" r="4" fill="#c4281c" />
            </svg>
            <span class="editorial-stamp__code">ED. ${profile.editionYear}</span>
          </div>
        </div>

        <p class="dropcap-paragraph" style="margin-top: 28px;">
          <span class="dropcap-box">${profile.introDropCap}</span>${profile.introLead}
        </p>
      </div>

      <div class="work-intro-hint">
        <span>Haz clic en un lomo para abrir</span>
        <span class="work-intro-hint__arrow">ARRASTRA →</span>
      </div>
    `;

    // 2) Lomos expandibles horizontales (el primero expandido por defecto como en el video 00:12)
    const spinesContainer = document.getElementById("workSpinesAnchor");
    spinesContainer.innerHTML = projects
      .map(
        (proj, idx) => `
      <article class="work-spine ${idx === 0 ? "is-expanded" : ""}" data-spine-id="${proj.id}">
        <div class="work-spine__handle" role="button" tabindex="0" aria-expanded="${idx === 0}" title="Desplegar ${proj.title}">
          <h3 class="work-spine__title-vertical">${proj.title}</h3>
          <div class="work-spine__foot">
            ${proj.isNew ? '<span class="work-spine__new">NUEVO</span>' : ""}
            <span class="work-spine__year">${proj.year}</span>
          </div>
        </div>

        <div class="work-spine__body">
          <div>
            <div class="work-spine__cats">
              ${proj.categories.map((c) => `<span class="cat-pill">${c}</span>`).join("")}
            </div>
            <h4 class="work-spine__headline" style="margin-top: 14px;">${proj.title}</h4>
            <p class="work-spine__desc" style="margin-top: 10px;">${proj.shortDesc}</p>
          </div>

          <div class="work-spine__visual">
            <img src="${proj.image}" alt="${proj.title}" loading="lazy" />
          </div>

          <div class="work-spine__actions">
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--ink-muted);">
              ${proj.client} · ${proj.year}
            </span>
            <button class="case-btn" data-open-project="${proj.id}" type="button">
              <span>Leer dossier</span>
              <span>↗</span>
            </button>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    // Interacción del acordeón horizontal de lomos
    const spines = spinesContainer.querySelectorAll(".work-spine");
    const scroller = document.getElementById("workScroller");

    spines.forEach((spine) => {
      const handle = spine.querySelector(".work-spine__handle");
      const toggleSpine = () => {
        const alreadyOpen = spine.classList.contains("is-expanded");
        spines.forEach((s) => {
          s.classList.remove("is-expanded");
          s.querySelector(".work-spine__handle").setAttribute("aria-expanded", "false");
        });
        if (!alreadyOpen) {
          spine.classList.add("is-expanded");
          handle.setAttribute("aria-expanded", "true");
          // Desplazar suavemente para centrar el lomo desplegado
          setTimeout(() => {
            const targetLeft = spine.offsetLeft - 60;
            scroller.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
          }, 120);
        }
      };

      handle.addEventListener("click", toggleSpine);
      handle.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleSpine();
        }
      });
    });

    // 3) Panel próximo lanzamiento (00:16 del video)
    document.getElementById("workUpcomingPanel").innerHTML = `
      <div>
        <span class="work-upcoming-panel__kicker">${upcomingFeature.label}</span>
        <h3 class="work-upcoming-panel__title" style="margin-top: 8px;">${upcomingFeature.title}</h3>
        <p class="dropcap-paragraph" style="margin-top: 14px; font-size: 17px;">
          <span class="dropcap-box" style="width: 44px; height: 44px; font-size: 34px;">${upcomingFeature.dropCap}</span>${upcomingFeature.description}
        </p>
      </div>
      <div class="work-upcoming-panel__img">
        <img src="${upcomingFeature.image}" alt="${upcomingFeature.title}" loading="lazy" />
      </div>
    `;

    // 4) Panel ¡HABLEMOS! (00:17 del video)
    document.getElementById("workTalkPanel").innerHTML = `
      <div>
        <h3 class="work-talk-panel__title">¡HABLE<br/><span>MOS!</span></h3>
        <p style="margin-top: 18px; font-size: 20px; line-height: 1.35; color: var(--ink-soft);">
          ¿Buscas un diseño con carácter editorial que destaque? Creemos algo extraordinario juntos.
        </p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 16px; align-items: flex-start;">
        <button class="oval-cta" data-open-contact type="button">
          <span>ESCRÍBEME</span>
        </button>
        <span style="font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.08em; color: var(--red);">
          ${profile.availability}
        </span>
      </div>
    `;
  }

  function renderAboutView() {
    const { profile, coverFeature, capabilities, awards } = DATA;
    document.getElementById("aboutContainer").innerHTML = `
      <div class="about-hero">
        <div>
          <p class="about-hero__kicker">COLOFÓN &amp; PERFIL DE AUTOR · ${profile.issueLabel}</p>
          <h2 class="about-hero__title">DISEÑO COMO<br/>EDICIÓN VIVA.</h2>
          <p class="dropcap-paragraph" style="max-width: 58ch;">
            <span class="dropcap-box">${profile.introDropCap}</span>${profile.introLead}
            ${profile.introSub}
          </p>

          <div style="margin-top: 28px; display: flex; flex-wrap: wrap; gap: 14px; align-items: center;">
            <button class="oval-cta" data-open-contact type="button">
              <span>SOLICITAR PROYECTO</span>
            </button>
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--red);">
              ${profile.email} · ${profile.location}
            </span>
          </div>
        </div>

        <figure class="cover-portrait-frame">
          <img src="${coverFeature.portraitImage}" alt="Retrato de ${profile.masthead}" />
          <figcaption class="cover-portrait-frame__caption">
            <span>${profile.masthead} · DIRECCIÓN DE ARTE</span>
            <span>${profile.editionYear}</span>
          </figcaption>
        </figure>
      </div>

      <div class="capabilities-grid">
        ${capabilities
          .map(
            (cap) => `
          <div class="cap-cell">
            <div class="cap-cell__num">${cap.num} / DISCIPLINA</div>
            <h3 class="cap-cell__title">${cap.title}</h3>
            <p class="cap-cell__desc">${cap.desc}</p>
          </div>
        `
          )
          .join("")}
      </div>

      <div>
        <div class="section-bar">
          <h3 class="section-bar__title">Reconocimientos</h3>
          <span class="section-bar__meta">Premios &amp; Menciones</span>
        </div>
        <table class="awards-table">
          <tbody>
            ${awards
              .map(
                (a) => `
              <tr>
                <td>${a.year}</td>
                <td>${a.org}</td>
                <td>${a.distinction}</td>
                <td style="text-align:right; font-family:var(--font-mono); font-size:12px;">${a.project}</td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  // =========================================================================
  // 5. SCROLL HORIZONTAL POR RUEDA Y ARRASTRE EN LA VISTA "ARCHIVO"
  // =========================================================================
  function initHorizontalScroller() {
    const scroller = document.getElementById("workScroller");
    if (!scroller) return;

    // Convertir rueda vertical en desplazamiento horizontal en escritorio
    scroller.addEventListener(
      "wheel",
      (e) => {
        if (window.innerWidth <= 960) return;
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          scroller.scrollLeft += e.deltaY * 1.15;
        }
      },
      { passive: false }
    );

    // Arrastrar lateralmente con el cursor
    let isDown = false;
    let startX = 0;
    let scrollLeftStart = 0;

    scroller.addEventListener("mousedown", (e) => {
      if (e.target.closest("button, a, .work-spine__handle")) return;
      isDown = true;
      scroller.classList.add("is-dragging");
      startX = e.pageX - scroller.offsetLeft;
      scrollLeftStart = scroller.scrollLeft;
    });

    window.addEventListener("mouseup", () => {
      isDown = false;
      scroller.classList.remove("is-dragging");
    });

    scroller.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - scroller.offsetLeft;
      const walk = (x - startX) * 1.35;
      scroller.scrollLeft = scrollLeftStart - walk;
    });
  }

  // =========================================================================
  // 6. MODALES (CASO DE ESTUDIO & POSTAL DE CONTACTO)
  // =========================================================================
  function openProjectModal(projectId) {
    const proj = DATA.projects.find((p) => p.id === projectId);
    if (!proj) return;

    modalBody.innerHTML = `
      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
        ${proj.categories.map((c) => `<span class="cat-pill">${c}</span>`).join("")}
        ${proj.isNew ? '<span class="badge-red">NUEVO</span>' : ""}
      </div>
      <h2 style="font-family:var(--font-display); font-weight:900; font-size:clamp(34px,5vw,56px); line-height:0.92; letter-spacing:-0.03em; text-transform:uppercase;">
        ${proj.title}
      </h2>
      <p style="font-family:var(--font-mono); font-size:11px; color:var(--red); margin:10px 0 18px; letter-spacing:0.08em;">
        CLIENTE: ${proj.client.toUpperCase()} · ROL: ${proj.role.toUpperCase()} · ${proj.year}
      </p>
      <div style="border:1px solid var(--ink); overflow:hidden; margin-bottom:20px;">
        <img src="${proj.image}" alt="${proj.title}" style="width:100%; max-height:360px; object-fit:cover;" />
      </div>
      <p style="font-size:21px; line-height:1.45; color:var(--ink); margin-bottom:18px;">
        ${proj.fullDesc}
      </p>
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:14px; padding-top:14px; border-top:1px solid var(--paper-rule);">
        <div style="font-family:var(--font-mono); font-size:11px; color:var(--ink-muted);">
          ENTREGABLES: ${proj.deliverables.join(" · ")}
        </div>
        <button class="case-btn" id="modalGoArchive" type="button">Ver en Archivo →</button>
      </div>
    `;

    document.getElementById("modalGoArchive").addEventListener("click", () => {
      closeModal();
      navigateTo("work");
    });

    openModal();
  }

  function openContactModal() {
    const p = DATA.profile;
    modalBody.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; padding-right:40px;">
        <div>
          <span style="font-family:var(--font-mono); font-size:11px; letter-spacing:0.1em; color:var(--red);">
            POSTAL DE CORRESPONDENCIA · ${p.availability}
          </span>
          <h2 style="font-family:var(--font-display); font-weight:900; font-size:clamp(34px,5vw,54px); line-height:0.9; margin-top:8px;">
            HABLEMOS DE TU EDICIÓN
          </h2>
        </div>
      </div>

      <form class="contact-form" id="editorialContactForm">
        <label>
          Nombre o Estudio
          <input type="text" required placeholder="Ej. Estudio Soler" />
        </label>
        <label>
          Correo electrónico
          <input type="email" required placeholder="nombre@estudio.com" />
        </label>
        <label>
          Sobre el proyecto
          <textarea rows="4" required placeholder="Cuéntame la idea, plazos y objetivos..."></textarea>
        </label>
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-top:6px;">
          <span style="font-family:var(--font-mono); font-size:11px; color:var(--ink-muted);">
            O directo a: <strong style="color:var(--red);">${p.email}</strong>
          </span>
          <button class="oval-cta" type="submit" style="padding:12px 28px; font-size:17px;">
            <span>ENVIAR POSTAL</span>
          </button>
        </div>
      </form>
    `;

    document.getElementById("editorialContactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      modalBody.innerHTML = `
        <div style="padding:28px 0; text-align:center;">
          <span class="badge-red" style="margin-bottom:14px;">SELLADO Y ENVIADO</span>
          <h2 style="font-family:var(--font-display); font-weight:900; font-size:42px; line-height:0.95;">
            ¡GRACIAS POR ESCRIBIR!
          </h2>
          <p style="font-size:21px; color:var(--ink-soft); margin:14px auto 24px; max-width:40ch;">
            Tu mensaje ha quedado registrado en la redacción. Te responderé en menos de 24 horas.
          </p>
          <button class="case-btn" id="modalDoneBtn" type="button">Volver a la revista</button>
        </div>
      `;
      document.getElementById("modalDoneBtn").addEventListener("click", closeModal);
    });

    openModal();
  }

  function openModal() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // =========================================================================
  // 7. EVENTOS GLOBALES
  // =========================================================================
  function bindEvents() {
    menuOpenBtn.addEventListener("click", openMenu);
    menuCloseBtn.addEventListener("click", closeMenu);
    replayIntroBtn.addEventListener("click", () => {
      if (currentView !== "index") {
        navigateTo("index");
        setTimeout(runIntroAnimation, 550);
      } else {
        runIntroAnimation();
      }
    });

    headerBrandBtn.addEventListener("click", () => navigateTo("index"));

    document.querySelectorAll(".torn-menu-link[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.dataset.nav));
    });

    document.querySelectorAll('.torn-menu-link[data-action="contact"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        closeMenu();
        setTimeout(openContactModal, 360);
      });
    });

    // Delegación para abrir proyectos o modal de contacto
    document.addEventListener("click", (e) => {
      const projTrigger = e.target.closest("[data-open-project]");
      if (projTrigger) {
        openProjectModal(projTrigger.dataset.openProject);
        return;
      }
      if (e.target.closest("[data-open-contact]")) {
        openContactModal();
      }
    });

    modalCloseBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (modal.classList.contains("is-open")) closeModal();
        else if (menuOverlay.classList.contains("is-open")) closeMenu();
      }
    });
  }

  // Inicialización
  hydrateChrome();
  renderIndexView();
  renderWorkView();
  renderAboutView();
  initHorizontalScroller();
  bindEvents();
  runIntroAnimation();
})();
