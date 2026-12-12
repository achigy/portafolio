import React from "react";
import { motion } from "framer-motion";
import { BarcodeStrip, StarburstSeal } from "./GraphicMarks";

export function IndexView({ data, onOpenProject, onNavigateWork, onOpenContact }) {
  const { topShowcase, coverFeature, profile, stackedEditorialCards, projects } = data;
  const leftProject = projects.find((p) => p.id === topShowcase.leftId) || projects[0];
  const rightProject = projects.find((p) => p.id === topShowcase.rightId) || projects[1];

  return (
    <motion.section
      aria-label="Portada de la revista"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
    >
      {/* Tira superior de 3 columnas (arquitectura Miranda) */}
      <div className="showcase-strip">
        <article className="showcase-card" onClick={() => onOpenProject(leftProject.id)}>
          <div className="zine-photo showcase-card__media">
            <img src={leftProject.image} alt={leftProject.title} />
          </div>
          <div className="showcase-card__head">
            <h2 className="showcase-card__title">{leftProject.title}</h2>
            {leftProject.isNew && <span className="crimson-pill-tag">NUEVO</span>}
          </div>
          <p className="showcase-card__desc">{leftProject.shortDesc}</p>
        </article>

        <div className="showcase-center">
          <h2 className="showcase-center__title">{topShowcase.centerTitle}</h2>
          <p className="showcase-center__sub">{topShowcase.centerSubtitle}</p>
          <p className="showcase-center__tip">
            <strong>TIP!</strong> {topShowcase.centerTip.replace("TIP · ", "")}
          </p>
        </div>

        <article
          className="showcase-card showcase-card--right"
          onClick={() => onOpenProject(rightProject.id)}
        >
          <div className="zine-photo showcase-card__media">
            <img src={rightProject.image} alt={rightProject.title} />
          </div>
          <div className="showcase-card__head">
            <h2 className="showcase-card__title">{rightProject.title}</h2>
            {rightProject.isNew && <span className="crimson-pill-tag">NUEVO</span>}
          </div>
          <p className="showcase-card__desc">{rightProject.shortDesc}</p>
        </article>
      </div>

      {/* Gran cabecera estilo SPEAK + STREET VIBE (carmesí + crema + año apilado) */}
      <div className="masthead-banner-wrap">
        <div className="masthead-banner">
          <div className="masthead-banner__year-stack" aria-hidden="true">
            20
            <br />
            26
          </div>

          <h1 className="masthead-banner__text">{profile.masthead}</h1>

          <div className="masthead-banner__right-meta">
            <StarburstSeal size={56} label="ED. IV" />
            <BarcodeStrip code="202604" />
          </div>
        </div>

        <div className="masthead-subbar">
          <span>{profile.issueLabel} · {profile.location}</span>
          <span className="masthead-subbar__tagline">{coverFeature.subManifesto}</span>
          <span>PAPEL CREMA · 170 GSM</span>
        </div>
      </div>

      {/* Pliego asimétrico principal con letra gigante de fondo (estilo SPEAK) */}
      <div className="cover-spread">
        <span className="giant-bg-letter" aria-hidden="true">
          S
        </span>

        <div className="cover-spread__left">
          <h2 className="cover-spread__headline">
            {coverFeature.leftTitle}
            <span className="line-red">{coverFeature.leftTitleCrimson}</span>
          </h2>

          <figure className="cover-portrait-frame">
            <StarburstSeal size={60} label="N° 01" className="cover-portrait-frame__star" />
            <div className="zine-photo zine-photo--bw-red">
              <img src={coverFeature.portraitImage} alt={`${profile.masthead} retrato editorial`} />
            </div>
            <figcaption className="cover-portrait-frame__caption">
              <span>{coverFeature.portraitCaption}</span>
              <span>FIG. 01</span>
            </figcaption>
          </figure>

          <p className="dropcap-paragraph">
            <span className="dropcap-box">{profile.introDropCap}</span>
            {profile.introLead}
          </p>

          <blockquote className="pull-quote">{coverFeature.pullQuote}</blockquote>
        </div>

        <div className="cover-spread__right">
          <div
            className="zine-photo cover-feature-image"
            onClick={() => onOpenProject(leftProject.id)}
          >
            <span className="cover-feature-image__tag">{coverFeature.kicker}</span>
            <span className="cover-feature-image__num-overlay">
              20
              <br />
              26
            </span>
            <img src={leftProject.image} alt={`Editorial ${leftProject.title}`} />
          </div>

          <div className="cover-manifesto">
            {coverFeature.manifestoHeadline.map((line) => (
              <div key={line} className="cover-manifesto__line">
                {line}
              </div>
            ))}
          </div>

          <div className="cover-cta-row">
            <p style={{ maxWidth: "44ch", fontSize: 19, lineHeight: 1.38, color: "var(--ink-soft)" }}>
              {profile.introSub}
            </p>
            <button className="oval-cta" onClick={onNavigateWork} type="button">
              <span>{coverFeature.ctaLabel}</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Cuaderno de Edición (tarjetas apiladas estilo STREET VIBE) */}
      <div className="stacked-cards-section">
        <div className="section-bar">
          <h2 className="section-bar__title">Índice · Cuaderno de Edición</h2>
          <span className="section-bar__meta">04 Principios de Autor · Crema &amp; Carmesí</span>
        </div>

        <div className="editorial-deck">
          {stackedEditorialCards.map((card) => (
            <article
              key={card.id}
              className={`editorial-deck__card ${
                card.accent === "crimson" ? "editorial-deck__card--crimson" : ""
              }`}
              onClick={onNavigateWork}
            >
              <div>
                <div className="editorial-deck__top">
                  <span className="editorial-deck__issue">{card.issue}</span>
                  <span>{card.tag}</span>
                </div>
                <h3 className="editorial-deck__title">{card.title}</h3>
                <p className="editorial-deck__excerpt">{card.excerpt}</p>
              </div>
              <div className="editorial-deck__foot">
                <span>REVISTA {profile.editionYear}</span>
                <span>{card.year} ↗</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Marquesina continua inferior */}
      <div className="marquee-band">
        <div className="marquee-track">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="marquee-item">
              <span>Creemos algo memorable juntos</span>
              <button className="marquee-item__cta" onClick={onOpenContact} type="button">
                ESCRÍBEME
              </button>
              <span className="marquee-dot">◆</span>
              <span>{profile.availability}</span>
              <span className="marquee-dot">◆</span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
