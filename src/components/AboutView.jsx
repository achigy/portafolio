import React from "react";
import { motion } from "framer-motion";
import { BarcodeStrip, StarburstSeal } from "./GraphicMarks";

export function AboutView({ data, onOpenContact }) {
  const { profile, coverFeature, capabilities, awards } = data;

  return (
    <motion.section
      className="about-container"
      aria-label="Perfil y colofón"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="about-hero">
        <div>
          <p className="about-hero__kicker">
            COLOFÓN &amp; PERFIL DE AUTOR · {profile.issueLabel}
          </p>
          <h2 className="about-hero__title">
            DISEÑO COMO
            <br />
            EDICIÓN VIVA.
          </h2>
          <p className="dropcap-paragraph" style={{ maxWidth: "56ch" }}>
            <span className="dropcap-box">{profile.introDropCap}</span>
            {profile.introLead} {profile.introSub}
          </p>

          <div style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center" }}>
            <button className="oval-cta" onClick={onOpenContact} type="button">
              <span>SOLICITAR PROYECTO</span>
            </button>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--crimson)" }}>
              {profile.email} · {profile.location}
            </span>
          </div>
        </div>

        <figure className="cover-portrait-frame">
          <StarburstSeal size={58} label="AUTOR" className="cover-portrait-frame__star" />
          <div className="zine-photo zine-photo--bw-red">
            <img src={coverFeature.portraitImage} alt={`Retrato de ${profile.masthead}`} />
          </div>
          <figcaption className="cover-portrait-frame__caption">
            <span>{profile.masthead} · DIRECCIÓN DE ARTE</span>
            <BarcodeStrip code="2026" />
          </figcaption>
        </figure>
      </div>

      <div className="capabilities-grid">
        {capabilities.map((cap, idx) => (
          <div key={cap.num} className={`cap-cell ${idx === 1 ? "cap-cell--crimson" : ""}`}>
            <div className="cap-cell__num">{cap.num} / DISCIPLINA</div>
            <h3 className="cap-cell__title">{cap.title}</h3>
            <p className="cap-cell__desc">{cap.desc}</p>
          </div>
        ))}
      </div>

      <div>
        <div className="section-bar">
          <h3 className="section-bar__title">Reconocimientos</h3>
          <span className="section-bar__meta">Premios &amp; Menciones</span>
        </div>
        <table className="awards-table">
          <tbody>
            {awards.map((a) => (
              <tr key={`${a.year}-${a.org}`}>
                <td>{a.year}</td>
                <td>{a.org}</td>
                <td>{a.distinction}</td>
                <td style={{ textAlign: "right", fontFamily: "var(--font-mono)", fontSize: 12 }}>
                  {a.project}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.section>
  );
}
