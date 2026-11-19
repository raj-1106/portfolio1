'use client';

import { useRef, type CSSProperties } from 'react';
import { motion, useInView } from 'framer-motion';
import { useMotionPreference } from '@/components/common/ReducedMotionContext';
import type { NodeStatus } from '@/lib/types';

interface NodeDividerProps {
  dotPosition?: 'left' | 'center' | 'right' | 'none';
  dotStatus?: NodeStatus;
  className?: string;
  style?: CSSProperties;
}

const statusColorMap: Record<NodeStatus, string> = {
  live: 'var(--node-live)',
  'in-progress': 'var(--node-progress)',
  archived: 'var(--node-archived)',
  completed: 'var(--node-completed)',
};

/**
 * Horizontal 1px connector line with optional node dot.
 * Echoes diagram connector language — used as section divider throughout.
 * On scroll the amber line draws across and the node lights up, like a block being linked.
 */
export function NodeDivider({
  dotPosition = 'center',
  dotStatus = 'in-progress',
  className = '',
  style,
}: NodeDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const reduced = useMotionPreference();
  const lit = inView || reduced;
  const dotColor = statusColorMap[dotStatus];
  const hasDot = dotPosition !== 'none';

  return (
    <div
      ref={ref}
      className={`node-divider ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent:
          dotPosition === 'left'
            ? 'flex-start'
            : dotPosition === 'right'
              ? 'flex-end'
              : 'center',
        padding: '2rem 0',
        ...style,
      }}
      role="separator"
    >
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: 0,
          right: 0,
          height: '1px',
          backgroundColor: 'var(--line)',
        }}
      />
      {!reduced && (
        <motion.div
          initial={{ scaleX: 0, opacity: 1 }}
          animate={lit ? { scaleX: 1, opacity: [1, 1, 0.25] } : { scaleX: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], opacity: { duration: 2.2, times: [0, 0.5, 1] } }}
          style={{
            position: 'absolute',
            top: '50%',
            left: 0,
            right: 0,
            height: '1px',
            backgroundColor: 'var(--accent)',
            transformOrigin: 'left center',
          }}
        />
      )}

      {hasDot && (
        <motion.div
          initial={reduced ? false : { scale: 0.4, backgroundColor: 'hsl(220, 8%, 20%)' }}
          animate={lit ? { scale: 1, backgroundColor: dotColor } : undefined}
          transition={{ duration: 0.5, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'relative',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: dotColor,
            flexShrink: 0,
            zIndex: 1,
            boxShadow: `0 0 0 4px var(--bg-primary)`,
          }}
        />
      )}
    </div>
  );
}
