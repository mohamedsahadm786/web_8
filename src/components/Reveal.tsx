import { motion } from 'motion/react';
import type { ReactNode } from 'react';

type Dir = 'up' | 'down' | 'left' | 'right' | 'none';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  dir?: Dir;
  /** blur-in amount */
  blur?: boolean;
  className?: string;
  as?: 'div' | 'span' | 'li';
}

const offset: Record<Dir, { x?: number; y?: number }> = {
  up: { y: 34 },
  down: { y: -34 },
  left: { x: 40 },
  right: { x: -40 },
  none: {},
};

/** Scroll-reveal wrapper: fade + slide (+ optional blur), plays once. */
export default function Reveal({
  children,
  delay = 0,
  dir = 'up',
  blur = true,
  className,
  as = 'div',
}: RevealProps) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      initial={{
        opacity: 0,
        ...offset[dir],
        filter: blur ? 'blur(10px)' : 'blur(0px)',
      }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{
        duration: 0.78,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </MotionTag>
  );
}
