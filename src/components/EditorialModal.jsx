import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function EditorialModal({ modalState, projects, profile, onClose, onGoArchive }) {
  const [sent, setSent] = useState(false);

  const project =
    modalState?.type === "project"
      ? projects.find((p) => p.id === modalState.projectId)
      : null;

  const handleClose = () => {
    setSent(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {modalState && (
        <motion.div
          className="editorial-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            className="editorial-modal__card"
            initial={{ y: 24, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 18, opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.19, 1, 0.22, 1] }}
          >
            <button
              className="editorial-modal__close"
              onClick={handleClose}
              type="button"
              aria-label="Cerrar"
            >
              ✕
            </button>

            {project && (
              <div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
                  {project.categories.map((cat) => (
                    <span key={cat} className="cat-pill">
                      {cat}
                    </span>
                  ))}
                  {project.isNew && <span className="crimson-pill-tag">NUEVO</span>}
                </div>

                <h2
                  style={{
                    fontFamily: "var(--font-condensed)",
                    fontSize: "clamp(34px, 5vw, 56px)",
                    lineHeight: 0.92,
                    textTransform: "uppercase",
                  }}
                >
                  {project.title}
                </h2>

                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    color: "var(--crimson)",
                    margin: "10px 0 18px",
                    letterSpacing: "0.08em",
                  }}
                >
                  CLIENTE: {project.client.toUpperCase()} · ROL: {project.role.toUpperCase()} · {project.year}
                </p>

                <div className="zine-photo" style={{ marginBottom: 20 }}>
                  <img
                    src={project.image}
                    alt={project.title}
                    style={{ width: "100%", maxHeight: 360, objectFit: "cover" }}
                  />
                </div>

                <p style={{ fontSize: 21, lineHeight: 1.45, marginBottom: 18 }}>{project.fullDesc}</p>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 14,
                    paddingTop: 14,
                    borderTop: "1px solid var(--rule)",
                  }}
                >
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-muted)" }}>
                    ENTREGABLES: {project.deliverables.join(" · ")}
                  </div>
                  <button
                    className="case-btn"
                    onClick={() => {
                      handleClose();
                      onGoArchive();
                    }}
                    type="button"
                  >
                    Ver en Archivo →
                  </button>
                </div>
              </div>
            )}

            {modalState.type === "contact" && !sent && (
              <div>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    letterSpacing: "0.1em",
                    color: "var(--crimson)",
                  }}
                >
                  POSTAL DE CORRESPONDENCIA · {profile.availability}
                </span>
                <h2
                  style={{
                    fontFamily: "var(--font-condensed)",
                    fontSize: "clamp(34px, 5vw, 54px)",
                    lineHeight: 0.9,
                    marginTop: 8,
                  }}
                >
                  HABLEMOS DE TU EDICIÓN
                </h2>

                <form
                  className="contact-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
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
                    <textarea rows="4" required placeholder="Cuéntame la idea, plazos y objetivos..." />
                  </label>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: 12,
                      marginTop: 6,
                    }}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-muted)" }}>
                      O directo a: <strong style={{ color: "var(--crimson)" }}>{profile.email}</strong>
                    </span>
                    <button className="oval-cta" type="submit" style={{ padding: "12px 28px", fontSize: 18 }}>
                      <span>ENVIAR POSTAL</span>
                    </button>
                  </div>
                </form>
              </div>
            )}

            {modalState.type === "contact" && sent && (
              <div style={{ padding: "28px 0", textAlign: "center" }}>
                <span className="crimson-pill-tag" style={{ marginBottom: 14 }}>
                  SELLADO Y ENVIADO
                </span>
                <h2 style={{ fontFamily: "var(--font-condensed)", fontSize: 44, lineHeight: 0.95 }}>
                  ¡GRACIAS POR ESCRIBIR!
                </h2>
                <p style={{ fontSize: 21, color: "var(--ink-soft)", margin: "14px auto 24px", maxWidth: "40ch" }}>
                  Tu mensaje ha quedado registrado en la redacción. Te responderé en menos de 24 horas.
                </p>
                <button className="case-btn" onClick={handleClose} type="button">
                  Volver a la revista
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
