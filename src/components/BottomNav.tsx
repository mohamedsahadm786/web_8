import { Link, useLocation } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { IconHome, IconGrid, IconCart, IconWhatsapp } from './icons';
import { whatsappLink } from '@/lib/format';

/** Floating bottom navigation — mobile only. */
export default function BottomNav() {
  const { pathname } = useLocation();
  const { count, setOpen } = useCart();

  const item = (active: boolean) =>
    `flex flex-col items-center gap-1 px-3 py-1 font-mono text-[0.55rem] uppercase tracking-wider transition-colors ${
      active ? 'text-lume' : 'text-muted'
    }`;

  return (
    <nav className="fixed bottom-3 left-1/2 z-[90] -translate-x-1/2 md:hidden">
      <div className="glass flex items-center gap-1 rounded-full px-2 py-2">
        <Link to="/" className={item(pathname === '/')}>
          <IconHome className="h-5 w-5" />
          Home
        </Link>
        <Link to="/shop" className={item(pathname.startsWith('/shop'))}>
          <IconGrid className="h-5 w-5" />
          Shop
        </Link>
        <button onClick={() => setOpen(true)} className={item(false)}>
          <span className="relative">
            <IconCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-2 -top-1.5 grid h-4 w-4 place-items-center rounded-full bg-lume font-mono text-[0.5rem] font-bold text-bg">
                {count}
              </span>
            )}
          </span>
          Cart
        </button>
        <a
          href={whatsappLink("Hello ALLUVI, I'd like to ask about a peptide.")}
          target="_blank"
          rel="noreferrer"
          className={item(false)}
        >
          <IconWhatsapp className="h-5 w-5" />
          Chat
        </a>
      </div>
    </nav>
  );
}
