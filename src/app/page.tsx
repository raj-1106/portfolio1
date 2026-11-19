import { HeroSection } from '@/components/hero/HeroSection';
import { AboutSection } from '@/components/about/AboutSection';
import { FilteredProjects } from '@/components/projects/FilteredProjects';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { NodeDivider } from '@/components/ui/NodeDivider';
import { projects, siteConfig } from '@/content/config';
import { CountUpStat } from '@/components/ui/CountUpStat';
import { ExperienceList } from '@/components/experience/ExperienceList';

export default function Home() {
  return (
    <>
      {/* Hero — no scroll animation, renders immediately */}
      <HeroSection />

      <div className="container">
        {/* ──── About ──── */}
        <AnimatedSection>
          <section id="about" className="section" style={{ paddingTop: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>About</h2>
            <AboutSection />
          </section>
        </AnimatedSection>

        {/* ──── Projects ──── */}
        <NodeDivider dotStatus="in-progress" />

        <AnimatedSection>
          <section id="projects" className="section">
            <h2 style={{ marginBottom: '0.5rem' }}>Projects</h2>
            <p style={{ marginBottom: '1.5rem', fontSize: '0.875rem' }}>
              DeFi protocols and on-chain applications across Solana and EVM. Two chains, zero
              interoperability between them, entirely on purpose for now.
            </p>
            <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
              <CountUpStat value={147} label="tests passing across projects" />
              <CountUpStat value={projects.length} label="projects shipped" />
              <CountUpStat value={14} label="of 14 mutants caught (Leash)" />
            </div>
            <FilteredProjects projects={projects} />

            {/* ── GitHub CTA ── */}
            <div
              style={{
                marginTop: '2rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid var(--line)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
              }}
            >
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', margin: 0 }}>
                More contracts, experiments, and audit PoCs live on GitHub.
              </p>
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="projects-github-link"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.8125rem',
                  fontWeight: 500,
                  color: 'var(--text-primary)',
                  border: '1px solid var(--line)',
                  borderRadius: 'var(--radius)',
                  padding: '0.45rem 1rem',
                  transition: 'border-color var(--duration-fast) ease, color var(--duration-fast) ease',
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                {/* GitHub octicon – inline SVG, no extra dep */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
                View more on GitHub →
              </a>
            </div>
          </section>
        </AnimatedSection>

        {/* ──── Experience ──── */}
        <NodeDivider dotStatus="archived" />

        <AnimatedSection>
          <section id="experience" className="section">
            <h2 style={{ marginBottom: '2.5rem' }}>Experience</h2>
            <ExperienceList />
          </section>
        </AnimatedSection>

        {/* ──── Contact ──── */}
        <NodeDivider dotStatus="live" />

        <AnimatedSection>
          <section id="contact" className="section">
            <h2 style={{ marginBottom: '1rem' }}>Get in Touch</h2>
            <p style={{ fontSize: '0.875rem', marginBottom: '1.5rem' }}>
              Interested in collaborating or discussing on-chain development?
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a
                href={`mailto:${siteConfig.socials.email}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1.5rem',
                  backgroundColor: 'var(--accent)',
                  color: 'var(--bg-primary)',
                  borderRadius: 'var(--radius)',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                }}
              >
                Send an Email
              </a>
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-github-link"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1.5rem',
                  border: '1px solid var(--line)',
                  color: 'var(--text-primary)',
                  borderRadius: 'var(--radius)',
                  fontWeight: 500,
                  fontSize: '0.875rem',
                  transition: 'border-color var(--duration-fast) ease',
                }}
              >
                GitHub
              </a>
            </div>
          </section>
        </AnimatedSection>
      </div>
    </>
  );
}
