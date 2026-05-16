import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { products } from '@/data/products';
import { CATEGORIES, DISCLAIMER } from '@/lib/constants';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import { IconShield } from '@/components/icons';

type Sort = 'featured' | 'price-asc' | 'price-desc';

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const catParam = params.get('cat');
  const [cat, setCat] = useState<string>(catParam ?? 'All');
  const [sort, setSort] = useState<Sort>('featured');

  useEffect(() => {
    setCat(catParam ?? 'All');
  }, [catParam]);

  function pick(c: string) {
    setCat(c);
    if (c === 'All') setParams({}, { replace: true });
    else setParams({ cat: c }, { replace: true });
  }

  const list = useMemo(() => {
    let l =
      cat === 'All' ? products : products.filter((p) => p.category === cat);
    if (sort === 'price-asc')
      l = [...l].sort((a, b) => (a.price ?? 1e9) - (b.price ?? 1e9));
    if (sort === 'price-desc')
      l = [...l].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    return l;
  }, [cat, sort]);

  return (
    <div className="relative">
      {/* header */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="aurora left-[-4%] top-0 h-72 w-72 animate-aurora bg-lume/15" />
        <div className="aurora right-0 top-10 h-64 w-64 animate-aurora bg-cryo/15 [animation-delay:-7s]" />
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="shell relative py-16 md:py-24">
          <Reveal>
            <span className="eyebrow">The catalogue</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="display mt-5 text-[clamp(2.4rem,6vw,4.4rem)]">
              All <span className="text-lume">Peptides</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 max-w-xl text-[0.96rem] leading-relaxed text-muted">
              {products.length} reference-grade research compounds — each
              lot-verified, documented and dispatched same-day across the UAE.
            </p>
          </Reveal>
        </div>
      </section>

      {/* controls */}
      <div className="sticky top-[57px] z-[80] border-b border-line bg-bg/85 backdrop-blur-xl">
        <div className="shell flex flex-col gap-3 py-3.5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {['All', ...CATEGORIES].map((c) => (
              <button
                key={c}
                onClick={() => pick(c)}
                className={`relative rounded-full px-3.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-wider transition-colors duration-300 ${
                  cat === c ? 'text-bg' : 'text-muted hover:text-ink'
                }`}
              >
                {cat === c && (
                  <motion.span
                    layoutId="shop-cat"
                    className="absolute inset-0 -z-10 rounded-full bg-lume"
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
                {cat !== c && (
                  <span className="absolute inset-0 -z-10 rounded-full border border-line" />
                )}
                {c}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[0.6rem] uppercase tracking-wider text-muted">
              Sort
            </span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-wider text-ink outline-none focus:border-lume"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price · Low to High</option>
              <option value="price-desc">Price · High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* grid */}
      <section className="section-pad">
        <div className="shell">
          <p className="mb-6 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-muted">
            {list.length} compound{list.length === 1 ? '' : 's'}
            {cat !== 'All' && ` · ${cat}`}
          </p>
          {list.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-12 text-center">
              <p className="font-display text-lg">
                No compounds in this domain yet.
              </p>
              <p className="mt-2 text-sm text-muted">
                New ALLUVI releases are added regularly — check back soon.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {list.map((p, i) => (
                  <motion.div
                    key={p.slug}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(i * 0.05, 0.3),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <ProductCard product={p} index={i} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

          {/* disclaimer strip */}
          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-line bg-surface/60 p-5">
            <IconShield className="mt-0.5 h-5 w-5 shrink-0 text-lume" />
            <p className="text-[0.78rem] leading-relaxed text-muted">
              {DISCLAIMER}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
