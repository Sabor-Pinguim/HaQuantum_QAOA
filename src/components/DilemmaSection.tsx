import { useState } from 'react';
import { AlertTriangle, Clock, GitBranch, Leaf } from 'lucide-react';
import {
  CITIES,
  CLASSICAL_ROUTES,
  CO2_MATRIX,
  EDGES,
  TIME_MATRIX,
  type RouteEdge,
} from '../data/problemData';
import type { Lang, Translations } from '../i18n/translations';
import { CityGraphSvg } from './CityGraphSvg';

interface DilemmaSectionProps {
  t: Translations;
  lang: Lang;
}

export function DilemmaSection({ t, lang }: DilemmaSectionProps) {
  // Default to the strategic asymmetric edge: Hub (0) <-> Point 2
  const [selectedEdge, setSelectedEdge] = useState<RouteEdge>(EDGES[1]);

  const isCellHighlighted = (i: number, j: number) =>
    (i === selectedEdge.from && j === selectedEdge.to) ||
    (i === selectedEdge.to && j === selectedEdge.from);

  const cityName = (id: number) => (lang === 'pt' ? CITIES[id].labelPt : CITIES[id].labelEn);

  // Pareto SVG coordinate mapping
  // Time range: 45..75 -> x: 56..395
  // CO2 range: 40..85 -> y: 190..26
  const mapX = (time: number) => 56 + ((time - 45) / 30) * 339;
  const mapY = (co2: number) => 190 - ((co2 - 40) / 45) * 164;

  const uniqueParetoPoints = [
    {
      time: 70,
      co2: 45,
      color: 'var(--accent-emerald)',
      label: '0→1→2→3→0',
      category: 'green',
    },
    {
      time: 50,
      co2: 75,
      color: 'var(--accent-cyan)',
      label: '0→1→3→2→0',
      category: 'fast',
    },
    {
      time: 60,
      co2: 80,
      color: 'var(--accent-amber)',
      label: '0→2→1→3→0',
      category: 'dominated',
    },
  ];

  return (
    <section id="dilemma" className="section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <GitBranch size={14} />
            <span>{t.dilemma.eyebrow}</span>
          </div>
          <h2 className="section-title">{t.dilemma.title}</h2>
          <p className="section-subtitle">{t.dilemma.subtitle}</p>
        </div>

        <div className="grid-2" style={{ alignItems: 'stretch' }}>
          {/* Left: Interactive Graph + Edge Inspector */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 8,
              }}
            >
              <h3 className="card-title" style={{ margin: 0 }}>
                {t.dilemma.graphTitle}
              </h3>
              <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {t.dilemma.graphHint}
              </span>
            </div>

            <CityGraphSvg
              lang={lang}
              interactive
              selectedEdge={selectedEdge}
              onSelectEdge={setSelectedEdge}
            />

            {/* Selected Edge Readout */}
            <div
              style={{
                padding: '14px 16px',
                borderRadius: 12,
                background: 'var(--bg-surface-strong)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div>
                <div className="kpi-label">{t.dilemma.selectedEdgeTitle}</div>
                <div style={{ fontWeight: 700, fontSize: '1rem', marginTop: 2 }}>
                  {cityName(selectedEdge.from)} ↔ {cityName(selectedEdge.to)}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Clock size={16} style={{ color: 'var(--accent-cyan)' }} />
                  <span className="mono" style={{ fontWeight: 700 }}>
                    {selectedEdge.time} min
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Leaf size={16} style={{ color: 'var(--accent-emerald)' }} />
                  <span className="mono" style={{ fontWeight: 700 }}>
                    {selectedEdge.co2} kg CO₂
                  </span>
                </div>
              </div>
            </div>

            {/* Strategic Asymmetry Callout */}
            <div
              style={{
                padding: '12px 14px',
                borderRadius: 12,
                background: 'var(--accent-amber-soft)',
                border: '1px solid color-mix(in srgb, var(--accent-amber) 35%, transparent)',
                fontSize: '0.86rem',
                display: 'flex',
                gap: 10,
                alignItems: 'flex-start',
              }}
            >
              <AlertTriangle
                size={18}
                style={{ color: 'var(--accent-amber)', flexShrink: 0, marginTop: 2 }}
              />
              <div>
                <strong style={{ color: 'var(--accent-amber)' }}>{t.dilemma.asymmetryBadge}:</strong>{' '}
                <span style={{ color: 'var(--text-primary)' }}>{t.dilemma.asymmetryNote}</span>
              </div>
            </div>
          </div>

          {/* Right: Matrices + Pareto Frontier */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card">
              <h3 className="card-title">{t.dilemma.matricesTitle}</h3>
              <div className="grid-2" style={{ gap: 16, marginTop: 14 }}>
                {/* Time Matrix */}
                <div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.76rem',
                      color: 'var(--accent-cyan)',
                      marginBottom: 8,
                      fontWeight: 600,
                    }}
                  >
                    {t.dilemma.timeMatrixTitle}
                  </div>
                  <table className="matrix-table">
                    <thead>
                      <tr>
                        <th />
                        {CITIES.map((c) => (
                          <th key={c.id}>{c.shortLabel}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {TIME_MATRIX.map((row, i) => (
                        <tr key={i}>
                          <th>{CITIES[i].shortLabel}</th>
                          {row.map((val, j) => {
                            const alpha = val === 0 ? 0.04 : 0.1 + (val / 30) * 0.34;
                            return (
                              <td
                                key={j}
                                className={`matrix-cell ${isCellHighlighted(i, j) ? 'highlighted' : ''}`}
                                style={{
                                  background: `rgba(34, 211, 238, ${alpha.toFixed(2)})`,
                                  color: val === 0 ? 'var(--text-muted)' : 'var(--text-primary)',
                                }}
                              >
                                {val}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* CO2 Matrix */}
                <div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.76rem',
                      color: 'var(--accent-amber)',
                      marginBottom: 8,
                      fontWeight: 600,
                    }}
                  >
                    {t.dilemma.co2MatrixTitle}
                  </div>
                  <table className="matrix-table">
                    <thead>
                      <tr>
                        <th />
                        {CITIES.map((c) => (
                          <th key={c.id}>{c.shortLabel}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {CO2_MATRIX.map((row, i) => (
                        <tr key={i}>
                          <th>{CITIES[i].shortLabel}</th>
                          {row.map((val, j) => {
                            const alpha = val === 0 ? 0.04 : 0.1 + (val / 30) * 0.42;
                            return (
                              <td
                                key={j}
                                className={`matrix-cell ${isCellHighlighted(i, j) ? 'highlighted' : ''}`}
                                style={{
                                  background: `rgba(245, 158, 11, ${alpha.toFixed(2)})`,
                                  color: val === 0 ? 'var(--text-muted)' : 'var(--text-primary)',
                                }}
                              >
                                {val}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Pareto Frontier Chart */}
            <div className="card" style={{ flex: 1 }}>
              <h3 className="card-title">{t.dilemma.paretoTitle}</h3>
              <p className="card-sub">{t.dilemma.paretoSubtitle}</p>

              <svg
                viewBox="0 0 430 228"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Pareto Frontier Time vs CO2"
              >
                {/* Grid lines */}
                {[50, 60, 70].map((tick) => (
                  <g key={`x-${tick}`}>
                    <line
                      x1={mapX(tick)}
                      y1={22}
                      x2={mapX(tick)}
                      y2={190}
                      stroke="var(--border-subtle)"
                      strokeDasharray="4 4"
                    />
                    <text
                      x={mapX(tick)}
                      y={208}
                      textAnchor="middle"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                      fill="var(--text-muted)"
                    >
                      {tick}m
                    </text>
                  </g>
                ))}
                {[45, 60, 75, 80].map((tick) => (
                  <g key={`y-${tick}`}>
                    <line
                      x1={56}
                      y1={mapY(tick)}
                      x2={398}
                      y2={mapY(tick)}
                      stroke="var(--border-subtle)"
                      strokeDasharray="4 4"
                    />
                    <text
                      x={46}
                      y={mapY(tick) + 3.5}
                      textAnchor="end"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                      fill="var(--text-muted)"
                    >
                      {tick}kg
                    </text>
                  </g>
                ))}

                {/* Axes */}
                <line x1={56} y1={190} x2={398} y2={190} stroke="var(--border-strong)" />
                <line x1={56} y1={22} x2={56} y2={190} stroke="var(--border-strong)" />

                {/* Pareto frontier connecting line */}
                <line
                  x1={mapX(50)}
                  y1={mapY(75)}
                  x2={mapX(70)}
                  y2={mapY(45)}
                  stroke="var(--accent-violet)"
                  strokeWidth={2}
                  strokeDasharray="6 5"
                />

                {/* Data points */}
                {uniqueParetoPoints.map((pt) => (
                  <g key={pt.label} transform={`translate(${mapX(pt.time)}, ${mapY(pt.co2)})`}>
                    <circle r={9} fill={pt.color} fillOpacity={0.22} />
                    <circle r={5.5} fill={pt.color} />
                    <text
                      x={pt.time === 70 ? -12 : 12}
                      y={pt.co2 === 80 ? -8 : 4}
                      textAnchor={pt.time === 70 ? 'end' : 'start'}
                      fontSize="10.5"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight={600}
                      fill="var(--text-primary)"
                    >
                      {pt.label} (×2)
                    </text>
                  </g>
                ))}
              </svg>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 14,
                  marginTop: 8,
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: '50%',
                      background: 'var(--accent-emerald)',
                    }}
                  />
                  {t.dilemma.legendGreen}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: '50%',
                      background: 'var(--accent-cyan)',
                    }}
                  />
                  {t.dilemma.legendFast}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: '50%',
                      background: 'var(--accent-amber)',
                    }}
                  />
                  {t.dilemma.legendDominated} · {CLASSICAL_ROUTES.length} total
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
