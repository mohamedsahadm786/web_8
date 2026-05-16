import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { NAV } from '@/lib/constants';
import { useScrolled } from '@/hooks/useScrolled';
import { useCart } from '@/context/CartContext';
import Logo from './Logo';
import Magnetic from './Magnetic';
import SearchOverlay from './SearchOverlay';
import { IconCart, IconSearch, IconMenu, IconClose } from './icons';

export default function Header() {
  const scrolled = useScrolled(30);
  const { count, setOpen } = useCart();
  const [search, setSearch] = useState(false);
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();

  return (
    <>
      {/* announcement promo */}
      <div className="relative overflow-hidden border-b border-line bg-bg-soft">
        <div className="marquee-mask flex">
          <div className="flex shrink-0 animate-marquee whitespace-nowrap py-1.5">
            {Array.from({ length: 2 }).map((_, k) => (
              <span key={k} className="flex">
                {[
                  '⬡ Same-day dispatch across the UAE',
                  '⬡ ≥99% HPLC + Mass-Spec verified',
                  '⬡ Batch-specific certificate of analysis',
                  '⬡ For laboratory research use only',
                ].map((t) => (
                  <span
                    key={t}
                    className="px-6 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted"
                  >
                    {t}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-[100] transition-all duration-500 ${
          scrolled
            ? 'border-b border-line bg-bg/80 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <div className="shell flex items-center justify-between py-3.5">
          <Link to="/" aria-label="ALLUVI home">
            <Logo />
          </Link>

          {/* desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => {
              const active =
                n.to === pathname || (n.to === '/shop' && pathname.startsWith('/shop'));
              return (
                <Link
                  key={n.label}
                  to={n.to}
                  className={`relative rounded-full px-4 py-2 text-[0.85rem] transition-colors duration-300 ${
                    active ? 'text-lume' : 'text-muted hover:text-ink'
                  }`}
                >
                  {n.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full border border-lume/30 bg-lume/5"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* actions */}
          <div className="flex items-center gap-2">
            <Magnetic strength={0.3}>
              <button
                onClick={() => setSearch(true)}
                aria-label="Search"
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-lume hover:text-lume"
              >
                <IconSearch className="h-5 w-5" />
              </button>
            </Magnetic>
            <Magnetic strength={0.3}>
              <button
                onClick={() => setOpen(true)}
                aria-label="Open cart"
                className="relative grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-lume hover:text-lume"
              >
                <IconCart className="h-5 w-5" />
                {count > 0 && (
                  <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-lume font-mono text-[0.6rem] font-bold text-bg">
                    {count}
                  </span>
                )}
              </button>
            </Magnetic>
            <Link to="/shop" className="btn btn-primary hidden !py-2.5 !px-5 text-xs md:inline-flex">
              Shop Now
            </Link>
            <button
              onClick={() => setMenu(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink lg:hidden"
            >
              <IconMenu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <SearchOverlay open={search} onClose={() => setSearch(false)} />

      {/* mobile menu */}
      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[140] flex flex-col bg-bg/97 backdrop-blur-xl lg:hidden"
          >
            <div className="shell flex items-center justify-between py-4">
              <Logo />
              <button
                onClick={() => setMenu(false)}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink"
              >
                <IconClose className="h-5 w-5" />
              </button>
            </div>
            <nav className="shell mt-6 flex flex-col gap-2">
              {NAV.map((n, i) => (
                <motion.div
                  key={n.label}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i }}
                >
                  <Link
                    to={n.to}
                    onClick={() => setMenu(false)}
                    className="flex items-baseline gap-3 border-b border-line py-4 font-display text-2xl"
                  >
                    <span className="font-mono text-xs text-lume">
                      0{i + 1}
                    </span>
                    {n.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                to="/shop"
                onClick={() => setMenu(false)}
                className="btn btn-primary mt-6"
              >
                Shop Now
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
