import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BarcodeStrip, StarburstSeal } from "./GraphicMarks";

/**
 * Primera animación inspirada exactamente en revita.mp4:
 * 1) Una bandeja de prensa/impresora industrial a la izquierda expulsa
 *    pliegos de revista escalonados (teaser numérico, pliego rojo y portada final).
 * 2) Al asentarse la portada, ejecuta el corte/zoom de impacto oscuro ("ANDREA")
 *    y da paso fluido al portafolio en papel crema.
 */
export function PrinterEjectIntro({ profile, coverFeature, onComplete }) {
  const [phase, setPhase] = useState("ejecting"); // "ejecting" | "flash" | "done"

  useEffect(() => {
    const flashTimer = setTimeout(() => setPhase("flash"), 2150);
    const doneTimer = setTimeout(() => {
      setPhase("done");
      onComplete();
    }, 2800);

    return () => {
      clearTimeout(flashTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="printer-intro-backdrop"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <div className="printer-housing">
            {/* Unidad de prensa/impresora lateral izquierda */}
            <div className="printer-machine-left">
              <div className="printer-warning-label">
                <div className="printer-warning-label__bar">PRECAUCIÓN · PRENSA 04</div>
                <div>
                  PAPEL CREMA 170 GSM
                  <br />
                  TINTA CARMESÍ + CARBÓN
                  <br />
                  SALIDA AUTOMÁTICA
                </div>
              </div>

              <div className="printer-handle">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="4" width="18" height="16" rx="1" />
                  <path d="M7 9h10M7 13h6" />
                </svg>
                <span>@{profile.masthead}</span>
              </div>
            </div>

            {/* Bandeja receptora y expulsión escalonada de hojas */}
            <div className="printer-tray-zone">
              <div className="printer-tray-slot-shadow" />

              {/* Hoja 1: Pliego teaser con círculos numerados (exacto al inicio de revita.mp4) */}
              <motion.div
                className="printer-sheet printer-sheet--teaser"
                initial={{ x: "-105%", rotate: -3 }}
                animate={{ x: "18%", rotate: -1.8 }}
                transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10 }}>
                  <span>PRUEBA DE GALERA</span>
                  <span style={{ color: "var(--crimson)" }}>ED. {profile.editionYear}</span>
                </div>
                <div className="teaser-circles">
                  <div className="teaser-circle">10</div>
                  <div className="teaser-circle teaser-circle--red">08</div>
                  <div className="teaser-circle">06</div>
                  <div className="teaser-circle teaser-circle--red">04</div>
                </div>
                <div style={{ fontFamily: "var(--font-condensed)", fontSize: 22, letterSpacing: "0.02em" }}>
                  EDICIÓN DE REVISTA · {profile.editionYear}
                </div>
              </motion.div>

              {/* Hoja 2: Pliego Street Vibe rojo carmesí */}
              <motion.div
                className="printer-sheet printer-sheet--spread"
                initial={{ x: "-105%", rotate: 2 }}
                animate={{ x: "10%", rotate: 1.6 }}
                transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.1em" }}>
                  PLIEGO INTERNO · CARMESÍ
                </div>
                <div style={{ fontFamily: "var(--font-serif-display)", fontWeight: 900, fontSize: 58, lineHeight: 0.85 }}>
                  20
                  <br />
                  26
                </div>
                <div style={{ fontFamily: "var(--font-condensed)", fontSize: 24 }}>
                  VISIÓN EDITORIAL &amp; CALLE
                </div>
              </motion.div>

              {/* Hoja 3: Portada impresa principal (estilo SPEAK + revita.mp4) */}
              <motion.div
                className="printer-sheet printer-sheet--cover"
                initial={{ x: "-108%", rotate: -2, scale: 0.98 }}
                animate={
                  phase === "flash"
                    ? { x: "4%", rotate: 0, scale: 1.18 }
                    : { x: "3%", rotate: 0, scale: 1 }
                }
                transition={{ duration: 0.9, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mini-cover__masthead">{profile.masthead}</div>

                <div className="mini-cover__photo">
                  <img src={coverFeature.portraitImage} alt={profile.masthead} />
                  <StarburstSeal size={52} label="N°01" className="mini-cover__starburst" />
                </div>

                <div className="mini-cover__footer">
                  <div>
                    <div style={{ fontWeight: 600 }}>EDICIÓN &amp; PORTAFOLIO</div>
                    <div style={{ color: "var(--crimson)" }}>{profile.issueLabel}</div>
                  </div>
                  <BarcodeStrip code="012026" />
                </div>
              </motion.div>
            </div>
          </div>

          <button className="skip-intro-btn" onClick={onComplete} type="button">
            Saltar intro →
          </button>

          {/* Corte rápido de impacto final (como el frame "BOTH SIDES" al 00:02 de revita.mp4) */}
          <AnimatePresence>
            {phase === "flash" && (
              <motion.div
                className="printer-impact-flash"
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.06 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.h1
                  className="printer-impact-flash__title"
                  initial={{ letterSpacing: "0.08em" }}
                  animate={{ letterSpacing: "-0.03em" }}
                  transition={{ duration: 0.28 }}
                >
                  {profile.masthead}
                </motion.h1>
                <span className="printer-impact-flash__sub">
                  {profile.issueLabel} · {profile.location}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
