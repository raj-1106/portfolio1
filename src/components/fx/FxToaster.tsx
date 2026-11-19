'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMotionPreference } from '@/components/common/ReducedMotionContext';

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

/** Fire a toast from anywhere. Listened to by FxToaster in the root layout. */
export function toast(message: string) {
  window.dispatchEvent(new CustomEvent('fx-toast', { detail: message }));
}

/** Toast host, plus the Konami-code easter egg. */
export function FxToaster() {
  const reduced = useMotionPreference();
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function show(text: string) {
      setMessage(text);
      clearTimeout(timer);
      timer = setTimeout(() => setMessage(null), 3800);
    }
    function onToast(e: Event) {
      show((e as CustomEvent<string>).detail);
    }

    let progress = 0;
    function onKey(e: KeyboardEvent) {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      progress = key === KONAMI[progress] ? progress + 1 : key === KONAMI[0] ? 1 : 0;
      if (progress === KONAMI.length) {
        progress = 0;
        show("You've found the admin key. It's just a keyboard, but nice try.");
      }
    }

    window.addEventListener('fx-toast', onToast);
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('fx-toast', onToast);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div
      aria-live="polite"
      style={{ position: 'fixed', bottom: '1.25rem', left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 200, pointerEvents: 'none', padding: '0 1rem' }}
    >
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              color: 'var(--text-primary)',
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--accent)',
              borderRadius: 'var(--radius)',
              padding: '0.6rem 1rem',
              maxWidth: '520px',
            }}
          >
            <span style={{ color: 'var(--accent)' }}>▸ </span>
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
