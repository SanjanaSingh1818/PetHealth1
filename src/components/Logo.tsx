import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  className?: string;
}

// Brand crimson matched from the Husdjurshälsan logo heart
export const BRAND_COLOR = '#D6134F';
export const BRAND_COLOR_DARK = '#A80D3E';

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  showTagline = true,
  className = ''
}) => {
  const textColor = variant === 'dark' ? '#111827' : '#ffffff';
  const taglineColor = variant === 'dark' ? BRAND_COLOR : '#F9A8B8';

  return (
    <div
      className={`notranslate flex items-center gap-2.5 ${className}`}
      translate="no"
      lang="sv"
    >
      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className="font-black tracking-tight text-lg sm:text-xl md:text-2xl"
          style={{ color: textColor, fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em' }}
          translate="no"
        >
          HUSDJURSHÄLSAN
        </span>
        {showTagline && (
          <span
            className="text-[10px] sm:text-xs font-semibold tracking-wide mt-0.5 self-end"
            style={{ color: taglineColor, fontFamily: 'Inter, sans-serif' }}
            translate="no"
          >
            Veterinärklinik
          </span>
        )}
      </div>

      {/* Heart symbol from logo — pink/crimson filled with tail curl */}
      <svg
        viewBox="0 0 60 60"
        className="w-9 h-9 sm:w-10 sm:h-10 flex-shrink-0"
        aria-label="Husdjurshälsan heart logo"
        role="img"
      >
        <circle cx="30" cy="30" r="30" fill={BRAND_COLOR} />
        <path
          d="M30 45 C 20 38, 15 30, 18 24 C 20 20, 25 19, 28 22 L 30 24 L 32 22 C 35 19, 40 20, 42 24 C 45 30, 40 38, 30 45 Z M 30 45 C 32 47, 33 49, 34 51 L 30 50 Z"
          fill="#ffffff"
        />
      </svg>
    </div>
  );
};
