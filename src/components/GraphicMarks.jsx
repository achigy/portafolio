import React from "react";

/**
 * Sello editorial en estrella de 12 puntas (inspirado en las portadas SPEAK).
 */
export function StarburstSeal({ size = 64, label = "2026", className = "" }) {
  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        position: "relative",
        display: "grid",
        placeItems: "center",
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <polygon
          fill="#b91c22"
          stroke="#141210"
          strokeWidth="2"
          points="50,3 59,23 79,11 73,33 96,35 78,50 96,65 73,67 79,89 59,77 50,97 41,77 21,89 27,67 4,65 22,50 4,35 27,33 21,11 41,23"
        />
      </svg>
      <span
        style={{
          position: "absolute",
          fontFamily: "var(--font-mono)",
          fontSize: Math.max(9, size * 0.16),
          fontWeight: 600,
          color: "#faf5ec",
          letterSpacing: "0.06em",
        }}
      >
        {label}
      </span>
    </div>
  );
}

/**
 * Tira de código de barras editorial (referencia SPEAK / STREET VIBE).
 */
export function BarcodeStrip({ code = "012026" }) {
  const widths = [2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 3, 2];
  return (
    <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
      <div className="barcode-strip" aria-hidden="true">
        {widths.map((w, idx) => (
          <span key={idx} style={{ width: w }} />
        ))}
      </div>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: 8.5, letterSpacing: "0.14em" }}>
        ISSN · {code}
      </span>
    </div>
  );
}
