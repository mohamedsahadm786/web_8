import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { img } from '@/lib/images';
import { products } from '@/data/products';
import { productImg } from '@/lib/images';
import { BRAND } from '@/lib/constants';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import Magnetic from '@/components/Magnetic';
import Placeholder from '@/components/Placeholder';
import { IconArrow, IconShield, IconBolt, IconAtom } from '@/components/icons';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const bg = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const heroProduct = img('hero/home-hero-product-image');
  const heroBg = img('hero/home-hero-background-image');

  useEffect(() => {
    if (reduce || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.to(bg.current, {
        yPercent: 22,
        scale: 1.12,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, root);
    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [reduce]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.85, ease },
    },
  };

  return (
    <section
      ref={root}
      id="top"
      className="relative overflow-hidden"
    >
      {/* parallax background image */}
      <div ref={bg} className="absolute inset-0 -z-10">
        {heroBg && (
          <img
            src={heroBg}
            alt=""
            className="h-full w-full object-cover opacity-[0.18]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-bg/80 to-bg" />
      </div>

      {/* aurora field */}
      <div className="aurora left-[-6%] top-10 h-[28rem] w-[28rem] animate-aurora bg-lume/20" />
      <div className="aurora right-[-4%] top-40 h-[26rem] w-[26rem] animate-aurora bg-cryo/20 [animation-delay:-6s]" />
      <div className="absolute inset-0 -z-10 grid-bg opacity-[0.4]" />

      <div className="shell relative grid items-center gap-12 pb-16 pt-14 md:pb-24 md:pt-20 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={fadeUp}>
            <span className="eyebrow">
              <IconAtom className="h-3.5 w-3.5" />
              {BRAND.tagline} · UAE
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="display mt-6 text-[clamp(2.6rem,7vw,5.2rem)]"
          >
            Precision
            <br />
            Peptides for{' '}
            <span className="text-grad">Advanced</span>
            <br />
            <span className="text-stroke">Research.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-md text-[1rem] leading-relaxed text-muted"
          >
            ALLUVI engineers high-purity research compounds — verified by HPLC
            and mass spectrometry, documented per batch, and dispatched the
            same day across all seven emirates.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <Link to="/shop" className="btn btn-primary">
                Explore Catalogue
                <IconArrow className="h-4 w-4" />
              </Link>
            </Magnetic>
            <Magnetic>
              <a href="#why" className="btn btn-ghost">
                Why ALLUVI
              </a>
            </Magnetic>
          </motion.div>

          {/* stat row */}
          <motion.div
            variants={fadeUp}
            className="mt-10 grid max-w-md grid-cols-3 gap-3"
          >
            {[
              { v: '≥99%', l: 'HPLC purity' },
              { v: '24h', l: 'UAE dispatch' },
              { v: '40+', l: 'Research labs' },
            ].map((s) => (
              <div
                key={s.l}
                className="glass rounded-xl px-3 py-3 text-center"
              >
                <div className="font-display text-xl text-lume">{s.v}</div>
                <div className="mt-1 font-mono text-[0.56rem] uppercase tracking-wider text-muted">
                  {s.l}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* product visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(16px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease, delay: 0.3 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="edge-glow group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-surface/80 backdrop-blur">
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="aurora left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 animate-aurora bg-lume/25" />
            {heroProduct ? (
              <img
                src={heroProduct}
                alt="ALLUVI research peptide"
                className="absolute inset-0 h-full w-full animate-float object-contain p-10"
              />
            ) : (
              <Placeholder label="ALLUVI" />
            )}

            {/* corner readouts */}
            <div className="absolute left-4 top-4 glass flex items-center gap-2 rounded-lg px-3 py-2">
              <IconShield className="h-4 w-4 text-lume" />
              <span className="font-mono text-[0.6rem] uppercase tracking-wide">
                Verified Lot
              </span>
            </div>
            <div className="absolute bottom-4 right-4 glass flex items-center gap-2 rounded-lg px-3 py-2">
              <IconBolt className="h-4 w-4 text-cryo" />
              <span className="font-mono text-[0.6rem] uppercase tracking-wide">
                Same-day UAE
              </span>
            </div>
            <div className="scanlines absolute inset-0" />
          </div>

          {/* floating spec chip */}
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-5 -left-5 glass hidden rounded-2xl p-4 sm:block"
          >
            <div className="font-mono text-[0.55rem] uppercase tracking-widest text-muted">
              Batch COA
            </div>
            <div className="mt-1 font-display text-sm text-lume">
              Mass-spec confirmed
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* product strip */}
      <div className="relative border-y border-line bg-bg-soft/70">
        <div className="marquee-mask flex">
          <div className="flex shrink-0 animate-marquee items-center py-4">
            {[...products, ...products].map((p, i) => {
              const url = productImg(p.slug);
              return (
                <Link
                  key={i}
                  to={`/product/${p.slug}`}
                  className="group flex items-center gap-3 px-6"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-lg bg-bg">
                    {url && (
                      <img
                        src={url}
                        alt=""
                        className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-110"
                      />
                    )}
                  </span>
                  <span className="font-mono text-[0.68rem] uppercase tracking-wider text-muted transition-colors group-hover:text-lume">
                    {p.name} {p.badge}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
