import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { img, isVideo } from '@/lib/images';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import Reveal from '@/components/Reveal';
import Placeholder from '@/components/Placeholder';
import { IconArrow } from '@/components/icons';

interface ImageBandProps {
  slot: string;
  eyebrow: string;
  title: React.ReactNode;
  text: string;
  ctaLabel: string;
  ctaTo: string;
  /** small caption tags */
  tags?: string[];
}

/** Full-bleed parallax media band with an overlaid copy panel. */
export default function ImageBand({
  slot,
  eyebrow,
  title,
  text,
  ctaLabel,
  ctaTo,
  tags = [],
}: ImageBandProps) {
  const root = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const url = img(slot);
  const video = isVideo(slot);

  useEffect(() => {
    if (reduce || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        media.current,
        { yPercent: -14 },
        {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    }, root);
    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [reduce]);

  return (
    <section ref={root} className="relative my-4 overflow-hidden md:my-8">
      <div className="relative h-[78vh] min-h-[460px] overflow-hidden">
        {/* parallax media */}
        <div ref={media} className="absolute inset-x-0 -top-[14%] h-[128%]">
          {url ? (
            video ? (
              <video
                src={url}
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={url}
                alt=""
                className="h-full w-full object-cover"
              />
            )
          ) : (
            <Placeholder label={eyebrow} />
          )}
        </div>

        {/* tints */}
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/75 to-bg/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
        <div className="scanlines absolute inset-0" />

        {/* copy */}
        <div className="shell relative flex h-full items-center">
          <div className="max-w-lg">
            <Reveal>
              <span className="eyebrow">{eyebrow}</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display mt-5 text-[clamp(2rem,5vw,3.6rem)]">
                {title}
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 max-w-md text-[0.96rem] leading-relaxed text-muted">
                {text}
              </p>
            </Reveal>
            {tags.length > 0 && (
              <Reveal delay={0.22}>
                <div className="mt-5 flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            )}
            <Reveal delay={0.28}>
              <Link to={ctaTo} className="btn btn-primary mt-7">
                {ctaLabel}
                <IconArrow className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
