import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { StarburstSeal } from "./GraphicMarks";

export function WorkView({ data, onOpenProject, onOpenContact }) {
  const { profile, projects, upcomingFeature } = data;
  const [expandedId, setExpandedId] = useState(projects[0].id);
  const scrollerRef = useRef(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const handleToggleSpine = (id, e) => {
    setExpandedId((prev) => (prev === id ? null : id));
    const cardEl = e.currentTarget.closest(".work-spine");
    if (cardEl && scrollerRef.current && window.innerWidth > 960) {
      setTimeout(() => {
        scrollerRef.current?.scrollTo({
          left: Math.max(0, cardEl.offsetLeft - 56),
          behavior: "smooth",
        });
      }, 120);
    }
  };

  const handleWheel = (e) => {
    if (window.innerWidth <= 960 || !scrollerRef.current) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      scrollerRef.current.scrollLeft += e.deltaY * 1.15;
    }
  };

  const handleMouseDown = (e) => {
    if (e.target.closest("button, a, .work-spine__handle") || !scrollerRef.current) return;
    dragState.current = {
      active: true,
      startX: e.pageX - scrollerRef.current.offsetLeft,
      scrollLeft: scrollerRef.current.scrollLeft,
    };
    scrollerRef.current.classList.add("is-dragging");
  };

  const handleMouseMove = (e) => {
    if (!dragState.current.active || !scrollerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollerRef.current.offsetLeft;
    scrollerRef.current.scrollLeft = dragState.current.scrollLeft - (x - dragState.current.startX) * 1.3;
  };

  const stopDrag = () => {
    dragState.current.active = false;
    scrollerRef.current?.classList.remove("is-dragging");
  };

  return (
    <motion.section
      className="work-shell"
      aria-label="Archivo de proyectos"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
    >
      <aside className="work-left-rail">
        <span className="work-left-rail__label">{profile.publicationName}</span>
        <span className="work-left-rail__meta">{profile.location}</span>
      </aside>

      <div
        className="work-scroller"
        ref={scrollerRef}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
      >
        {/* Panel introductorio OBRAS SELECTAS + sello estrella carmesí */}
        <div className="work-intro-panel">
          <div>
            <div className="work-intro-top">
              <div className="work-featured-block">
                <h2 className="work-featured-block__title">
                  OBRAS
                  <br />
                  SELECTAS
                </h2>
              </div>
              <StarburstSeal size={74} label={`ED.${profile.editionYear.slice(-2)}`} />
            </div>

            <p className="dropcap-paragraph" style={{ marginTop: 26 }}>
              <span className="dropcap-box">{profile.introDropCap}</span>
              {profile.introLead}
            </p>
          </div>

          <div className="work-intro-hint">
            <span>Pulsa un lomo para abrir</span>
            <span className="work-intro-hint__arrow">ARRASTRA →</span>
          </div>
        </div>

        {/* Lomos verticales expandibles con Framer Motion */}
        {projects.map((proj) => {
          const isExpanded = expandedId === proj.id;
          return (
            <motion.article
              key={proj.id}
              className={`work-spine ${isExpanded ? "is-expanded" : ""}`}
              animate={{
                width:
                  typeof window !== "undefined" && window.innerWidth <= 960
                    ? "100%"
                    : isExpanded
                    ? 560
                    : 112,
              }}
              transition={{ type: "spring", stiffness: 210, damping: 28, mass: 0.9 }}
            >
              <div
                className="work-spine__handle"
                role="button"
                tabIndex={0}
                aria-expanded={isExpanded}
                onClick={(e) => handleToggleSpine(proj.id, e)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleToggleSpine(proj.id, e);
                  }
                }}
              >
                <h3 className="work-spine__title-vertical">{proj.title}</h3>
                <div className="work-spine__foot">
                  {proj.isNew && <span className="work-spine__new">NUEVO</span>}
                  <span className="work-spine__year">{proj.year}</span>
                </div>
              </div>

              {isExpanded && (
                <motion.div
                  className="work-spine__body"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.12 }}
                >
                  <span className="work-spine__bg-glyph" aria-hidden="true">
                    {proj.bgGlyph}
                  </span>

                  <div style={{ position: "relative", zIndex: 2 }}>
                    <div className="work-spine__cats">
                      {proj.categories.map((cat) => (
                        <span key={cat} className="cat-pill">
                          {cat}
                        </span>
                      ))}
                    </div>
                    <h4 className="work-spine__headline" style={{ marginTop: 12 }}>
                      {proj.title}
                    </h4>
                    <p className="work-spine__desc" style={{ marginTop: 8 }}>
                      {proj.shortDesc}
                    </p>
                  </div>

                  <div className="zine-photo work-spine__visual" style={{ zIndex: 2 }}>
                    <img src={proj.image} alt={proj.title} />
                  </div>

                  <div className="work-spine__actions" style={{ position: "relative", zIndex: 2 }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-muted)" }}>
                      {proj.client} · {proj.year}
                    </span>
                    <button
                      className="case-btn"
                      onClick={() => onOpenProject(proj.id)}
                      type="button"
                    >
                      <span>Leer dossier</span>
                      <span>↗</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.article>
          );
        })}

        {/* Próxima edición */}
        <div className="work-upcoming-panel">
          <div>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--crimson)" }}>
              {upcomingFeature.label}
            </span>
            <h3
              style={{
                fontFamily: "var(--font-condensed)",
                fontSize: "clamp(30px, 2.8vw, 42px)",
                lineHeight: 0.92,
                marginTop: 8,
              }}
            >
              {upcomingFeature.title}
            </h3>
            <p className="dropcap-paragraph" style={{ marginTop: 12, fontSize: 17 }}>
              <span className="dropcap-box" style={{ width: 42, height: 42, fontSize: 32 }}>
                {upcomingFeature.dropCap}
              </span>
              {upcomingFeature.description}
            </p>
          </div>
          <div className="zine-photo" style={{ flex: 1, minHeight: 190 }}>
            <img src={upcomingFeature.image} alt={upcomingFeature.title} />
          </div>
        </div>

        {/* Panel final carmesí ¡HABLEMOS! */}
        <div className="work-talk-panel">
          <div>
            <h3 className="work-talk-panel__title">
              ¡HABLE
              <br />
              MOS!
            </h3>
            <p style={{ marginTop: 18, fontSize: 20, lineHeight: 1.35, opacity: 0.92 }}>
              ¿Buscas una dirección visual editorial que rompa con las plantillas genéricas?
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>
            <button
              className="oval-cta"
              style={{ color: "var(--ink)" }}
              onClick={onOpenContact}
              type="button"
            >
              <span>ESCRÍBEME</span>
            </button>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.08em" }}>
              {profile.availability}
            </span>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
