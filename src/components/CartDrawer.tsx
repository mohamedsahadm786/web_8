import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { price, cartCheckoutLink } from '@/lib/format';
import { productImg } from '@/lib/images';
import { IconClose, IconMinus, IconPlus, IconWhatsapp, IconCart } from './icons';

export default function CartDrawer() {
  const { lines, open, setOpen, total, setQty, remove, count } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[120] bg-black/70 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 z-[121] flex h-full w-full max-w-md flex-col border-l border-line bg-bg-soft"
          >
            {/* header */}
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <div className="flex items-center gap-3">
                <IconCart className="h-5 w-5 text-lume" />
                <h2 className="font-display text-lg">
                  Research Cart
                  <span className="ml-2 font-mono text-xs text-muted">
                    [{count}]
                  </span>
                </h2>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close cart"
                className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted hover:border-lume hover:text-lume"
              >
                <IconClose className="h-4 w-4" />
              </button>
            </div>

            {/* lines */}
            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <div className="grid h-20 w-20 place-items-center rounded-full border border-line text-muted">
                  <IconCart className="h-8 w-8" />
                </div>
                <p className="text-muted">Your research cart is empty.</p>
                <Link
                  to="/shop"
                  onClick={() => setOpen(false)}
                  className="btn btn-ghost"
                >
                  Browse catalogue
                </Link>
              </div>
            ) : (
              <div className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
                {lines.map((l) => {
                  const url = productImg(l.slug);
                  return (
                    <div
                      key={l.slug}
                      className="card-surface flex gap-3 p-3"
                    >
                      <Link
                        to={`/product/${l.slug}`}
                        onClick={() => setOpen(false)}
                        className="grid h-20 w-20 shrink-0 place-items-center rounded-xl bg-bg"
                      >
                        {url && (
                          <img
                            src={url}
                            alt={l.name}
                            className="h-full w-full object-contain p-2"
                          />
                        )}
                      </Link>
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-display text-sm leading-tight">
                              {l.name}
                            </h3>
                            <span className="font-mono text-[0.6rem] uppercase tracking-wider text-muted">
                              {l.badge}
                            </span>
                          </div>
                          <button
                            onClick={() => remove(l.slug)}
                            aria-label={`Remove ${l.name}`}
                            className="text-muted hover:text-lume"
                          >
                            <IconClose className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setQty(l.slug, l.qty - 1)}
                              aria-label="Decrease quantity"
                              className="grid h-7 w-7 place-items-center rounded-full border border-line hover:border-lume"
                            >
                              <IconMinus className="h-3 w-3" />
                            </button>
                            <span className="w-6 text-center font-mono text-sm">
                              {l.qty}
                            </span>
                            <button
                              onClick={() => setQty(l.slug, l.qty + 1)}
                              aria-label="Increase quantity"
                              className="grid h-7 w-7 place-items-center rounded-full border border-line hover:border-lume"
                            >
                              <IconPlus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="font-display text-sm text-lume">
                            {price(l.price == null ? null : l.price * l.qty)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* footer */}
            {lines.length > 0 && (
              <div className="border-t border-line px-6 py-5">
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-muted">Estimated total</span>
                  <span className="font-display text-xl text-lume">
                    {price(total)}
                  </span>
                </div>
                <p className="mb-4 font-mono text-[0.6rem] uppercase tracking-wide text-muted">
                  Final pricing confirmed on WhatsApp
                </p>
                <a
                  href={cartCheckoutLink(lines)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary w-full"
                >
                  <IconWhatsapp className="h-5 w-5" />
                  Checkout via WhatsApp
                </a>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
