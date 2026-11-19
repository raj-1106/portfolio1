'use client';

import { useEffect, useState } from 'react';
import { TypingEffect } from './TypingEffect';
import { useMotionPreference } from '@/components/common/ReducedMotionContext';

const FAIL = 'Error: tagline reverted (out of gas). Retrying with higher gas…';

type Phase = 'fail' | 'erase' | 'real';

/**
 * Types a failed "transaction" first, erases it, then hands over to the real tagline.
 * Under reduced motion it shows the real tagline immediately.
 */
export function RetryTyping({ text, onComplete }: { text: string; onComplete?: () => void }) {
  const reduced = useMotionPreference();
  const [phase, setPhase] = useState<Phase>('fail');
  const [shown, setShown] = useState('');

  useEffect(() => {
    if (reduced || phase === 'real') return;
    let i = phase === 'fail' ? 0 : FAIL.length;
    const step = phase === 'fail' ? 1 : -1;
    const speed = phase === 'fail' ? 18 : 9;
    const timers: ReturnType<typeof setTimeout>[] = [];

    function tick() {
      i += step;
      setShown(FAIL.slice(0, i));
      if (phase === 'fail' && i >= FAIL.length) {
        timers.push(setTimeout(() => setPhase('erase'), 700));
      } else if (phase === 'erase' && i <= 0) {
        setPhase('real');
      } else {
        timers.push(setTimeout(tick, speed));
      }
    }
    timers.push(setTimeout(tick, phase === 'fail' ? 400 : 0));
    return () => timers.forEach(clearTimeout);
  }, [phase, reduced]);

  if (reduced || phase === 'real') {
    return <TypingEffect text={text} speed={22} delay={reduced ? 400 : 150} onComplete={onComplete} />;
  }

  return (
    <span style={{ color: 'var(--node-archived)', fontFamily: 'var(--font-mono)', fontSize: '0.9em' }}>
      {shown}
      <span className="typing-cursor" style={{ color: 'var(--accent)' }}>|</span>
    </span>
  );
}
