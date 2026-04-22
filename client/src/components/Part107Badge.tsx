export default function Part107Badge({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dimensions = {
    sm: { outer: 120, inner: 96, font: { faa: 13, part: 9, num: 20, cert: 8, pilot: 7 } },
    md: { outer: 180, inner: 144, font: { faa: 19, part: 13, num: 30, cert: 11, pilot: 10 } },
    lg: { outer: 240, inner: 192, font: { faa: 26, part: 17, num: 40, cert: 15, pilot: 13 } },
  }[size];

  const { outer, inner, font } = dimensions;
  const center = outer / 2;

  const dashes = 36;
  const dashAngleStep = 360 / dashes;

  return (
    <svg
      width={outer}
      height={outer}
      viewBox={`0 0 ${outer} ${outer}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="FAA Part 107 Certified Remote Pilot Badge"
    >
      <defs>
        <radialGradient id="badgeBg" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#1e4a8f" />
          <stop offset="100%" stopColor="#0d2a5e" />
        </radialGradient>
        <radialGradient id="innerGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#0d2a5e" stopOpacity="0" />
        </radialGradient>
        <filter id="badgeShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#0d2a5e" floodOpacity="0.6" />
        </filter>
        <filter id="glowFilter">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="goldRing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f0c040" />
          <stop offset="25%" stopColor="#fde68a" />
          <stop offset="50%" stopColor="#d97706" />
          <stop offset="75%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#f0c040" />
        </linearGradient>
        <linearGradient id="goldRingInner" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="50%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      {/* Outer gold ring */}
      <circle
        cx={center}
        cy={center}
        r={center - 2}
        fill="url(#goldRing)"
        filter="url(#badgeShadow)"
      />

      {/* Tick marks around ring */}
      {Array.from({ length: dashes }).map((_, i) => {
        const angle = (i * dashAngleStep - 90) * (Math.PI / 180);
        const rOuter = center - 3;
        const rInner = center - 3 - (i % 3 === 0 ? 7 : 4);
        const x1 = center + rOuter * Math.cos(angle);
        const y1 = center + rOuter * Math.sin(angle);
        const x2 = center + rInner * Math.cos(angle);
        const y2 = center + rInner * Math.sin(angle);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={i % 3 === 0 ? '#fff8dc' : '#c49a00'}
            strokeWidth={i % 3 === 0 ? 1.5 : 0.8}
          />
        );
      })}

      {/* Inner dark circle */}
      <circle
        cx={center}
        cy={center}
        r={inner / 2}
        fill="url(#badgeBg)"
      />

      {/* Inner glow overlay */}
      <circle
        cx={center}
        cy={center}
        r={inner / 2}
        fill="url(#innerGlow)"
      />

      {/* Inner gold border ring */}
      <circle
        cx={center}
        cy={center}
        r={inner / 2}
        fill="none"
        stroke="url(#goldRingInner)"
        strokeWidth="1.5"
      />

      {/* Stars row */}
      {[-2, -1, 0, 1, 2].map((offset, i) => {
        const starX = center + offset * (inner * 0.14);
        const starY = center - inner * 0.36;
        return (
          <text
            key={i}
            x={starX}
            y={starY}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={font.pilot + 1}
            fill="#fbbf24"
            filter="url(#glowFilter)"
          >
            ★
          </text>
        );
      })}

      {/* FAA label */}
      <text
        x={center}
        y={center - inner * 0.18}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={font.faa}
        fontWeight="900"
        fontFamily="Arial, sans-serif"
        fill="#fde68a"
        letterSpacing="4"
        filter="url(#glowFilter)"
      >
        FAA
      </text>

      {/* Thin separator line */}
      <line
        x1={center - inner * 0.28}
        y1={center - inner * 0.04}
        x2={center + inner * 0.28}
        y2={center - inner * 0.04}
        stroke="#fbbf24"
        strokeWidth="0.8"
        strokeOpacity="0.7"
      />

      {/* PART label */}
      <text
        x={center}
        y={center + inner * 0.06}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={font.part}
        fontWeight="700"
        fontFamily="Arial, sans-serif"
        fill="#93c5fd"
        letterSpacing="3"
      >
        PART
      </text>

      {/* 107 large number */}
      <text
        x={center}
        y={center + inner * 0.22}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={font.num}
        fontWeight="900"
        fontFamily="Arial, sans-serif"
        fill="#ffffff"
        letterSpacing="2"
        filter="url(#glowFilter)"
      >
        107
      </text>

      {/* Thin separator line bottom */}
      <line
        x1={center - inner * 0.28}
        y1={center + inner * 0.32}
        x2={center + inner * 0.28}
        y2={center + inner * 0.32}
        stroke="#fbbf24"
        strokeWidth="0.8"
        strokeOpacity="0.7"
      />

      {/* CERTIFIED label */}
      <text
        x={center}
        y={center + inner * 0.39}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={font.cert}
        fontWeight="700"
        fontFamily="Arial, sans-serif"
        fill="#fde68a"
        letterSpacing="2.5"
      >
        CERTIFIED
      </text>

      {/* Remote Pilot label */}
      <text
        x={center}
        y={center + inner * 0.47}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={font.pilot}
        fontWeight="500"
        fontFamily="Arial, sans-serif"
        fill="#93c5fd"
        letterSpacing="1"
      >
        Remote Pilot
      </text>
    </svg>
  );
}
