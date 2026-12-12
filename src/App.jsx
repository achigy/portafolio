import React, { useCallback, useEffect, useState } from "react";
import { PORTFOLIO_DATA } from "./data/portfolioData";
import { PrinterEjectIntro } from "./components/PrinterEjectIntro";
import { PaperWipeCurtain, TornPaperMenu } from "./components/TornPaperMenu";
import { IndexView } from "./components/IndexView";
import { WorkView } from "./components/WorkView";
import { AboutView } from "./components/AboutView";
import { EditorialModal } from "./components/EditorialModal";

export default function App() {
  const [introKey, setIntroKey] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [currentView, setCurrentView] = useState("index");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isWiping, setIsWiping] = useState(false);
  const [modalState, setModalState] = useState(null);

  const { profile, coverFeature, projects } = PORTFOLIO_DATA;

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const replayIntro = () => {
    setMenuOpen(false);
    setModalState(null);
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  };

  const navigateTo = (targetView) => {
    setMenuOpen(false);
    if (targetView === currentView) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (isWiping) return;

    setIsWiping(true);
    setTimeout(() => {
      setCurrentView(targetView);
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 410);

    setTimeout(() => {
      setIsWiping(false);
    }, 940);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (modalState) setModalState(null);
        else if (menuOpen) setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalState, menuOpen]);

  return (
    <>
      {/* Texturas reales de papel de revista */}
      <div className="paper-grain" aria-hidden="true" />
      <div className="paper-fibers" aria-hidden="true" />

      {/* Primera animación estilo revita.mp4: impresora expulsando portada */}
      {showIntro && (
        <PrinterEjectIntro
          key={introKey}
          profile={profile}
          coverFeature={coverFeature}
          onComplete={handleIntroComplete}
        />
      )}

      {/* Menú desplegable de papel rasgado con tachado rojo */}
      <TornPaperMenu
        isOpen={menuOpen}
        currentView={currentView}
        profile={profile}
        onClose={() => setMenuOpen(false)}
        onNavigate={navigateTo}
        onOpenContact={() => setModalState({ type: "contact" })}
      />

      {/* Cortina crema rasgada para transiciones entre vistas */}
      <PaperWipeCurtain isWiping={isWiping} />

      {/* Pliego principal */}
      <main className="magazine-stage">
        <header className="mag-header">
          <div className="mag-header__meta">
            <span className="mag-header__dot" />
            <span>{profile.location}</span>
            <span>·</span>
            <span>{profile.issueLabel}</span>
          </div>

          <button
            className="mag-header__brand"
            onClick={() => navigateTo("index")}
            type="button"
          >
            {profile.publicationName}
          </button>

          <div className="mag-header__actions">
            <button
              className="replay-intro-btn"
              onClick={replayIntro}
              type="button"
              title="Repetir impresión de portada"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
              </svg>
              <span>Imprimir</span>
            </button>

            <button
              className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Abrir menú"
              type="button"
            >
              <span className="menu-toggle__line menu-toggle__line--top" />
              <span className="menu-toggle__line menu-toggle__line--bottom" />
            </button>
          </div>
        </header>

        {currentView === "index" && (
          <IndexView
            data={PORTFOLIO_DATA}
            onOpenProject={(projectId) => setModalState({ type: "project", projectId })}
            onNavigateWork={() => navigateTo("work")}
            onOpenContact={() => setModalState({ type: "contact" })}
          />
        )}

        {currentView === "work" && (
          <WorkView
            data={PORTFOLIO_DATA}
            onOpenProject={(projectId) => setModalState({ type: "project", projectId })}
            onOpenContact={() => setModalState({ type: "contact" })}
          />
        )}

        {currentView === "about" && (
          <AboutView
            data={PORTFOLIO_DATA}
            onOpenContact={() => setModalState({ type: "contact" })}
          />
        )}

        <footer className="mag-footer">
          <span>
            {profile.masthead} © {profile.editionYear} · REVISTA EN PAPEL CREMA &amp; CARMESÍ
          </span>
          <div className="mag-footer__links">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </footer>
      </main>

      <EditorialModal
        modalState={modalState}
        projects={projects}
        profile={profile}
        onClose={() => setModalState(null)}
        onGoArchive={() => navigateTo("work")}
      />
    </>
  );
}
