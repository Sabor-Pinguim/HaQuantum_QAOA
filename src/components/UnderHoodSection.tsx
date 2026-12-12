import { useState } from 'react';
import { Code2, Cpu, Layers } from 'lucide-react';
import { CIRCUIT_STAGES } from '../data/ketSnippets';
import type { Lang, Translations } from '../i18n/translations';

interface UnderHoodSectionProps {
  t: Translations;
  lang: Lang;
}

export function UnderHoodSection({ t, lang }: UnderHoodSectionProps) {
  const [activeQuboId, setActiveQuboId] = useState<'total' | 'carbon' | 'time' | 'tsp'>('total');
  const [activeStageId, setActiveStageId] = useState<'init' | 'phase' | 'mixer' | 'measure'>('phase');

  const activeQubo =
    t.underHood.quboTabs.find((tab) => tab.id === activeQuboId) ?? t.underHood.quboTabs[0];
  const activeStage =
    CIRCUIT_STAGES.find((stage) => stage.id === activeStageId) ?? CIRCUIT_STAGES[0];

  return (
    <section id="under-hood" className="section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <Cpu size={14} />
            <span>{t.underHood.eyebrow}</span>
          </div>
          <h2 className="section-title">{t.underHood.title}</h2>
          <p className="section-subtitle">{t.underHood.subtitle}</p>
        </div>

        {/* Modular QUBO Hamiltonian Card */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <h3 className="card-title" style={{ margin: 0 }}>
              <Layers size={18} style={{ color: 'var(--accent-emerald)' }} />
              <span>{t.underHood.quboTitle}</span>
            </h3>

            <div className="preset-row" style={{ marginTop: 0 }}>
              {t.underHood.quboTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`preset-btn mono ${activeQuboId === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveQuboId(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="formula-box">{activeQubo.formula}</div>

          <div className="grid-2" style={{ gap: 16 }}>
            <p style={{ margin: 0, color: 'var(--text-primary)', fontSize: '0.94rem' }}>
              {activeQubo.desc}
            </p>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {activeQubo.detail}
            </p>
          </div>
        </div>

        {/* Interactive QAOA Circuit + Ket Code */}
        <div className="card">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <h3 className="card-title" style={{ margin: 0 }}>
              <Code2 size={18} style={{ color: 'var(--accent-cyan)' }} />
              <span>{t.underHood.circuitTitle}</span>
            </h3>
            <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              {t.underHood.circuitHint}
            </span>
          </div>

          <div className="circuit-track">
            {CIRCUIT_STAGES.map((stage) => (
              <button
                key={stage.id}
                type="button"
                className={`gate-btn ${activeStageId === stage.id ? 'active' : ''}`}
                onClick={() => setActiveStageId(stage.id)}
              >
                <span className="gate-symbol">{stage.gateLabel}</span>
                <span className="gate-math">{stage.mathLabel}</span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  {lang === 'pt' ? stage.titlePt : stage.titleEn}
                </span>
              </button>
            ))}
          </div>

          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <h4 style={{ fontSize: '1.12rem', marginBottom: 10 }}>
                {lang === 'pt' ? activeStage.titlePt : activeStage.titleEn}
              </h4>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                {lang === 'pt' ? activeStage.descPt : activeStage.descEn}
              </p>
            </div>

            <div className="code-panel">
              <div className="code-panel-header">
                <span>{t.underHood.codeHeader}</span>
                <span style={{ color: 'var(--accent-cyan)' }}>Ket · {activeStage.lineRange}</span>
              </div>
              <pre>
                <code>{activeStage.ketCode}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
