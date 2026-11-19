'use client';

import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMotionPreference } from '@/components/common/ReducedMotionContext';

const COUNT_KEY = 'resume-downloads';

function randomHash() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return '0x' + Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function readCount(): number {
  try {
    return Number(localStorage.getItem(COUNT_KEY)) || 0;
  } catch {
    return 0;
  }
}

interface Receipt {
  hash: string;
  count: number;
}

export function ResumeModal({ variant = 'nav' }: { variant?: 'nav' | 'hero' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduced = useMotionPreference();

  useEffect(() => {
    if (isOpen) closeButtonRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') setIsOpen(false);
    }
    if (isOpen) document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  function handleDownload() {
    // The anchor's own click performs the download; this just records it and prints the receipt.
    const count = readCount() + 1;
    try {
      localStorage.setItem(COUNT_KEY, String(count));
    } catch {
      /* storage blocked: the receipt still shows */
    }
    setReceipt({ hash: randomHash(), count });
  }

  const triggerStyle =
    variant === 'hero'
      ? {
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.75rem 1.5rem',
          border: '1px solid var(--line)',
          color: 'var(--text-primary)',
          borderRadius: 'var(--radius)',
          fontWeight: 500,
          fontSize: '0.875rem',
          background: 'none',
          cursor: 'pointer',
        }
      : {
          fontFamily: 'var(--font-mono)',
          fontSize: '0.8rem',
          color: 'var(--text-secondary)',
          border: '1px solid var(--line)',
          padding: '0.4rem 0.9rem',
          borderRadius: 'var(--radius)',
          background: 'none',
          cursor: 'pointer',
        };

  return (
    <>
      <button
        onClick={() => {
          setReceipt(null);
          setIsOpen(true);
        }}
        /* Browser extensions (password managers, etc.) inject attributes into
           buttons after hydration, causing false-positive mismatch warnings.
           suppressHydrationWarning is the standard fix for this pattern. */
        suppressHydrationWarning
        style={triggerStyle}
      >
        Resume
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
          }}
          onClick={() => setIsOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '90vw',
              maxWidth: '800px',
              height: '85vh',
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: 'var(--radius)',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <button
              ref={closeButtonRef}
              onClick={() => setIsOpen(false)}
              aria-label="Close resume viewer"
              style={{
                position: 'absolute',
                top: '0.75rem',
                right: '0.75rem',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--line)',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                cursor: 'pointer',
                zIndex: 1,
              }}
            >
              ✕
            </button>
            <iframe
              src="/resume.pdf"
              title="Resume"
              style={{ width: '100%', height: '100%', border: 'none' }}
            />

            {/* Verified stamp: thumps onto the document when the viewer opens */}
            <motion.div
              aria-hidden="true"
              initial={reduced ? false : { opacity: 0, scale: 2.4, rotate: -18 }}
              animate={{ opacity: 0.92, scale: 1, rotate: -8 }}
              transition={{ type: 'spring', stiffness: 380, damping: 22, delay: 0.7 }}
              style={{
                position: 'absolute',
                left: '1.25rem',
                bottom: '4.25rem',
                pointerEvents: 'none',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: 'var(--node-live)',
                border: '2px solid var(--node-live)',
                borderRadius: '4px',
                padding: '0.35rem 0.7rem',
                backgroundColor: 'rgba(10,14,12,0.7)',
              }}
            >
              LOCKED_AND_VERIFIED
            </motion.div>

            <AnimatePresence>
              {receipt && (
                <motion.div
                  role="status"
                  initial={reduced ? false : { y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    position: 'absolute',
                    left: '50%',
                    marginLeft: '-150px',
                    bottom: '3.5rem',
                    width: '300px',
                    maxWidth: 'calc(100% - 2rem)',
                    backgroundColor: 'var(--bg-primary)',
                    border: '1px dashed var(--accent)',
                    borderRadius: '4px',
                    padding: '0.9rem 1rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    lineHeight: 1.7,
                    color: 'var(--text-secondary)',
                    zIndex: 2,
                  }}
                >
                  <div style={{ color: 'var(--accent)', letterSpacing: '0.12em' }}>RESUME TRANSFER RECEIPT</div>
                  <div style={{ wordBreak: 'break-all' }}>tx: {receipt.hash.slice(0, 18)}…{receipt.hash.slice(-6)}</div>
                  <div>value: 1 resume.pdf</div>
                  <div>gas paid: 0 ETH. Hire me instead.</div>
                  <div style={{ color: 'var(--node-live)' }}>
                    status: CONFIRMED · block #{receipt.count}
                  </div>
                  <div style={{ opacity: 0.7 }}>Resume downloaded {receipt.count === 1 ? 'once' : `${receipt.count} times`} on this device.</div>
                </motion.div>
              )}
            </AnimatePresence>

            <a
              href="/resume.pdf"
              download="Raj_Lathigra_Resume.pdf"
              onClick={handleDownload}
              style={{
                position: 'absolute',
                bottom: '0.75rem',
                right: '0.75rem',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--bg-primary)',
                backgroundColor: 'var(--accent)',
                padding: '0.4rem 0.9rem',
                borderRadius: 'var(--radius)',
                fontWeight: 600,
              }}
            >
              Download PDF
            </a>
          </div>
        </div>
      )}
    </>
  );
}
