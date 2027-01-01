import React, { useState } from 'react';

export type TechnicalVisualKind =
  | 'server-corridor'
  | 'network-cabling'
  | 'code-workstation'
  | 'pc-assembly'
  | 'cctv-camera'
  | 'b2b-desk';

interface TechnicalVisualProps {
  kind: TechnicalVisualKind;
  src: string;
  alt: string;
  tag?: string;
  caption?: string;
  className?: string;
  captionClassName?: string;
}

const BlueprintIllustration: React.FC<{ kind: TechnicalVisualKind }> = ({ kind }) => {
  switch (kind) {
    case 'server-corridor':
      return (
        <svg
          viewBox="0 0 640 520"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="640" height="520" fill="#1B263B" />
          {/* Architectural perspective corridor grid */}
          <g stroke="#415A77" strokeOpacity="0.4" strokeWidth="1">
            <line x1="0" y1="60" x2="640" y2="60" />
            <line x1="0" y1="120" x2="640" y2="120" />
            <line x1="0" y1="180" x2="640" y2="180" />
            <line x1="0" y1="240" x2="640" y2="240" />
            <line x1="0" y1="300" x2="640" y2="300" />
            <line x1="0" y1="360" x2="640" y2="360" />
            <line x1="0" y1="420" x2="640" y2="420" />
            <line x1="80" y1="0" x2="80" y2="520" />
            <line x1="160" y1="0" x2="160" y2="520" />
            <line x1="240" y1="0" x2="240" y2="520" />
            <line x1="320" y1="0" x2="320" y2="520" />
            <line x1="400" y1="0" x2="400" y2="520" />
            <line x1="480" y1="0" x2="480" y2="520" />
            <line x1="560" y1="0" x2="560" y2="520" />
          </g>

          {/* Corridor vanishing lines */}
          <g stroke="#415A77" strokeOpacity="0.65" strokeWidth="1.2">
            <line x1="40" y1="40" x2="270" y2="185" />
            <line x1="600" y1="40" x2="370" y2="185" />
            <line x1="40" y1="480" x2="270" y2="335" />
            <line x1="600" y1="480" x2="370" y2="335" />
            <rect x="270" y="185" width="100" height="150" stroke="#F8FAFC" strokeOpacity="0.28" />
          </g>

          {/* Left server rack bays */}
          <g stroke="#F8FAFC" strokeOpacity="0.45" strokeWidth="1.2">
            <polygon points="75,65 165,120 165,400 75,455" fill="#152033" />
            <polygon points="180,128 245,170 245,350 180,392" fill="#172236" />
            {/* Rack blade slots */}
            {[110, 145, 180, 215, 250, 285, 320, 355, 390].map((y) => (
              <line key={`l-${y}`} x1="88" y1={y} x2="152" y2={y + 18} strokeOpacity="0.35" />
            ))}
            {[160, 190, 220, 250, 280, 310, 340].map((y) => (
              <line key={`l2-${y}`} x1="190" y1={y} x2="236" y2={y + 12} strokeOpacity="0.3" />
            ))}
          </g>

          {/* Right server rack bays */}
          <g stroke="#F8FAFC" strokeOpacity="0.45" strokeWidth="1.2">
            <polygon points="565,65 475,120 475,400 565,455" fill="#152033" />
            <polygon points="460,128 395,170 395,350 460,392" fill="#172236" />
            {[110, 145, 180, 215, 250, 285, 320, 355, 390].map((y) => (
              <line key={`r-${y}`} x1="552" y1={y} x2="488" y2={y + 18} strokeOpacity="0.35" />
            ))}
            {[160, 190, 220, 250, 280, 310, 340].map((y) => (
              <line key={`r2-${y}`} x1="450" y1={y} x2="404" y2={y + 12} strokeOpacity="0.3" />
            ))}
          </g>

          {/* Overhead structured cable tray */}
          <g stroke="#415A77" strokeWidth="1.5">
            <polygon points="150,40 490,40 370,185 270,185" fill="#1E2D45" fillOpacity="0.65" />
            <line x1="210" y1="40" x2="295" y2="185" />
            <line x1="320" y1="40" x2="320" y2="185" />
            <line x1="430" y1="40" x2="345" y2="185" />
          </g>

          {/* Floor containment lane */}
          <g stroke="#415A77" strokeWidth="1.2">
            <polygon points="145,480 495,480 370,335 270,335" fill="#131D2E" fillOpacity="0.7" />
            <line x1="230" y1="480" x2="295" y2="335" />
            <line x1="410" y1="480" x2="345" y2="335" />
          </g>

          {/* Crimson precision telemetry indicators */}
          <g>
            <rect x="96" y="132" width="12" height="3" fill="#D91A2A" />
            <rect x="96" y="202" width="12" height="3" fill="#D91A2A" />
            <rect x="96" y="307" width="12" height="3" fill="#D91A2A" />
            <rect x="532" y="167" width="12" height="3" fill="#D91A2A" />
            <rect x="532" y="272" width="12" height="3" fill="#D91A2A" />
            <rect x="290" y="245" width="60" height="2" fill="#D91A2A" />
            <circle cx="320" cy="246" r="18" stroke="#D91A2A" strokeOpacity="0.7" strokeWidth="1.2" />
            <line x1="320" y1="216" x2="320" y2="276" stroke="#F8FAFC" strokeOpacity="0.25" />
          </g>

          {/* Corner engineering registration marks */}
          <g stroke="#F8FAFC" strokeOpacity="0.4" strokeWidth="1.2">
            <polyline points="24,42 24,24 42,24" />
            <polyline points="598,24 616,24 616,42" />
            <polyline points="24,478 24,496 42,496" />
            <polyline points="598,496 616,496 616,478" />
          </g>
        </svg>
      );

    case 'network-cabling':
      return (
        <svg viewBox="0 0 480 260" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="480" height="260" fill="#1B263B" />
          <g stroke="#415A77" strokeOpacity="0.35" strokeWidth="1">
            {[40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="260" />
            ))}
            {[40, 80, 120, 160, 200, 240].map((y) => (
              <line key={y} x1="0" y1={y} x2="480" y2={y} />
            ))}
          </g>
          {/* Patch panel units */}
          <rect x="44" y="42" width="392" height="52" fill="#152033" stroke="#F8FAFC" strokeOpacity="0.4" />
          <rect x="44" y="110" width="392" height="52" fill="#152033" stroke="#F8FAFC" strokeOpacity="0.4" />
          {/* Ethernet ports */}
          {Array.from({ length: 12 }).map((_, i) => (
            <React.Fragment key={i}>
              <rect
                x={62 + i * 30}
                y="58"
                width="18"
                height="20"
                stroke="#415A77"
                strokeWidth="1.2"
                fill="#1B263B"
              />
              <rect
                x={62 + i * 30}
                y="126"
                width="18"
                height="20"
                stroke="#415A77"
                strokeWidth="1.2"
                fill="#1B263B"
              />
              <rect
                x={68 + i * 30}
                y="52"
                width="6"
                height="2.5"
                fill={i % 4 === 0 ? '#D91A2A' : '#415A77'}
              />
            </React.Fragment>
          ))}
          {/* Structured cable trunk lines */}
          <g stroke="#F8FAFC" strokeOpacity="0.35" strokeWidth="1.2">
            <path d="M71 146 V195 H240 V230" />
            <path d="M131 146 V188 H240" />
            <path d="M191 146 V182 H240" />
            <path d="M281 146 V182 H240" />
            <path d="M341 146 V188 H240" />
            <path d="M401 146 V195 H240" />
          </g>
          <path d="M240 162 V230" stroke="#D91A2A" strokeWidth="2" />
          <circle cx="240" cy="195" r="4" fill="#D91A2A" />
        </svg>
      );

    case 'code-workstation':
      return (
        <svg viewBox="0 0 480 260" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="480" height="260" fill="#1B263B" />
          <g stroke="#415A77" strokeOpacity="0.35" strokeWidth="1">
            {[40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="260" />
            ))}
            {[40, 80, 120, 160, 200, 240].map((y) => (
              <line key={y} x1="0" y1={y} x2="480" y2={y} />
            ))}
          </g>
          {/* Main IDE frame */}
          <rect x="44" y="34" width="392" height="192" fill="#141E30" stroke="#F8FAFC" strokeOpacity="0.4" />
          <line x1="44" y1="60" x2="436" y2="60" stroke="#415A77" />
          <line x1="140" y1="60" x2="140" y2="226" stroke="#415A77" />
          <rect x="58" y="44" width="8" height="6" fill="#D91A2A" />
          <rect x="72" y="44" width="8" height="6" fill="#415A77" />
          <rect x="86" y="44" width="8" height="6" fill="#415A77" />
          {/* Sidebar tree */}
          {[80, 98, 116, 134, 152, 170, 188].map((y, idx) => (
            <line
              key={y}
              x1={idx % 2 === 0 ? 58 : 68}
              y1={y}
              x2={idx % 2 === 0 ? 120 : 114}
              y2={y}
              stroke="#F8FAFC"
              strokeOpacity={idx === 2 ? '0.75' : '0.3'}
              strokeWidth="2"
            />
          ))}
          {/* Code architecture blocks */}
          <rect x="162" y="78" width="90" height="34" stroke="#F8FAFC" strokeOpacity="0.45" fill="#1B263B" />
          <rect x="292" y="78" width="120" height="34" stroke="#F8FAFC" strokeOpacity="0.45" fill="#1B263B" />
          <rect x="162" y="142" width="115" height="58" stroke="#415A77" fill="#1B263B" />
          <rect x="302" y="142" width="110" height="58" stroke="#D91A2A" strokeOpacity="0.85" fill="#1B263B" />
          <line x1="252" y1="95" x2="292" y2="95" stroke="#D91A2A" strokeWidth="1.5" />
          <line x1="207" y1="112" x2="207" y2="142" stroke="#415A77" strokeWidth="1.5" />
          <line x1="352" y1="112" x2="352" y2="142" stroke="#D91A2A" strokeWidth="1.5" />
          {/* Code bars inside boxes */}
          <line x1="176" y1="160" x2="255" y2="160" stroke="#F8FAFC" strokeOpacity="0.45" strokeWidth="2" />
          <line x1="176" y1="174" x2="236" y2="174" stroke="#415A77" strokeWidth="2" />
          <line x1="176" y1="188" x2="248" y2="188" stroke="#415A77" strokeWidth="2" />
          <line x1="316" y1="162" x2="394" y2="162" stroke="#F8FAFC" strokeOpacity="0.6" strokeWidth="2" />
          <line x1="316" y1="178" x2="372" y2="178" stroke="#D91A2A" strokeWidth="2" />
        </svg>
      );

    case 'pc-assembly':
      return (
        <svg viewBox="0 0 480 260" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="480" height="260" fill="#1B263B" />
          <g stroke="#415A77" strokeOpacity="0.35" strokeWidth="1">
            {[40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="260" />
            ))}
            {[40, 80, 120, 160, 200, 240].map((y) => (
              <line key={y} x1="0" y1={y} x2="480" y2={y} />
            ))}
          </g>
          {/* Enterprise monitor */}
          <rect x="64" y="48" width="210" height="132" fill="#141E30" stroke="#F8FAFC" strokeOpacity="0.45" strokeWidth="1.5" />
          <rect x="76" y="60" width="186" height="108" stroke="#415A77" />
          <line x1="169" y1="180" x2="169" y2="208" stroke="#F8FAFC" strokeOpacity="0.5" strokeWidth="2" />
          <line x1="128" y1="208" x2="210" y2="208" stroke="#F8FAFC" strokeOpacity="0.5" strokeWidth="2" />
          {/* Workstation tower blueprint */}
          <rect x="304" y="38" width="112" height="174" fill="#141E30" stroke="#F8FAFC" strokeOpacity="0.5" strokeWidth="1.5" />
          <rect x="320" y="54" width="80" height="22" stroke="#415A77" />
          <rect x="320" y="88" width="80" height="58" stroke="#415A77" />
          <circle cx="360" cy="117" r="18" stroke="#F8FAFC" strokeOpacity="0.35" />
          <circle cx="360" cy="117" r="6" stroke="#D91A2A" strokeWidth="1.5" />
          {/* Ventilation louvers */}
          {[162, 172, 182, 192].map((y) => (
            <line key={y} x1="322" y1={y} x2="398" y2={y} stroke="#415A77" strokeWidth="1.5" />
          ))}
          <rect x="386" y="62" width="6" height="6" fill="#D91A2A" />
          {/* Schematic dimension lines */}
          <line x1="64" y1="226" x2="274" y2="226" stroke="#D91A2A" strokeOpacity="0.7" />
          <line x1="304" y1="226" x2="416" y2="226" stroke="#415A77" />
        </svg>
      );

    case 'cctv-camera':
      return (
        <svg viewBox="0 0 480 260" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="480" height="260" fill="#1B263B" />
          <g stroke="#415A77" strokeOpacity="0.35" strokeWidth="1">
            {[40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="260" />
            ))}
            {[40, 80, 120, 160, 200, 240].map((y) => (
              <line key={y} x1="0" y1={y} x2="480" y2={y} />
            ))}
          </g>
          {/* Coverage frustum cone */}
          <polygon points="222,124 440,48 440,224" fill="#415A77" fillOpacity="0.22" />
          <line x1="222" y1="124" x2="440" y2="48" stroke="#D91A2A" strokeDasharray="5 4" strokeWidth="1.2" />
          <line x1="222" y1="124" x2="440" y2="224" stroke="#D91A2A" strokeDasharray="5 4" strokeWidth="1.2" />
          {/* Architectural range arcs */}
          <path d="M300 96 A100 100 0 0 1 300 162" stroke="#F8FAFC" strokeOpacity="0.28" />
          <path d="M362 74 A165 165 0 0 1 362 190" stroke="#F8FAFC" strokeOpacity="0.2" />
          {/* Wall bracket + bullet camera orthographic */}
          <rect x="64" y="96" width="12" height="76" fill="#141E30" stroke="#F8FAFC" strokeOpacity="0.55" />
          <polyline points="76,134 116,134 134,116" stroke="#F8FAFC" strokeOpacity="0.6" strokeWidth="2.2" />
          <polygon
            points="116,90 218,108 210,148 108,130"
            fill="#141E30"
            stroke="#F8FAFC"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          <line x1="186" y1="103" x2="179" y2="142" stroke="#415A77" strokeWidth="1.5" />
          <circle cx="215" cy="128" r="7" fill="#1B263B" stroke="#D91A2A" strokeWidth="1.8" />
          {/* Target calibration crosshair */}
          <circle cx="385" cy="136" r="14" stroke="#F8FAFC" strokeOpacity="0.4" />
          <line x1="365" y1="136" x2="405" y2="136" stroke="#D91A2A" strokeOpacity="0.8" />
          <line x1="385" y1="116" x2="385" y2="156" stroke="#D91A2A" strokeOpacity="0.8" />
        </svg>
      );

    case 'b2b-desk':
    default:
      return (
        <svg viewBox="0 0 480 220" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="480" height="220" fill="#1B263B" />
          <g stroke="#415A77" strokeOpacity="0.35" strokeWidth="1">
            {[40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="220" />
            ))}
            {[40, 80, 120, 160, 200].map((y) => (
              <line key={y} x1="0" y1={y} x2="480" y2={y} />
            ))}
          </g>
          <rect x="44" y="38" width="175" height="104" fill="#141E30" stroke="#F8FAFC" strokeOpacity="0.45" />
          <rect x="260" y="38" width="175" height="104" fill="#141E30" stroke="#F8FAFC" strokeOpacity="0.45" />
          <line x1="219" y1="90" x2="260" y2="90" stroke="#D91A2A" strokeWidth="1.5" />
          <rect x="64" y="60" width="90" height="8" fill="#415A77" />
          <rect x="64" y="78" width="132" height="4" fill="#415A77" fillOpacity="0.6" />
          <rect x="64" y="90" width="110" height="4" fill="#415A77" fillOpacity="0.6" />
          <rect x="64" y="110" width="46" height="14" fill="#D91A2A" />
          <polyline points="282,118 312,92 342,102 374,72 414,82" stroke="#D91A2A" strokeWidth="2" />
          <line x1="44" y1="176" x2="436" y2="176" stroke="#F8FAFC" strokeOpacity="0.35" strokeWidth="2" />
        </svg>
      );
  }
};

/**
 * Displays cool-toned technical photography from public/images/ when present,
 * graded with a subtle #1B263B cool tint. When absent, renders a precision
 * architectural SVG technical blueprint tinted in #1B263B / #415A77.
 */
export const TechnicalVisual: React.FC<TechnicalVisualProps> = ({
  kind,
  src,
  alt,
  tag,
  caption,
  className = '',
  captionClassName = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#1B263B] ${className}`}>
      {!imgFailed ? (
        <>
          <img
            src={src}
            alt={alt}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
            loading={kind === 'server-corridor' ? 'eager' : 'lazy'}
            decoding="async"
          />
          <div className="pointer-events-none absolute inset-0 bg-[#1B263B]/25 mix-blend-multiply" />
        </>
      ) : (
        <div className="h-full w-full" role="img" aria-label={alt}>
          <BlueprintIllustration kind={kind} />
        </div>
      )}

      {(tag || caption) && (
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 border-t border-white/15 bg-[#1B263B]/90 px-4 py-2.5 backdrop-blur-[2px] ${captionClassName}`}
        >
          {tag && (
            <div className="flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 shrink-0 bg-[#D91A2A]" />
              <span className="font-heading text-[10px] tracking-[0.14em] text-[#F8FAFC]/90 uppercase">
                {tag}
              </span>
            </div>
          )}
          {caption && (
            <p className="mt-0.5 text-xs text-[#F8FAFC]/80 leading-snug">{caption}</p>
          )}
        </div>
      )}
    </div>
  );
};

