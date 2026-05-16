import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useFinePointer, useReducedMotion } from '@/hooks/useMediaQuery';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** max tilt in degrees */
  max?: number;
  /** show a moving sheen highlight */
  sheen?: boolean;
}

/** 3D pointer-tilt wrapper with optional sheen. Disabled on touch / reduced motion. */
export default function TiltCard({
  children,
  className = '',
  max = 11,
  sheen = true,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const active = fine && !reduce;

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), {
    stiffness: 180,
    damping: 18,
  });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), {
    stiffness: 180,
    damping: 18,
  });
  const sheenBg = useTransform(
    [px, py],
    ([x, y]) =>
      `radial-gradient(300px circle at ${(x as number) * 100}% ${
        (y as number) * 100
      }%, rgba(155,255,91,0.18), transparent 62%)`,
  );

  function onMove(e: React.PointerEvent) {
    if (!active || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }
  function reset() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={
        active
          ? { rotateX: rx, rotateY: ry, transformPerspective: 900 }
          : undefined
      }
      className={`relative [transform-style:preserve-3d] ${className}`}
    >
      {children}
      {sheen && active && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: sheenBg, transform: 'translateZ(1px)' }}
        />
      )}
    </motion.div>
  );
}
