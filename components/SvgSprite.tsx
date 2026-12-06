import type { ReactNode, SVGProps } from 'react';

// Shared stroke style for the line icons.
const stroke = (width: number, join = true): SVGProps<SVGGElement> => ({
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: width,
  strokeLinecap: 'round',
  ...(join ? { strokeLinejoin: 'round' as const } : {}),
});

function IconSymbol({ id, size = 24, children }: { id: string; size?: number; children: ReactNode }) {
  return (
    <symbol id={id} viewBox={`0 0 ${size} ${size}`}>
      {children}
    </symbol>
  );
}

/** Icon sprite and brand mark, referenced site-wide via <use href="#id" />. */
export default function SvgSprite() {
  return (
    <svg className="sprite" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="g-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6E6C2" />
          <stop offset=".55" stopColor="#D8B97C" />
          <stop offset="1" stopColor="#A97D33" />
        </linearGradient>
        <symbol id="logo" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="14.25" fill="none" stroke="url(#g-gold)" strokeWidth="1.5" />
          <path d="M16 2.5v27" stroke="url(#g-gold)" strokeWidth="1" opacity=".45" />
          <path d="M7.5 20.5 13 15l4.5 3 7-7.5" fill="none" stroke="url(#g-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24.5" cy="10.5" r="2.1" fill="#F6E6C2" />
        </symbol>
        <IconSymbol id="i-arrow" size={16}>
          <g {...stroke(1.6)}><path d="M3 8h10M9 4l4 4-4 4" /></g>
        </IconSymbol>
        <IconSymbol id="i-check" size={16}>
          <g {...stroke(1.8)}><path d="M3 8.5 6.5 12 13 4.5" /></g>
        </IconSymbol>
        <IconSymbol id="i-x" size={16}>
          <g {...stroke(1.6, false)}><path d="M4.5 4.5l7 7M11.5 4.5l-7 7" /></g>
        </IconSymbol>
        <IconSymbol id="i-alpha">
          <g {...stroke(1.5)}><path d="M18 7.5c-1 4.8-3.1 9-6.4 9-2.6 0-4.1-2-4.1-4.5s1.5-4.5 4.1-4.5c3.1 0 4.3 4.8 6.4 9" /></g>
        </IconSymbol>
        <IconSymbol id="i-trend">
          <g {...stroke(1.5)}>
            <path d="M3.5 17.5 9 12l4 3 7.5-8.5" />
            <path d="M15.5 6.5h5v5" />
            <path d="M3.5 20.5h17" opacity=".4" />
          </g>
        </IconSymbol>
        <IconSymbol id="i-split">
          <g {...stroke(1.5)}>
            <path d="M3 12h6" />
            <path d="M9 12c3 0 3-6 6-6h6M9 12h12M9 12c3 0 3 6 6 6h6" />
            <path d="M18.5 3.5 21 6l-2.5 2.5M18.5 15.5 21 18l-2.5 2.5" />
          </g>
        </IconSymbol>
        <IconSymbol id="i-shield">
          <g {...stroke(1.5)}>
            <path d="M12 3 19 6v5.2c0 4.4-3 8.1-7 9.8-4-1.7-7-5.4-7-9.8V6l7-3z" />
            <path d="m9 12 2.2 2.2L15.5 10" />
          </g>
        </IconSymbol>
        <IconSymbol id="i-db">
          <g {...stroke(1.5)}>
            <ellipse cx="12" cy="6" rx="7" ry="2.8" />
            <path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" />
            <path d="M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" />
          </g>
        </IconSymbol>
        <IconSymbol id="i-radar">
          <g {...stroke(1.5)}>
            <circle cx="12" cy="12" r="1.8" />
            <path d="M8.6 15.4a4.8 4.8 0 0 1 0-6.8M15.4 8.6a4.8 4.8 0 0 1 0 6.8M5.6 18.4a9 9 0 0 1 0-12.8M18.4 5.6a9 9 0 0 1 0 12.8" />
          </g>
        </IconSymbol>
        <IconSymbol id="i-sliders">
          <g {...stroke(1.5)}>
            <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
            <circle cx="15" cy="7" r="2" />
            <circle cx="9" cy="17" r="2" />
          </g>
        </IconSymbol>
        <IconSymbol id="i-server">
          <g {...stroke(1.5)}>
            <rect x="4" y="4" width="16" height="6.5" rx="1.6" />
            <rect x="4" y="13.5" width="16" height="6.5" rx="1.6" />
            <path d="M8 7.25h.01M8 16.75h.01M12 7.25h4M12 16.75h4" />
          </g>
        </IconSymbol>
        <IconSymbol id="i-lock">
          <g {...stroke(1.5)}>
            <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
            <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2" />
          </g>
        </IconSymbol>
        <IconSymbol id="i-log">
          <g {...stroke(1.5)}>
            <path d="M7 3.5h7.5L19 8v12.5H7z" />
            <path d="M14.5 3.5V8H19M10 12.5h6M10 16h6" />
          </g>
        </IconSymbol>
        <IconSymbol id="i-user">
          <g {...stroke(1.5)}>
            <circle cx="9.5" cy="8" r="3.5" />
            <path d="M3.5 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
            <path d="m16 11 2 2 4-4" />
          </g>
        </IconSymbol>
      </defs>
    </svg>
  );
}
