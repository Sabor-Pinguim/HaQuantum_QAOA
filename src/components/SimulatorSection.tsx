import { useState } from 'react';
import { Activity, Clock, Cpu, Info, Leaf, Sliders, TrendingDown } from 'lucide-react';
import {
  SCENARIO_PRESETS,
  computeQuboCost,
  getBestRoute,
  getPreviewConvergence,
  getPreviewHistogram,
} from '../data/problemData';
import type { Lang, Translations } from '../i18n/translations';
import { CityGraphSvg } from './CityGraphSvg';

interface SimulatorSectionProps {
  t: Translations;
  lang: Lang;
}

export function SimulatorSection({ t, lang }: SimulatorSectionProps) {
  // sliderVal in [0, 100]: 0 = 100% CO2 (alpha), 100 = 100% Time (beta)
  // Default matches Notebook main scenario: alpha=1, beta=2 => beta/(alpha+beta) = 66.7
  const [sliderVal, setSliderVal] = useState<number>(67);
  const [activePreset, setActivePreset] = useState<string | null>('main');

  // Map slider to (alpha, beta) summing to 4.0 (or exact preset values)
  const presetObj = SCENARIO_PRESETS.find((p) => p.id === activePreset);
  const alpha = presetObj ? presetObj.alpha : Number((((100 - sliderVal) / 100) * 4).toFixed(2));
  const beta = presetObj ? presetObj.beta : Number(((sliderVal / 100) * 4).toFixed(2));

  const bestRoute = getBestRoute(alpha, beta);
  const quboCost = computeQuboCost(bestRoute, alpha, beta);
  const co2Saved = 80 - bestRoute.co2;
  const histogram = getPreviewHistogram(alpha, beta);
  const convergence = getPreviewConvergence(alpha, beta);

  const handleSliderChange = (value: number) => {
    setActivePreset(null);
    setSliderVal(value);
  };

  const handleSelectPreset = (presetId: string, a: number, b: number) => {
    setActivePreset(presetId);
    setSliderVal(Math.round((b / (a + b)) * 100));
  };

  // Convergence SVG path
  const convMax = Math.max(...convergence.points.map((p) => p.energy));
  const convMin = Math.min(convergence.target - 20, ...convergence.points.map((p) => p.energy));
  const convX = (iter: number) => 46 + (iter / 120) * 340;
  const convY = (energy: number) =>
    158 - ((energy - convMin) / Math.max(1, convMax - convMin)) * 134;

  const convPath = convergence.points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${convX(pt.iter).toFixed(1)} ${convY(pt.energy).toFixed(1)}`)
    .join(' ');

  return (
    <section id="simulator" className="section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <Sliders size={14} />
            <span>{t.simulator.eyebrow}</span>
          </div>
          <h2 className="section-title">{t.simulator.title}</h2>
          <p className="section-subtitle">{t.simulator.subtitle}</p>
        </div>

        <div className="notice-banner">
          <Info size={18} />
          <span>{t.simulator.previewBanner}</span>
        </div>

        {/* Controls Card */}
        <div className="card" style={{ marginBottom: 22 }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              marginBottom: 14,
            }}
          >
            <h3 className="card-title" style={{ margin: 0 }}>
              {t.simulator.controlsTitle}
            </h3>
            <div style={{ display: 'flex', gap: 12 }} className="mono">
              <span
                style={{
                  padding: '4px 10px',
                  borderRadius: 8,
                  background: 'var(--accent-emerald-soft)',
                  color: 'var(--accent-emerald)',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                }}
              >
                {t.simulator.alphaLabel} = {alpha.toFixed(2)}
              </span>
              <span
                style={{
                  padding: '4px 10px',
                  borderRadius: 8,
                  background: 'var(--accent-cyan-soft)',
                  color: 'var(--accent-cyan)',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                }}
              >
                {t.simulator.betaLabel} = {beta.toFixed(2)}
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.82rem',
              fontWeight: 600,
              marginBottom: 8,
            }}
          >
            <span style={{ color: 'var(--accent-emerald)' }}>🌱 {t.simulator.sliderLeft}</span>
            <span style={{ color: 'var(--accent-cyan)' }}>⚡ {t.simulator.sliderRight}</span>
          </div>

          <input
            type="range"
            min={0}
            max={100}
            value={sliderVal}
            onChange={(e) => handleSliderChange(Number(e.target.value))}
            className="tradeoff-slider"
            aria-label="Trade-off alpha vs beta"
          />

          <div style={{ marginTop: 18 }}>
            <div className="kpi-label">{t.simulator.presetsLabel}</div>
            <div className="preset-row">
              {SCENARIO_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={`preset-btn ${activePreset === preset.id ? 'active' : ''}`}
                  onClick={() => handleSelectPreset(preset.id, preset.alpha, preset.beta)}
                  title={lang === 'pt' ? preset.descPt : preset.descEn}
                >
                  {lang === 'pt' ? preset.labelPt : preset.labelEn}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-label">{t.simulator.kpiRoute}</div>
            <div
              className="kpi-value mono"
              style={{
                fontSize: '1.1rem',
                color:
                  bestRoute.category === 'green' ? 'var(--accent-emerald)' : 'var(--accent-cyan)',
              }}
            >
              {bestRoute.label}
            </div>
            <div className="kpi-sub">
              {bestRoute.category === 'green'
                ? lang === 'pt'
                  ? 'Ciclo de menor emissão'
                  : 'Lowest-emission cycle'
                : lang === 'pt'
                ? 'Ciclo de menor tempo'
                : 'Lowest-time cycle'}
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Clock size={13} style={{ color: 'var(--accent-cyan)' }} />
              <span>{t.simulator.kpiTime}</span>
            </div>
            <div className="kpi-value">{bestRoute.time} min</div>
            <div className="kpi-sub">Hub → 3 entregas → Hub</div>
          </div>

          <div className="kpi-card">
            <div className="kpi-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Leaf size={13} style={{ color: 'var(--accent-emerald)' }} />
              <span>{t.simulator.kpiCo2}</span>
            </div>
            <div className="kpi-value">{bestRoute.co2} kg CO₂</div>
            <div className="kpi-sub" style={{ color: 'var(--accent-emerald)' }}>
              <TrendingDown size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              {co2Saved > 0 ? `-${co2Saved} kg ` : '0 kg '}
              {t.simulator.kpiSavingsSub}
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Cpu size={13} style={{ color: 'var(--accent-violet)' }} />
              <span>{t.simulator.kpiQubo}</span>
            </div>
            <div className="kpi-value mono" style={{ color: 'var(--accent-violet)' }}>
              {quboCost.toFixed(1)}
            </div>
            <div className="kpi-sub mono">
              {alpha.toFixed(1)}·{bestRoute.co2} + {beta.toFixed(1)}·{bestRoute.time}
            </div>
          </div>
        </div>

        {/* Map + Charts */}
        <div className="grid-2" style={{ alignItems: 'stretch' }}>
          <div className="card">
            <h3 className="card-title">{t.simulator.mapTitle}</h3>
            <p className="card-sub">
              {bestRoute.label} · {bestRoute.time} min · {bestRoute.co2} kg CO₂
            </p>
            <CityGraphSvg
              lang={lang}
              activeRoute={bestRoute.order}
              routeTone={bestRoute.category === 'green' ? 'green' : 'fast'}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Histogram Card */}
            <div className="card">
              <h3 className="card-title">{t.simulator.histogramTitle}</h3>
              <p className="card-sub">{t.simulator.histogramSub}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {histogram.map((item) => (
                  <div key={item.route.id}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.8rem',
                        marginBottom: 4,
                      }}
                      className="mono"
                    >
                      <span>
                        {item.route.label}{' '}
                        {item.isOptimal && (
                          <span
                            style={{
                              fontSize: '0.7rem',
                              padding: '1px 6px',
                              borderRadius: 6,
                              background: 'var(--accent-emerald-soft)',
                              color: 'var(--accent-emerald)',
                              marginLeft: 6,
                            }}
                          >
                            {t.simulator.optimalTag}
                          </span>
                        )}
                      </span>
                      <span style={{ color: 'var(--text-secondary)' }}>
                        {item.probability.toFixed(1)}% · H={item.cost.toFixed(0)}
                      </span>
                    </div>
                    <div
                      style={{
                        height: 10,
                        borderRadius: 999,
                        background: 'var(--bg-surface-strong)',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${Math.min(100, item.probability * 2.1)}%`,
                          height: '100%',
                          borderRadius: 999,
                          background: item.isOptimal
                            ? 'linear-gradient(90deg, var(--accent-emerald), var(--accent-cyan))'
                            : 'var(--accent-violet)',
                          opacity: item.isOptimal ? 1 : 0.55,
                          transition: 'width 0.25s ease',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* COBYLA Convergence Preview */}
            <div className="card">
              <h3 className="card-title">
                <Activity size={17} style={{ color: 'var(--accent-violet)' }} />
                <span>{t.simulator.convergenceTitle}</span>
              </h3>
              <p className="card-sub">{t.simulator.convergenceSub}</p>

              <svg
                viewBox="0 0 410 185"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="COBYLA energy convergence preview"
              >
                {/* Axes */}
                <line x1={46} y1={158} x2={390} y2={158} stroke="var(--border-strong)" />
                <line x1={46} y1={18} x2={46} y2={158} stroke="var(--border-strong)" />

                {/* Target ground-state line */}
                <line
                  x1={46}
                  y1={convY(convergence.target)}
                  x2={390}
                  y2={convY(convergence.target)}
                  stroke="var(--accent-emerald)"
                  strokeWidth={1.5}
                  strokeDasharray="5 4"
                />
                <text
                  x={386}
                  y={convY(convergence.target) - 6}
                  textAnchor="end"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--accent-emerald)"
                >
                  H_P* = {convergence.target.toFixed(0)}
                </text>

                {/* Convergence curve */}
                <path
                  d={convPath}
                  fill="none"
                  stroke="var(--accent-cyan)"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Labels */}
                <text
                  x={218}
                  y={178}
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--text-muted)"
                >
                  {t.simulator.iterLabel} (0 → 120)
                </text>
                <text
                  x={12}
                  y={92}
                  transform="rotate(-90 12 92)"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--text-muted)"
                >
                  {t.simulator.energyLabel}
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
