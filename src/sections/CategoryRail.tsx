import { Link } from 'react-router-dom';
import { CATEGORIES } from '@/lib/constants';
import { products } from '@/data/products';
import Reveal from '@/components/Reveal';
import {
  IconShield,
  IconBolt,
  IconAtom,
  IconFlask,
  IconLab,
  IconArrow,
} from '@/components/icons';

const meta: Record<
  string,
  { icon: typeof IconShield; tint: string }
> = {
  'Healing & Recovery': { icon: IconShield, tint: 'var(--lume)' },
  'Weight Management': { icon: IconFlask, tint: 'var(--cryo)' },
  'Energy & Vitality': { icon: IconBolt, tint: 'var(--lume)' },
  'Mood & Cognitive': { icon: IconAtom, tint: 'var(--plasma)' },
  'Anti-Aging': { icon: IconLab, tint: 'var(--cryo)' },
};

export default function CategoryRail() {
  return (
    <section className="section-pad relative">
      <div className="shell">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Research domains</span>
              <h2 className="display mt-4 text-[clamp(1.7rem,3.6vw,2.6rem)]">
                Five fields of <span className="text-lume">study</span>.
              </h2>
            </div>
            <Link
              to="/shop"
              className="group flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted hover:text-lume"
            >
              All compounds
              <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORIES.map((cat, i) => {
            const m = meta[cat];
            const Icon = m.icon;
            const count = products.filter((p) => p.category === cat).length;
            return (
              <Reveal key={cat} delay={i * 0.07}>
                <Link
                  to={`/shop?cat=${encodeURIComponent(cat)}`}
                  className="edge-glow group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-transparent"
                >
                  <div
                    className="absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-25 blur-2xl transition-opacity duration-500 group-hover:opacity-60"
                    style={{ background: m.tint }}
                  />
                  <div
                    className="grid h-11 w-11 place-items-center rounded-xl border border-line"
                    style={{ color: m.tint }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-[0.98rem] leading-tight">
                    {cat}
                  </h3>
                  <div className="mt-auto flex items-center justify-between pt-5">
                    <span className="font-mono text-[0.6rem] uppercase tracking-wider text-muted">
                      {count > 0 ? `${count} compound${count > 1 ? 's' : ''}` : 'Curated soon'}
                    </span>
                    <IconArrow className="h-4 w-4 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-lume" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
