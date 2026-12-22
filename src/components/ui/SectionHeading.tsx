interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
  tone = 'light',
  className = '',
}: SectionHeadingProps) {
  const isDark = tone === 'dark';
  const alignClass = align === 'center' ? 'mx-auto text-center max-w-2xl' : 'max-w-2xl';

  return (
    <div className={`${alignClass} ${className}`}>
      {kicker && (
        <p
          className={`mb-2 text-xs font-semibold tracking-wide ${
            isDark ? 'text-[#F4A62A]' : 'text-[#2459A6]'
          }`}
        >
          {kicker}
        </p>
      )}
      <h2
        className={`font-display text-[clamp(1.65rem,2.6vw,2.35rem)] font-bold leading-tight tracking-tight ${
          isDark ? 'text-white' : 'text-[#172033]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 text-base leading-relaxed ${
            isDark ? 'text-white/80' : 'text-[#4C5A72]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
