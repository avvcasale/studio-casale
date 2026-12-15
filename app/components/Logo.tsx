import React from "react";

interface LogoProps {
  className?: string;
  height?: number | string;
}

const Logo: React.FC<LogoProps> = ({ className = "", height = "40" }) => {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 540 80"
        className="w-auto max-w-full"
        style={{ height }}
        aria-label="Studio Legale Casale"
      >
        {/* Monogramma "AC" - Bordeaux #6b2737 */}
        <g
          fill="#6b2737"
          fontFamily="var(--font-lora), Georgia, serif"
          fontWeight="200"
          fontStyle="italic"
        >
          {/* Lettera A */}
          <text
            x="15"
            y="64"
            fontSize="68"
            letterSpacing="-2"
            className="select-none"
          >
            A
          </text>
          {/* Lettera C */}
          <text
            x="58"
            y="64"
            fontSize="68"
            letterSpacing="-2"
            className="select-none"
          >
            C
          </text>
        </g>

        {/* Separatore verticale sottile (opzionale, ma aiuta a bilanciare la struttura orizzontale) */}
        <line
          x1="125"
          y1="20"
          x2="125"
          y2="60"
          stroke="#d4d4d8" // colore neutro leggero
          strokeWidth="1.5"
        />

        {/* Testo "STUDIO LEGALE CASALE" - Grigio Antracite #404040 */}
        <text
          x="145"
          y="40"
          dominantBaseline="middle"
          fill="#fafafa"
          fontFamily="'Cinzel', 'Playfair Display SC', Georgia, serif"
          fontSize="17.5"
          fontWeight="400"
          letterSpacing="0.45em" // Forte spaziatura (tracking) come nel logo originale
          className="select-none uppercase"
        >
          Studio Legale Casale
        </text>
      </svg>
    </div>
  );
};

export default Logo;
