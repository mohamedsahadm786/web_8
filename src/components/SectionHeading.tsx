import type { ReactNode } from 'react';
import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

/** Eyebrow + large display heading + optional intro. */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const center = align === 'center';
  return (
    <div
      className={`${center ? 'mx-auto text-center' : ''} ${
        center ? 'max-w-2xl' : 'max-w-3xl'
      } ${className}`}
    >
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="display mt-5 text-[clamp(1.9rem,4.6vw,3.4rem)]">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.16}>
          <p
            className={`mt-5 text-[0.98rem] leading-relaxed text-muted ${
              center ? 'mx-auto' : ''
            } max-w-xl`}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
