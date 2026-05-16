import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { getProduct, relatedProducts } from '@/data/products';
import { productFaqs } from '@/data/faqs';
import { reviews } from '@/data/reviews';
import { price, productEnquiryLink } from '@/lib/format';
import { useCart } from '@/context/CartContext';
import { useScrolled } from '@/hooks/useScrolled';
import ProductGallery from '@/components/ProductGallery';
import ProductCard from '@/components/ProductCard';
import Accordion from '@/components/Accordion';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import Stars from '@/components/Stars';
import Img from '@/components/Img';
import {
  IconPlus,
  IconMinus,
  IconCheck,
  IconWhatsapp,
  IconArrow,
  IconShield,
} from '@/components/icons';

function NotFound() {
  return (
    <div className="shell flex min-h-[60vh] flex-col items-center justify-center text-center">
      <span className="eyebrow">Error 404</span>
      <h1 className="display mt-5 text-[clamp(2rem,5vw,3.5rem)]">
        Compound <span className="text-lume">not found</span>.
      </h1>
      <p className="mt-4 max-w-sm text-muted">
        This research compound isn’t in the ALLUVI catalogue — it may have been
        renamed or retired.
      </p>
      <Link to="/shop" className="btn btn-primary mt-7">
        Back to catalogue <IconArrow className="h-4 w-4" />
      </Link>
    </div>
  );
}

export default function ProductPage() {
  const { slug = '' } = useParams();
  const product = getProduct(slug);
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const showBar = useScrolled(620);

  if (!product) return <NotFound />;

  const related = relatedProducts(slug);

  function handleAdd() {
    if (!product) return;
    add(product, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className="relative">
      {/* breadcrumb */}
      <div className="shell pt-6">
        <div className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-wider text-muted">
          <Link to="/" className="hover:text-lume">
            Home
          </Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-lume">
            Catalogue
          </Link>
          <span>/</span>
          <span className="text-lume">{product.name}</span>
        </div>
      </div>

      {/* main */}
      <section className="section-pad !pt-8">
        <div className="shell grid gap-10 lg:grid-cols-2">
          <Reveal dir="right">
            <ProductGallery product={product} />
          </Reveal>

          <Reveal dir="left">
            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip">{product.category}</span>
                <span className="chip !text-lume">{product.badge}</span>
                {product.hot && (
                  <span className="rounded-full bg-lume px-2.5 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-wider text-bg">
                    Hot
                  </span>
                )}
              </div>

              <h1 className="display mt-4 text-[clamp(2rem,4.5vw,3.2rem)]">
                {product.name}
              </h1>
              <div className="mt-3 flex items-center gap-3">
                <Stars rating={5} />
                <span className="font-mono text-[0.66rem] uppercase tracking-wider text-muted">
                  Trusted across UAE labs
                </span>
              </div>

              <p className="mt-5 text-[0.96rem] leading-relaxed text-muted">
                {product.blurb}
              </p>

              {/* price + qty */}
              <div className="mt-6 flex flex-wrap items-end gap-5 rounded-2xl border border-line bg-surface p-5">
                <div>
                  <span className="font-mono text-[0.58rem] uppercase tracking-widest text-muted">
                    Research price
                  </span>
                  <div className="font-display text-3xl text-lume">
                    {price(product.price)}
                  </div>
                </div>
                <div className="flex items-center gap-1 rounded-full border border-line p-1">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="grid h-9 w-9 place-items-center rounded-full hover:bg-lume hover:text-bg"
                  >
                    <IconMinus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center font-mono">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="grid h-9 w-9 place-items-center rounded-full hover:bg-lume hover:text-bg"
                  >
                    <IconPlus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* actions */}
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  onClick={handleAdd}
                  className="btn btn-primary flex-1 min-w-[180px]"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {added ? (
                      <motion.span
                        key="ok"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="flex items-center gap-2"
                      >
                        <IconCheck className="h-4 w-4" /> Added to cart
                      </motion.span>
                    ) : (
                      <motion.span
                        key="add"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="flex items-center gap-2"
                      >
                        Add to cart — {price(
                          product.price == null
                            ? null
                            : product.price * qty,
                        )}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
                <a
                  href={productEnquiryLink(`${product.name} ${product.badge}`)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  <IconWhatsapp className="h-5 w-5" /> Enquire
                </a>
              </div>

              {/* specs */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                {product.specs.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl border border-line bg-bg-soft p-3.5"
                  >
                    <span className="font-mono text-[0.56rem] uppercase tracking-widest text-muted">
                      {s.label}
                    </span>
                    <p className="mt-1 text-[0.84rem]">{s.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-line bg-surface/50 p-4">
                <IconShield className="mt-0.5 h-4 w-4 shrink-0 text-lume" />
                <p className="text-[0.76rem] leading-relaxed text-muted">
                  Reference material for in-vitro laboratory research only.
                  Not for human or veterinary use.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* description + benefits */}
      <section className="relative border-t border-line py-16 md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_0.85fr]">
          <Reveal>
            <div>
              <span className="eyebrow">Compound profile</span>
              <h2 className="display mt-4 text-2xl md:text-3xl">
                About {product.name}
              </h2>
              <div className="mt-5 space-y-4 text-[0.92rem] leading-relaxed text-muted">
                <p>{product.description[0]}</p>
                <p>{product.description[1]}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-3">
              {product.benefits.map((b, i) => (
                <div
                  key={b.title}
                  className="group flex gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-lume/40"
                >
                  <span className="font-display text-lg text-lume">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-[0.98rem]">{b.title}</h3>
                    <p className="mt-1.5 text-[0.84rem] leading-relaxed text-muted">
                      {b.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* reviews */}
      <section className="section-pad border-t border-line">
        <div className="shell">
          <SectionHeading
            eyebrow="Field notes"
            title={
              <>
                What <span className="text-lume">researchers</span> say.
              </>
            }
            align="center"
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {reviews.slice(0, 3).map((r, i) => (
              <Reveal key={r.name} delay={i * 0.1}>
                <div className="card-surface flex h-full flex-col p-6">
                  <Stars rating={r.rating} />
                  <p className="mt-4 flex-1 text-[0.88rem] leading-relaxed text-ink/90">
                    “{r.quote}”
                  </p>
                  <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                    <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-line">
                      <Img
                        slot={r.avatar}
                        alt={r.name}
                        wrapClassName="h-full w-full"
                        className="h-full w-full object-cover"
                        label={r.name.slice(0, 2)}
                      />
                    </div>
                    <div>
                      <p className="font-display text-sm">{r.name}</p>
                      <p className="font-mono text-[0.58rem] uppercase tracking-wider text-muted">
                        {r.role}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* product faq */}
      <section className="section-pad !pt-0">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Product FAQ"
            title={
              <>
                {product.name} — <span className="text-lume">explained</span>.
              </>
            }
          />
          <Reveal delay={0.1}>
            <Accordion items={productFaqs(`${product.name} ${product.badge}`)} />
          </Reveal>
        </div>
      </section>

      {/* related */}
      <section className="section-pad border-t border-line !pt-16">
        <div className="shell">
          <SectionHeading
            eyebrow="Continue exploring"
            title={
              <>
                Related <span className="text-lume">compounds</span>.
              </>
            }
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* sticky add-to-cart bar */}
      <AnimatePresence>
        {showBar && (
          <motion.div
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-[85] border-t border-line bg-bg/95 backdrop-blur-xl"
          >
            <div className="shell flex items-center justify-between gap-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="hidden font-display text-sm sm:block">
                  {product.name} {product.badge}
                </span>
                <span className="font-display text-base text-lume">
                  {price(product.price)}
                </span>
              </div>
              <button
                onClick={handleAdd}
                className="btn btn-primary !py-2.5"
              >
                {added ? (
                  <>
                    <IconCheck className="h-4 w-4" /> Added
                  </>
                ) : (
                  'Add to cart'
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
