import { ArrowRight, Award, ExternalLink, Sparkles } from 'lucide-react';
import { COLAB_URL } from '../data/problemData';
import type { Lang, Translations } from '../i18n/translations';
import { CityGraphSvg } from './CityGraphSvg';

interface HeroSectionProps {
  t: Translations;
  lang: Lang;
}

export function HeroSection({ t, lang }: HeroSectionProps) {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <Award size={15} />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="hero-title">
            {t.hero.titleStart}
            <span className="gradient-text">{t.hero.titleAccent}</span>
          </h1>

          <p className="hero-subtitle">{t.hero.subtitle}</p>

          <div className="hero-actions">
            <a href="#simulator" className="btn-primary">
              <span>{t.hero.ctaSimulator}</span>
              <ArrowRight size={17} />
            </a>
            <a href="#event" className="btn-secondary">
              <Sparkles size={16} />
              <span>{t.hero.ctaEvent}</span>
            </a>
            <a href={COLAB_URL} target="_blank" rel="noreferrer" className="btn-secondary">
              <span>{t.hero.ctaColab}</span>
              <ExternalLink size={15} />
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-chip">
              <span className="stat-chip-label">{t.hero.stats.qubitsLabel}</span>
              <span className="stat-chip-value">{t.hero.stats.qubitsVal}</span>
            </div>
            <div className="stat-chip">
              <span className="stat-chip-label">{t.hero.stats.algoLabel}</span>
              <span className="stat-chip-value">{t.hero.stats.algoVal}</span>
            </div>
            <div className="stat-chip">
              <span className="stat-chip-label">{t.hero.stats.platformLabel}</span>
              <span className="stat-chip-value">{t.hero.stats.platformVal}</span>
            </div>
            <div className="stat-chip">
              <span className="stat-chip-label">{t.hero.stats.statusLabel}</span>
              <span className="stat-chip-value" style={{ color: 'var(--accent-emerald)' }}>
                {t.hero.stats.statusVal}
              </span>
            </div>
          </div>
        </div>

        {/* Hero Quantum City Card */}
        <div
          className="card"
          style={{
            borderColor: 'color-mix(in srgb, var(--accent-cyan) 32%, var(--border-subtle))',
            boxShadow: 'var(--glow-cyan), var(--shadow-card)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 12,
              gap: 8,
            }}
          >
            <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              {t.hero.telemetryTitle}
            </span>
            <span
              className="mono"
              style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                padding: '3px 9px',
                borderRadius: 999,
                background: 'var(--accent-cyan-soft)',
                color: 'var(--accent-cyan)',
              }}
            >
              {t.hero.telemetryTag}
            </span>
          </div>

          <CityGraphSvg lang={lang} activeRoute={[0, 1, 2, 3]} routeTone="green" />

          <div
            style={{
              marginTop: 14,
              paddingTop: 14,
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              fontSize: '0.8rem',
            }}
            className="mono"
          >
            <span>
              <span style={{ color: 'var(--text-muted)' }}>H_P = </span>
              <span style={{ color: 'var(--accent-emerald)' }}>α·CO₂</span> +{' '}
              <span style={{ color: 'var(--accent-cyan)' }}>β·Tempo</span> +{' '}
              <span style={{ color: 'var(--accent-violet)' }}>500·H_TSP</span>
            </span>
            <span style={{ color: 'var(--accent-emerald)' }}>|ψ(γ*, β*)⟩ · p=1</span>
          </div>
        </div>
      </div>
    </section>
  );
}
