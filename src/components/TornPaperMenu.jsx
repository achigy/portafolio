import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  { id: "index", num: "01", label: "PORTADA" },
  { id: "work", num: "02", label: "ARCHIVO" },
  { id: "about", num: "03", label: "PERFIL" },
];

export function TornPaperMenu({
  isOpen,
  currentView,
  profile,
  onClose,
  onNavigate,
  onOpenContact,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="torn-menu-overlay"
          initial={{ y: "-114%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-114%" }}
          transition={{ duration: 0.72, ease: [0.19, 1, 0.22, 1] }}
          aria-modal="true"
          role="dialog"
        >
          <div className="torn-menu-sheet">
            <div className="torn-menu-top">
              <span className="torn-menu-top__brand">{profile.publicationName}</span>
              <button
                className="menu-toggle is-open"
                onClick={onClose}
                aria-label="Cerrar menú"
                type="button"
              >
                <span className="menu-toggle__line menu-toggle__line--top" />
                <span className="menu-toggle__line menu-toggle__line--bottom" />
              </button>
            </div>

            <nav className="torn-menu-nav" aria-label="Navegación principal">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  className={`torn-menu-link ${currentView === item.id ? "is-active" : ""}`}
                  onClick={() => onNavigate(item.id)}
                  type="button"
                >
                  <span className="torn-menu-link__num">{item.num}</span>
                  <span>{item.label}</span>
                </button>
              ))}

              <button
                className="torn-menu-link"
                onClick={() => {
                  onClose();
                  setTimeout(onOpenContact, 320);
                }}
                type="button"
              >
                <span className="torn-menu-link__num">04</span>
                <span>CONTACTO</span>
              </button>
            </nav>

            <div className="torn-menu-footer">
              {profile.socials.map((s, idx) => (
                <React.Fragment key={s.label}>
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </React.Fragment>
              ))}
            </div>

            {/* Borde inferior de papel rasgado */}
            <svg
              className="torn-menu-sheet__tear"
              viewBox="0 0 1440 46"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                fill="#141210"
                d="M0,0 L1440,0 L1440,16 L1412,24 L1388,12 L1356,31 L1328,18 L1292,38 L1264,14 L1234,28 L1200,15 L1172,36 L1138,17 L1106,30 L1076,13 L1044,39 L1010,20 L978,33 L946,16 L916,29 L884,11 L852,37 L822,19 L790,34 L758,15 L726,41 L692,18 L660,31 L628,14 L594,35 L562,19 L532,29 L498,12 L468,38 L434,20 L402,32 L368,15 L336,36 L306,18 L272,30 L242,14 L210,39 L176,19 L144,31 L110,16 L76,34 L42,18 L14,29 L0,20 Z"
              />
            </svg>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Cortina en papel crema rasgado para transiciones entre vistas.
 */
export function PaperWipeCurtain({ isWiping }) {
  return (
    <AnimatePresence>
      {isWiping && (
        <motion.div
          className="paper-wipe-curtain"
          initial={{ y: "112%" }}
          animate={{ y: ["112%", "0%", "0%", "-112%"] }}
          transition={{ duration: 0.92, times: [0, 0.42, 0.58, 1], ease: [0.65, 0, 0.35, 1] }}
          aria-hidden="true"
        >
          <svg
            className="paper-wipe-curtain__tear-top"
            viewBox="0 0 1440 48"
            preserveAspectRatio="none"
          >
            <path
              fill="#f4ede1"
              d="M0,48 L1440,48 L1440,22 L1408,10 L1374,30 L1342,14 L1308,33 L1274,11 L1242,27 L1208,9 L1174,32 L1140,16 L1104,35 L1070,12 L1038,28 L1002,8 L968,31 L934,15 L900,34 L866,11 L830,29 L796,13 L762,36 L728,14 L692,30 L658,9 L622,32 L588,16 L552,35 L518,12 L484,29 L448,10 L414,33 L380,15 L344,31 L310,11 L276,28 L240,14 L206,35 L170,13 L136,29 L102,10 L68,32 L34,16 L0,26 Z"
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
