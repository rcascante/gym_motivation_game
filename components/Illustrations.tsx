// Hand-drawn illustrations and icons exported from Figma (Componentes page).
// Ink strokes use currentColor; the blue accent uses the boli token.

const ink = { stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;
const boli = "var(--color-boli)";

export function Door({ size = 130 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 130 130" fill="none" aria-hidden="true" focusable="false">
      <path d="M32.5 112.667H75.8333L123.5 127.833H4.33333L32.5 112.667Z" fill={boli} />
      <path d="M32.5 13H75.8333V112.667H32.5V13Z" strokeWidth="3.5" {...ink} />
      <path d="M75.8333 13L101.833 23.8333V119.167L75.8333 112.667V13Z" strokeWidth="3.5" {...ink} />
      <path d="M94.25 69.3334V71.5" strokeWidth="3.5" {...ink} />
      <path
        d="M54.1667 43.3334C54.1667 32.5 67.1667 32.5 67.1667 41.1667C67.1667 47.6667 60.6667 47.6667 60.6667 54.1667M60.6667 62.8334V63.9167"
        strokeWidth="3"
        {...ink}
      />
    </svg>
  );
}

export function Kettlebell({ size = 112 }: { size?: number }) {
  return (
    <svg width={size} height={(size * 104) / 112} viewBox="0 0 112 104" fill="none" aria-hidden="true" focusable="false">
      <path d="M52.2 92.7C66.6146 92.7 78.3 83.0294 78.3 71.1C78.3 59.1706 66.6146 49.5 52.2 49.5C37.7853 49.5 26.1 59.1706 26.1 71.1C26.1 83.0294 37.7853 92.7 52.2 92.7Z" fill={boli} />
      <path d="M32.4 44.9999C27.9 17.9999 71.1 17.9999 66.6 44.9999" strokeWidth="2" {...ink} />
      <path d="M40.5 44.9999C38.7 29.6999 60.3 29.6999 58.5 44.9999" strokeWidth="2" {...ink} />
      <path
        d="M26.9999 50.3998C16.1999 65.6998 19.7999 89.9998 49.4999 91.7998C79.1999 89.9998 82.7999 65.6998 71.9999 50.3998C65.6999 42.2998 33.2999 42.2998 26.9999 50.3998Z"
        strokeWidth="2"
        {...ink}
      />
      <path d="M16.2 95.3999H88.2" strokeWidth="2" {...ink} />
      <path d="M49.5 9.00002V0.900024M19.8 18.9L13.5 12.6M79.2 18.9L85.5 12.6M9.00002 46.8H0.900024" strokeWidth="1.8" stroke="currentColor" strokeLinecap="round" />
      <path
        d="M88.2 18.9L90.45 13.5L92.7 18.9L98.1 21.15L92.7 23.4L90.45 28.8L88.2 23.4L82.8 21.15L88.2 18.9ZM8.10002 28.8L9.90002 24.75L11.7 28.8L15.75 30.6L11.7 32.4L9.90002 36.45L8.10002 32.4L4.05002 30.6L8.10002 28.8Z"
        fill={boli}
      />
    </svg>
  );
}

export function Calendar({ size = 78 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 78 78" fill="none" aria-hidden="true" focusable="false">
      <path d="M52 57.85C56.667 57.85 60.45 54.067 60.45 49.4C60.45 44.733 56.667 40.95 52 40.95C47.333 40.95 43.55 44.733 43.55 49.4C43.55 54.067 47.333 57.85 52 57.85Z" fill={boli} />
      <path d="M13 16.9H65C66.436 16.9 67.6 18.064 67.6 19.5V66.3C67.6 67.736 66.436 68.9 65 68.9H13C11.564 68.9 10.4 67.736 10.4 66.3V19.5C10.4 18.064 11.564 16.9 13 16.9Z" strokeWidth="3.5" {...ink} />
      <path d="M10.4 29.9H67.6" strokeWidth="3.5" {...ink} />
      <path d="M24.7 10.4V23.4M53.3 10.4V23.4" strokeWidth="3.5" {...ink} />
      <path d="M36.4 44.2C36.4 48.508 32.908 52 28.6 52C24.292 52 20.8 48.508 20.8 44.2C20.8 39.892 24.292 36.4 28.6 36.4C32.908 36.4 36.4 39.892 36.4 44.2Z" strokeWidth="3.5" {...ink} />
      <path d="M58.5 48.1C58.5 53.126 54.426 57.2 49.4 57.2C44.374 57.2 40.3 53.126 40.3 48.1C40.3 43.074 44.374 39 49.4 39C54.426 39 58.5 43.074 58.5 48.1Z" strokeWidth="3.5" {...ink} />
      <path d="M18.2 59.8H21.45M33.8 59.8H37.05M41.6 39H44.85M59.8 39H63.05" strokeWidth="3.5" {...ink} />
    </svg>
  );
}

const icon = { width: 20, height: 20, viewBox: "0 0 20 20", fill: "none", "aria-hidden": true, focusable: false } as const;
const line = { ...ink, strokeWidth: 1.66667 };

// Librería «Icono / *» (Figma Componentes): 20 px, geometría Lucide, trazo 1,67.
export const ArrowLeftIcon = () => (
  <svg {...icon}>
    <path d="M10 15.833L4.167 10L10 4.167M15.833 10H4.167" {...line} />
  </svg>
);
export const ArrowRightIcon = () => (
  <svg {...icon}>
    <path d="M10 4.167L15.833 10L10 15.833M4.167 10H15.833" {...line} />
  </svg>
);
export const ArrowUpRightIcon = () => (
  <svg {...icon}>
    <path d="M5.833 5.833H14.167V14.167M5.833 14.167L14.167 5.833" {...line} />
  </svg>
);
export const CloseIcon = () => (
  <svg {...icon}>
    <path d="M15 5L5 15M5 5L15 15" {...line} />
  </svg>
);
export const RotateIcon = () => (
  <svg {...icon}>
    <path d="M2.5 10A7.5 7.5 0 0 1 10 2.5A8.125 8.125 0 0 1 15.617 4.783L17.5 6.667M17.5 2.5V6.667H13.333M17.5 10A7.5 7.5 0 0 1 10 17.5A8.125 8.125 0 0 1 4.383 15.217L2.5 13.333M6.667 13.333H2.5V17.5" {...line} />
  </svg>
);
