import type { DiceFace } from '@/game/dice';

const BG: Record<DiceFace, string> = {
  sol: '#F2C21B',
  hoja: '#2F9E3F',
  ola: '#2468D8',
  llama: '#E0342B',
  estrella: '#2B2523',
  pergamino: '#FDF7E1',
};

function Glyph({ face }: { face: DiceFace }) {
  switch (face) {
    case 'sol':
      return <circle cx="20" cy="20" r="6" fill="#2B2523" />;
    case 'hoja':
      return <path d="M10 29C10 16 16 11 29 11c0 12-6 18-19 18z" fill="#1F3A2E" />;
    case 'ola':
      return (
        <path
          d="M6 17q5-5 9 0t9 0 9 0M6 25q5-5 9 0t9 0 9 0"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
        />
      );
    case 'llama':
      return (
        <path
          d="M20 7c2 7 9 9 9 16a9 9 0 0 1-18 0c0-4 2-6 4-9 1 2 2 3 2 5 2-3 3-7 3-12z"
          fill="#FFFFFF"
        />
      );
    case 'estrella':
      return (
        <polygon points="20,6 24,16 35,16 26,23 29,34 20,27 11,34 14,23 5,16 16,16" fill="#F2C21B" />
      );
    case 'pergamino':
      return (
        <g fill="none" stroke="#2B2523" strokeWidth="2.5" strokeLinecap="round">
          <rect x="10" y="9" width="20" height="22" rx="3" />
          <path d="M15 16h10M15 21h10M15 26h6" />
        </g>
      );
  }
}

/** Icono redondo de una cara del dado. Decorativo: el texto va al lado. */
export function SymbolIcon({ face, size = 26 }: { face: DiceFace; size?: number }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="20" fill={BG[face]} />
      <Glyph face={face} />
    </svg>
  );
}
