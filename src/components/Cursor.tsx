import { useEffect, useRef, useState } from 'react';
import { useFinePointer, useReducedMotion } from '@/hooks/useMediaQuery';

/** Custom glow cursor — desktop / fine-pointer only. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const [hot, setHot] = useState(false);
  const active = fine && !reduce;

  useEffect(() => {
    if (!active) return;
    document.documentElement.classList.add('custom-cursor-active');

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...target };
    let raf = 0;

    const move = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
      }
      const el = e.target as HTMLElement;
      setHot(!!el.closest('a, button, [data-cursor="hot"]'));
    };

    const loop = () => {
      ringPos.x += (target.x - ringPos.x) * 0.18;
      ringPos.y += (target.y - ringPos.y) * 0.18;
      if (ring.current) {
        ring.current.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px) translate(-50%,-50%)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', move);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, [active]);

  if (!active) return null;

  return (
    <>
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[200] h-1.5 w-1.5 rounded-full bg-lume"
      />
      <div
        ref={ring}
        className={`pointer-events-none fixed left-0 top-0 z-[200] rounded-full border transition-[width,height,border-color,background-color] duration-300 ${
          hot
            ? 'h-12 w-12 border-lume bg-lume/10'
            : 'h-8 w-8 border-ink/40'
        }`}
      />
    </>
  );
}
