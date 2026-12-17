export function BrandLogo({ size = 'md', showTagline = false }) {
  const iconSize = size === 'sm' ? 34 : 40;

  return (
    <span className="brand-logo">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="brand-logo__mark"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="mfBrandGrad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0A66C2" />
            <stop offset="100%" stopColor="#15336B" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#mfBrandGrad)" />
        <rect
          x="3"
          y="3"
          width="42"
          height="42"
          rx="12"
          stroke="#FFFFFF"
          strokeOpacity="0.24"
          strokeWidth="1.2"
        />
        {/* Crisp MF Monogram + Code Accent */}
        <path
          d="M11 33V15H15.2L19.5 22.8L23.8 15H28V33H24.2V21.5L19.5 29.5L14.8 21.5V33H11Z"
          fill="#FFFFFF"
        />
        <path
          d="M31 15H39V18.6H34.6V22.2H38.4V25.6H34.6V33H31V15Z"
          fill="#7CC4FF"
        />
      </svg>

      <span className="brand-logo__text">
        <span className="brand-logo__name">
          Muhammad <span className="brand-logo__accent">Farhan</span>
        </span>
        {showTagline && (
          <span className="brand-logo__tag">Full Stack Developer</span>
        )}
      </span>
    </span>
  );
}
