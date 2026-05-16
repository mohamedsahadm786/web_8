/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        'bg-soft': 'var(--bg-soft)',
        surface: 'var(--surface)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        line: 'var(--border)',
        lume: 'var(--lume)',
        'lume-deep': 'var(--lume-deep)',
        cryo: 'var(--cryo)',
        plasma: 'var(--plasma)',
      },
      fontFamily: {
        display: ['Unbounded', 'sans-serif'],
        sans: ['"Hanken Grotesk"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      maxWidth: {
        shell: '1280px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'float-slow': {
          '0%,100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-26px) translateX(12px)' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        pulseglow: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(155,255,91,0.45)' },
          '50%': { boxShadow: '0 0 0 16px rgba(155,255,91,0)' },
        },
        shine: {
          '0%': { transform: 'translateX(-120%) skewX(-20deg)' },
          '100%': { transform: 'translateX(220%) skewX(-20deg)' },
        },
        aurora: {
          '0%,100%': { transform: 'translate(0,0) scale(1)', opacity: '0.55' },
          '33%': { transform: 'translate(8%,-6%) scale(1.18)', opacity: '0.8' },
          '66%': { transform: 'translate(-6%,8%) scale(0.92)', opacity: '0.4' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(2000%)', opacity: '0' },
        },
        flicker: {
          '0%,100%': { opacity: '1' },
          '45%': { opacity: '1' },
          '50%': { opacity: '0.35' },
          '55%': { opacity: '1' },
        },
        'ticker-dot': {
          '0%,100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        'marquee-fast': 'marquee 22s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 13s ease-in-out infinite',
        'spin-slow': 'spin-slow 24s linear infinite',
        pulseglow: 'pulseglow 2.6s ease-out infinite',
        shine: 'shine 1.1s ease-out',
        aurora: 'aurora 18s ease-in-out infinite',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both',
        scan: 'scan 7s linear infinite',
        flicker: 'flicker 4s steps(1) infinite',
        'ticker-dot': 'ticker-dot 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
