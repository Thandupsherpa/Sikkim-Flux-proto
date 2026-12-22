import React from 'react';
import { WorkHighlight } from '../data/sikkimFluxData';

interface HighlightArtworkProps {
  variant: WorkHighlight['visualVariant'];
  className?: string;
  hideLabels?: boolean;
}

export const HighlightArtwork: React.FC<HighlightArtworkProps> = ({
  variant,
  className = '',
  hideLabels = false,
}) => {
  switch (variant) {
    case 'sikkimova':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#0b0b0b] ${className}`}>
          <svg
            viewBox="0 0 800 500"
            className="w-full h-full object-cover"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <radialGradient id="sovaGlow" cx="72%" cy="32%" r="58%">
                <stop offset="0%" stopColor="#F9DC28" stopOpacity="0.22" />
                <stop offset="55%" stopColor="#F9DC28" stopOpacity="0.04" />
                <stop offset="100%" stopColor="#0b0b0b" stopOpacity="0" />
              </radialGradient>
              <pattern id="sovaGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="800" height="500" fill="#0b0b0b" />
            <rect width="800" height="500" fill="url(#sovaGrid)" />
            <rect width="800" height="500" fill="url(#sovaGlow)" />

            {/* Stylized Himalayan elevation contours */}
            <path
              d="M-40 360 Q140 240 290 290 T620 190 T840 260"
              fill="none"
              stroke="rgba(249,220,40,0.45)"
              strokeWidth="1.5"
            />
            <path
              d="M-40 395 Q160 275 315 325 T645 225 T840 295"
              fill="none"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.2"
            />
            <path
              d="M-40 430 Q180 315 340 360 T670 260 T840 330"
              fill="none"
              stroke="rgba(255,255,255,0.09)"
              strokeWidth="1"
            />

            {/* Connected hub geometry */}
            <line x1="250" y1="205" x2="465" y2="150" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="465" y1="150" x2="620" y2="235" stroke="#F9DC28" strokeWidth="1.4" strokeOpacity="0.65" />
            <line x1="465" y1="150" x2="495" y2="335" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="250" y1="205" x2="495" y2="335" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />

            <circle cx="465" cy="150" r="34" fill="#161616" stroke="#F9DC28" strokeWidth="1.8" />
            <circle cx="465" cy="150" r="6" fill="#F9DC28" />

            <circle cx="250" cy="205" r="22" fill="#161616" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
            <circle cx="620" cy="235" r="26" fill="#161616" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
            <circle cx="495" cy="335" r="20" fill="#161616" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />

            {/* Subtle node labels */}
            <text x="465" y="99" textAnchor="middle" fill="#F9DC28" fontSize="11" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
              ECOSYSTEM HUB
            </text>
            <text x="250" y="246" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
              STAYS
            </text>
            <text x="620" y="280" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
              TRAVEL &amp; TAXIS
            </text>
            <text x="495" y="374" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
              LOCAL BRANDS
            </text>
          </svg>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
          {!hideLabels && (
            <div className="absolute top-3 left-3 right-3 sm:top-5 sm:left-5 sm:right-5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[10px] sm:text-[11px] font-mono tracking-wider text-white/55">
              <span>27.3389° N, 88.6065° E</span>
              <span>DIGITAL PLATFORM</span>
            </div>
          )}
        </div>
      );

    case 'resort-film':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#121212] ${className}`}>
          <svg
            viewBox="0 0 800 500"
            className="w-full h-full object-cover"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="peakGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F9DC28" stopOpacity="0.28" />
                <stop offset="60%" stopColor="#262626" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#0d0d0d" />
              </linearGradient>
              <linearGradient id="skyWarm" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1b1a14" />
                <stop offset="100%" stopColor="#0d0d0d" />
              </linearGradient>
            </defs>
            <rect width="800" height="500" fill="url(#skyWarm)" />
            {/* Sun disc */}
            <circle cx="570" cy="145" r="78" fill="#F9DC28" fillOpacity="0.16" />
            <circle cx="570" cy="145" r="46" fill="#F9DC28" fillOpacity="0.92" />

            {/* Layered mountain silhouettes */}
            <polygon points="0,390 190,195 360,335 510,165 690,320 800,245 800,500 0,500" fill="url(#peakGrad1)" />
            <polygon points="0,425 140,295 290,380 465,245 620,375 800,285 800,500 0,500" fill="#141414" />
            <polygon points="0,455 210,360 390,435 595,355 800,415 800,500 0,500" fill="#0b0b0b" />

            {/* Cinema frame viewfinder reticles */}
            <g stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" fill="none">
              <path d="M44 74 L44 44 L74 44" />
              <path d="M726 44 L756 44 L756 74" />
              <path d="M44 426 L44 456 L74 456" />
              <path d="M726 456 L756 456 L756 426" />
            </g>
            {/* Center focus bracket */}
            <g stroke="#F9DC28" strokeWidth="1.2" opacity="0.8" fill="none">
              <line x1="382" y1="250" x2="394" y2="250" />
              <line x1="406" y1="250" x2="418" y2="250" />
              <line x1="400" y1="232" x2="400" y2="244" />
              <line x1="400" y1="256" x2="400" y2="268" />
            </g>
          </svg>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
          {!hideLabels && (
            <div className="absolute top-3 left-3 right-3 sm:top-5 sm:left-5 sm:right-5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[10px] sm:text-[11px] font-mono tracking-wider text-white/60">
              <span>16:9 / 9:16 MASTER</span>
              <span>FILM DIRECTION</span>
            </div>
          )}
        </div>
      );

    case 'culture-night':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#0e0e0e] ${className}`}>
          <svg
            viewBox="0 0 800 500"
            className="w-full h-full object-cover"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <radialGradient id="spotYellow" cx="50%" cy="10%" r="85%">
                <stop offset="0%" stopColor="#F9DC28" stopOpacity="0.35" />
                <stop offset="65%" stopColor="#F9DC28" stopOpacity="0.04" />
                <stop offset="100%" stopColor="#0e0e0e" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="800" height="500" fill="#0e0e0e" />
            <polygon points="240,0 560,0 760,500 40,500" fill="url(#spotYellow)" />

            {/* Sound wave rhythmic bars */}
            {Array.from({ length: 24 }).map((_, i) => {
              const x = 68 + i * 28.5;
              const h = 40 + Math.abs(Math.sin(i * 0.65)) * 180 + (i % 3 === 0 ? 45 : 0);
              const y = 250 - h / 2;
              const isAccent = i === 10 || i === 11 || i === 14;
              return (
                <rect
                  key={i}
                  x={x}
                  y={y}
                  width="12"
                  height={h}
                  fill={isAccent ? '#F9DC28' : 'rgba(255,255,255,0.14)'}
                />
              );
            })}
            <line x1="48" y1="250" x2="752" y2="250" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          </svg>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
          {!hideLabels && (
            <div className="absolute top-3 left-3 right-3 sm:top-5 sm:left-5 sm:right-5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[10px] sm:text-[11px] font-mono tracking-wider text-white/60">
              <span>STAGE &amp; COVERAGE</span>
              <span>LIVE EXPERIENCE</span>
            </div>
          )}
        </div>
      );

    case 'cafe-brand':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#141414] ${className}`}>
          <svg
            viewBox="0 0 800 500"
            className="w-full h-full object-cover"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect width="800" height="500" fill="#141414" />
            {/* Clean Swiss packaging geometry */}
            <circle cx="400" cy="240" r="158" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
            <circle cx="400" cy="240" r="118" fill="none" stroke="#F9DC28" strokeWidth="1.6" strokeDasharray="8 6" />
            <rect x="315" y="130" width="170" height="220" fill="#1b1b1b" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
            <rect x="315" y="130" width="170" height="62" fill="#F9DC28" />
            <line x1="340" y1="232" x2="460" y2="232" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
            <line x1="340" y1="252" x2="430" y2="252" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
            <line x1="340" y1="270" x2="445" y2="270" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
            <text x="400" y="168" textAnchor="middle" fill="#101010" fontSize="14" fontWeight="700" fontFamily="Archivo, sans-serif" letterSpacing="2">
              ORIGIN
            </text>
            <text x="400" y="324" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
              BRAND SYSTEM
            </text>
          </svg>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
          {!hideLabels && (
            <div className="absolute top-3 left-3 right-3 sm:top-5 sm:left-5 sm:right-5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[10px] sm:text-[11px] font-mono tracking-wider text-white/60">
              <span>IDENTITY &amp; ADS</span>
              <span>HOSPITALITY</span>
            </div>
          )}
        </div>
      );

    case 'founders-summit':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#101010] ${className}`}>
          <svg
            viewBox="0 0 800 500"
            className="w-full h-full object-cover"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect width="800" height="500" fill="#101010" />
            {/* Architectural dialogue columns */}
            {Array.from({ length: 8 }).map((_, i) => (
              <rect
                key={i}
                x={80 + i * 86}
                y={85 + (i % 2) * 32}
                width="48"
                height={330 - (i % 2) * 32}
                fill={i === 3 ? '#F9DC28' : '#1b1b1b'}
                fillOpacity={i === 3 ? 0.92 : 1}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1"
              />
            ))}
            <line x1="56" y1="360" x2="744" y2="360" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          </svg>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/20 to-transparent" />
          {!hideLabels && (
            <div className="absolute top-3 left-3 right-3 sm:top-5 sm:left-5 sm:right-5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[10px] sm:text-[11px] font-mono tracking-wider text-white/60">
              <span>PRESS &amp; STORY</span>
              <span>INSTITUTIONAL PR</span>
            </div>
          )}
        </div>
      );

    case 'organic-store':
    default:
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#111111] ${className}`}>
          <svg
            viewBox="0 0 800 500"
            className="w-full h-full object-cover"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect width="800" height="500" fill="#111111" />
            {/* Browser/commerce grid wireframe */}
            <rect x="95" y="75" width="610" height="350" rx="10" fill="#161616" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
            <line x1="95" y1="115" x2="705" y2="115" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
            <circle cx="122" cy="95" r="4" fill="rgba(255,255,255,0.35)" />
            <circle cx="138" cy="95" r="4" fill="rgba(255,255,255,0.2)" />
            <circle cx="154" cy="95" r="4" fill="#F9DC28" />

            <rect x="130" y="148" width="265" height="240" fill="#202020" stroke="rgba(255,255,255,0.08)" />
            <rect x="422" y="148" width="248" height="26" fill="rgba(255,255,255,0.15)" />
            <rect x="422" y="188" width="180" height="14" fill="rgba(255,255,255,0.08)" />
            <rect x="422" y="212" width="220" height="14" fill="rgba(255,255,255,0.08)" />
            <rect x="422" y="256" width="136" height="42" rx="4" fill="#F9DC28" />
            <line x1="175" y1="210" x2="350" y2="330" stroke="#F9DC28" strokeWidth="1.4" opacity="0.55" />
            <circle cx="262" cy="270" r="54" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
          </svg>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
          {!hideLabels && (
            <div className="absolute top-3 left-3 right-3 sm:top-5 sm:left-5 sm:right-5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[10px] sm:text-[11px] font-mono tracking-wider text-white/60">
              <span>COMMERCE &amp; FUNNEL</span>
              <span>WEB &amp; ADS</span>
            </div>
          )}
        </div>
      );
  }
};
