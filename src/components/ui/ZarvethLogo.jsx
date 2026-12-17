import './ZarvethLogo.css';

/**
 * Custom mechanical-inspired geometric ZARVETH wordmark.
 * Supports variants: 'intro' | 'navbar' | 'footer' | 'mark'
 */
export function ZarvethLogo({ variant = 'navbar', showTag = false, className = '' }) {
  if (variant === 'mark') {
    return (
      <span className={`zarveth-logo zarveth-logo--mark ${className}`}>
        <svg
          className="zarveth-logo__emblem"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 4H34L38 8V34L34 36H6L2 32V8L6 4Z"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
          <path
            d="M10 12H30V16.5L18 23.5H30V28H10V23.5L22 16.5H10V12Z"
            fill="currentColor"
          />
          <rect x="26" y="12" width="4" height="3.5" fill="var(--accent-bright)" />
        </svg>
        <span className="sr-only">ZARVETH</span>
      </span>
    );
  }

  return (
    <span className={`zarveth-logo zarveth-logo--${variant} ${className}`}>
      <svg
        className="zarveth-logo__wordmark"
        viewBox="0 0 284 36"
        fill="none"
        role="img"
        aria-label="ZARVETH"
      >
        {/* Z — mechanical top-right to bottom-left diagonal with violet core notch */}
        <path
          d="M2 5H33V11L13 25H33V31H2V25L22 11H2V5Z"
          fill="currentColor"
        />
        <polygon points="27,5 33,5 33,9.5 29,9.5" fill="var(--accent-bright)" />

        {/* A — chamfered apex with precision crossbar cut */}
        <path
          d="M44 31L54.5 5H63.5L74 31H66.5L64.5 25.5H53.5L51.5 31H44ZM55.5 20H62.5L59 10.8L55.5 20Z"
          fill="currentColor"
        />

        {/* R — architectural vertical spine & chamfered leg */}
        <path
          d="M84 5H106.5L111 9.5V16.5L106.5 20.5H102.5L111.5 31H103.5L95.5 21H91V31H84V5ZM91 10.5V15.8H103.5L104.5 14.8V11.5L103.5 10.5H91Z"
          fill="currentColor"
        />

        {/* V — sharp tactical chevron */}
        <path
          d="M120 5H127.8L135.5 23.8L143.2 5H151L139.2 31H131.8L120 5Z"
          fill="currentColor"
        />

        {/* E — modular horizontal bars with detached tactical middle */}
        <path
          d="M161 5H188V10.8H168V15.3H184V20.7H168V25.2H188V31H161V5Z"
          fill="currentColor"
        />
        <rect x="161" y="15.3" width="4.5" height="5.4" fill="var(--accent-bright)" />

        {/* T — heavy top bar with chamfered shoulders */}
        <path
          d="M197 5H227V11H215.5V31H208.5V11H197V5Z"
          fill="currentColor"
        />

        {/* H — twin pillars with notched bridge */}
        <path
          d="M237 5H244V15H260V5H267V31H260V21H244V31H237V5Z"
          fill="currentColor"
        />
        <rect x="249.5" y="16.2" width="5" height="3.6" fill="var(--accent-bright)" />
      </svg>

      {showTag && (
        <span className="zarveth-logo__tag" aria-hidden="true">
          SYS // DEV
        </span>
      )}
    </span>
  );
}
