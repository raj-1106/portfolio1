'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { useMotionPreference } from '@/components/common/ReducedMotionContext';
import { fadeInUp } from '@/styles/animations';
import { rpcAllowlist } from '@/content/config';
import { LiveStateBadge } from '@/components/badges/LiveStateBadge';
import type { ProjectMeta } from '@/lib/types';

interface ProjectCardProps {
  project: ProjectMeta;
}

const statusColorMap = {
  live: 'var(--node-live)',
  'in-progress': 'var(--node-progress)',
  archived: 'var(--node-archived)',
  completed: 'var(--node-completed)',
};

const statusLabelMap = {
  live: 'Live',
  'in-progress': 'In Progress',
  archived: 'Archived',
  completed: 'Completed',
};

/**
 * Project card using the flat Card base.
 * Status node dot, chain tag pill, tech stack, case-study link.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const reduced = useMotionPreference();
  const [flipped, setFlipped] = useState(false);
  const frontToggle = useRef<HTMLButtonElement>(null);
  const backToggle = useRef<HTMLButtonElement>(null);
  const results = project.results;
  const canFlip = !!results?.length && !reduced;

  function toggle(next: boolean) {
    setFlipped(next);
    // keep keyboard focus on a visible control after the flip
    setTimeout(() => (next ? backToggle : frontToggle).current?.focus(), 0);
  }

  return (
    <motion.div variants={fadeInUp(reduced)} initial="hidden" animate="visible" style={{ perspective: '1200px' }}>
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ display: 'grid', height: '100%', transformStyle: 'preserve-3d' }}
      >
      <div style={{ gridArea: '1 / 1', backfaceVisibility: 'hidden' }} inert={flipped}>
      <Card as="article" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: statusColorMap[project.status],
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {statusLabelMap[project.status]}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {canFlip && (
              <button
                ref={frontToggle}
                onClick={() => toggle(true)}
                aria-label={`Show test results for ${project.title}`}
                style={{
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--accent)',
                  background: 'none',
                  border: '1px solid var(--line)',
                  borderRadius: 'var(--radius)',
                  padding: '0.15rem 0.5rem',
                  cursor: 'pointer',
                  minHeight: '44px',
                  minWidth: '44px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                ✓ tests
              </button>
            )}
            <span
              style={{
                fontSize: '0.75rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-secondary)',
                backgroundColor: 'var(--bg-elevated)',
                padding: '0.2rem 0.6rem',
                borderRadius: 'var(--radius)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              {project.chainLabel ?? (project.evmChain ? `${project.chain} · ${project.evmChain}` : project.chain)}
            </span>
          </div>
        </div>

        {rpcAllowlist[project.slug] && (
          <div style={{ marginBottom: '0.5rem' }}>
            <LiveStateBadge programSlug={project.slug} />
          </div>
        )}

        <h3
          style={{
            fontSize: '1.25rem',
            fontWeight: 600,
            marginBottom: '0.5rem',
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            fontSize: '0.875rem',
            lineHeight: 1.6,
            color: 'var(--text-secondary)',
            marginBottom: '1rem',
            flex: 1,
          }}
        >
          {project.description}
        </p>

        {reduced && !!results?.length && (
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
            {results.map((line) => (
              <li key={line} style={{ color: line.includes('REVERTED') ? 'var(--node-archived)' : 'var(--node-live)' }}>
                {line.includes('REVERTED') ? '✗' : '✓'} <span style={{ color: 'var(--text-primary)' }}>{line}</span>
              </li>
            ))}
          </ul>
        )}

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.375rem',
            marginBottom: '1.25rem',
          }}
        >
          {project.techStack.map((tech) => (
            <span
              key={tech}
              style={{
                fontSize: '0.75rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-secondary)',
                border: '1px solid var(--line)',
                padding: '0.15rem 0.5rem',
                borderRadius: 'var(--radius)',
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.375rem',
            fontSize: '0.875rem',
            fontWeight: 500,
            color: 'var(--accent)',
            marginTop: 'auto',
          }}
          className="case-study-link"
        >
          View Case Study
          <span className="case-study-arrow" style={{ transition: 'transform var(--duration-fast) ease' }}>
            →
          </span>
        </Link>

      </Card>
      </div>

      {canFlip && (
        <div
          inert={!flipped}
          aria-hidden={!flipped}
          style={{
            gridArea: '1 / 1',
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            backgroundColor: 'var(--bg-primary)',
            border: '1px solid var(--accent)',
            borderRadius: 'var(--radius)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>$ {project.title.toLowerCase()} --verify</span>
            <button
              ref={backToggle}
              onClick={() => toggle(false)}
              aria-label={`Back to ${project.title}`}
              style={{ fontFamily: 'inherit', fontSize: '0.75rem', color: 'var(--text-secondary)', background: 'none', border: '1px solid var(--line)', borderRadius: 'var(--radius)', padding: '0.15rem 0.5rem', cursor: 'pointer', minHeight: '44px', minWidth: '44px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              ↺ back
            </button>
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
            {results!.map((line) => (
              <li key={line} style={{ color: line.includes('REVERTED') ? 'var(--node-archived)' : 'var(--node-live)' }}>
                {line.includes('REVERTED') ? '✗' : '✓'} <span style={{ color: 'var(--text-primary)' }}>{line}</span>
              </li>
            ))}
          </ul>
          <Link
            href={`/projects/${project.slug}`}
            style={{ color: 'var(--accent)', fontWeight: 500, marginTop: '1rem' }}
          >
            View Case Study →
          </Link>
        </div>
      )}
      </motion.div>
    </motion.div>
  );
}
