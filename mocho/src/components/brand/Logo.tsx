import './Logo.css';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

/** CSS recreation of the Mocho Bakery sticker wordmark (yellow on maroon, white bubble). */
export function Logo({ size = 'md', showTagline = true, className = '' }: LogoProps) {
  return (
    <span className={`logo logo--${size} ${className}`} role="img" aria-label="Mocho Bakery">
      {showTagline && (
        <span className="logo__tagline" aria-hidden="true">
          Fresh &amp; Tasty
        </span>
      )}
      <span className="logo__word" aria-hidden="true">
        Mocho
      </span>
      <span className="logo__word" aria-hidden="true">
        Bakery
      </span>
    </span>
  );
}
