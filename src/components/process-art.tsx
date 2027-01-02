import type { ReactNode } from "react";

const icons: ReactNode[] = [
  // Discover: magnifier and speech bubble
  <>
    <circle className="art-fill" cx="27" cy="32" r="15" />
    <path d="M38 43l15 14M19 31a8 8 0 0 1 7-7" />
    <path d="M40 6h15a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-8l-6 5v-5h-1a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z" />
    <path d="M43 12h9M43 17h5" />
  </>,
  // Define: flow chart
  <>
    <path className="art-fill" d="M32 5l11 10-11 10-11-10z" />
    <path d="M32 25v9M15 42v-8h34v8" />
    <rect className="art-fill" x="6" y="42" width="18" height="14" rx="3" />
    <rect className="art-fill" x="40" y="42" width="18" height="14" rx="3" />
  </>,
  // Design: wireframe and pen nib
  <>
    <rect x="6" y="8" width="38" height="42" rx="4" />
    <path d="M6 18h38M12 13h1M18 13h1" />
    <rect className="art-fill" x="12" y="24" width="12" height="18" rx="2" />
    <path d="M30 26h8M30 32h5" />
    <path className="art-fill" d="M34 58l3-15 13-11 9 9-11 13z" />
    <path d="M34 58l11-11" />
    <circle cx="46" cy="46" r="2" />
  </>,
  // Develop: code window
  <>
    <rect className="art-fill" x="6" y="11" width="52" height="40" rx="5" />
    <path d="M6 21h52M12 16h1M18 16h1M24 29l-8 7 8 7M40 29l8 7-8 7M35 27l-6 18M22 58h20M32 51v7" />
  </>,
  // Deliver: rocket
  <>
    <path className="art-fill" d="M54 10c-13 0-24 8-31 20l11 11c12-7 20-18 20-31z" />
    <circle cx="40" cy="24" r="5" />
    <path d="M25 27l-11 1-6 9 12 1M37 39l-1 11-9 6-1-12M20 44c-6 1-10 6-10 10 4 0 9-4 10-10zM14 8v8M10 12h8M52 48v6M49 51h6" />
  </>,
];

const petals = Array.from({ length: 20 }, (_, i) => i * 18);

export function ProcessMedallion({ index }: { index: number }) {
  return (
    <svg className="step-art" viewBox="0 0 220 200" aria-hidden="true">
      <g className="step-plate">
        <circle className="plate-body" cx="122" cy="100" r="92" />
        <g className="plate-rim">
          <circle cx="122" cy="100" r="92" />
          <circle cx="122" cy="100" r="87" strokeWidth="0.8" />
          <circle cx="122" cy="100" r="68" />
          <circle cx="122" cy="100" r="64" strokeWidth="0.8" />
          {petals.map((angle) => (
            <g key={angle} transform={`rotate(${angle} 122 100)`}>
              <path className="plate-petal" d="M122 16c5 4 5 9 0 13-5-4-5-9 0-13z" />
              <circle className="plate-dot" cx="134" cy="23.5" r="1.6" />
            </g>
          ))}
        </g>
      </g>
      <g transform="translate(97 58) scale(1.3)">
        <g className="step-icon">{icons[index % icons.length]}</g>
      </g>
      <text className="step-numeral" x="48" y="150" textAnchor="middle">
        {index + 1}
      </text>
    </svg>
  );
}

export function ProcessOrnament() {
  return (
    <svg className="process-ornament" viewBox="0 0 320 32" aria-hidden="true">
      <path d="M4 16h96c14 0 16-11 26-11 8 0 9 9 3 10-4 1-6-4-2-5M316 16h-96c-14 0-16-11-26-11-8 0-9 9-3 10 4 1 6-4 2-5" />
      <path className="plate-petal" d="M160 3c8 7 8 15 0 26-8-11-8-19 0-26zM154 27c-12 0-17-7-16-14 8 1 14 6 16 14zM166 27c12 0 17-7 16-14-8 1-14 6-16 14z" />
      <circle cx="4" cy="16" r="2.5" />
      <circle cx="316" cy="16" r="2.5" />
    </svg>
  );
}

export function ProcessCorner({ corner }: { corner: "start" | "end" }) {
  return (
    <svg className={`process-corner process-corner-${corner}`} viewBox="0 0 200 200" aria-hidden="true">
      <circle className="corner-fill" cx="100" cy="100" r="96" />
      <circle cx="100" cy="100" r="96" />
      <circle cx="100" cy="100" r="72" />
      <circle cx="100" cy="100" r="67" />
      {petals.map((angle) => (
        <path key={angle} transform={`rotate(${angle} 100 100)`} d="M100 9c6 5 6 10 0 15-6-5-6-10 0-15z" />
      ))}
    </svg>
  );
}
