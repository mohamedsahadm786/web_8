import { type ReactNode } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useLenis } from '@/hooks/useLenis';
import Header from './Header';
import Footer from './Footer';
import BottomNav from './BottomNav';
import CartDrawer from './CartDrawer';
import WhatsappButton from './WhatsappButton';
import CookieBanner from './CookieBanner';
import Cursor from './Cursor';
import ScrollManager from './ScrollManager';

function PageFade({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return (
    <motion.main
      key={pathname}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  );
}

/** Global shell wrapping every route. */
export default function Layout() {
  useLenis();
  const outlet = useOutlet();
  const { pathname } = useLocation();

  return (
    <>
      <div className="field-bg" />
      <Cursor />
      <ScrollManager />
      <Header />
      <AnimatePresence mode="wait">
        <PageFade key={pathname}>{outlet}</PageFade>
      </AnimatePresence>
      <Footer />
      <BottomNav />
      <WhatsappButton />
      <CartDrawer />
      <CookieBanner />
    </>
  );
}
