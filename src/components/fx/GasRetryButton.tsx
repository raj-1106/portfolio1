'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const LINES = [
  'Retrying with 2x gas…',
  'Still reverted. A 404 is not a gas problem.',
  'Fine. Sending you home. No refunds.',
];

/** 404 gag: raise the gas, stay lost, eventually get redirected home. */
export function GasRetryButton() {
  const router = useRouter();
  const [tries, setTries] = useState(0);
  const gas = 21000 * 2 ** tries;

  function retry() {
    const next = tries + 1;
    setTries(next);
    if (next >= LINES.length) setTimeout(() => router.push('/'), 1200);
  }

  return (
    <div style={{ marginTop: '1.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
      <button
        onClick={retry}
        disabled={tries >= LINES.length}
        style={{
          fontFamily: 'inherit',
          fontSize: 'inherit',
          color: 'var(--text-primary)',
          background: 'none',
          border: '1px solid var(--line)',
          borderRadius: 'var(--radius)',
          padding: '0.5rem 1rem',
          cursor: 'pointer',
        }}
      >
        Retry with higher gas
      </button>
      <p style={{ marginTop: '0.75rem' }} aria-live="polite">
        gas limit: {gas.toLocaleString()}
        {tries > 0 && <> · <span style={{ color: 'var(--accent)' }}>{LINES[Math.min(tries, LINES.length) - 1]}</span></>}
      </p>
    </div>
  );
}
