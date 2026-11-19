'use client';

import { useEffect } from 'react';
import { useMotionPreference } from '@/components/common/ReducedMotionContext';

const hex = () => '0123456789abcdef'[Math.floor(Math.random() * 16)];
const fragment = () => `0x${hex()}${hex()}${hex()}${hex()}`;

/** Faint amber hash fragments that trail the cursor and fade out. Mouse only, off under reduced motion. */
export function CursorTrail() {
  const reduced = useMotionPreference();

  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return;
    let last = 0;

    function onMove(e: PointerEvent) {
      if (e.pointerType !== 'mouse') return;
      const now = performance.now();
      if (now - last < 70) return;
      last = now;

      const el = document.createElement('span');
      el.textContent = fragment();
      el.setAttribute('aria-hidden', 'true');
      Object.assign(el.style, {
        position: 'fixed',
        left: `${e.clientX + 10}px`,
        top: `${e.clientY + 10}px`,
        pointerEvents: 'none',
        zIndex: '90',
        fontFamily: 'var(--font-mono)',
        fontSize: '10px',
        color: 'var(--accent)',
        opacity: '0.55',
      });
      document.body.appendChild(el);
      const anim = el.animate(
        [
          { opacity: 0.55, transform: 'translateY(0)' },
          { opacity: 0, transform: 'translateY(14px)' },
        ],
        { duration: 900, easing: 'ease-out' },
      );
      anim.onfinish = () => el.remove();
    }

    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduced]);

  return null;
}
