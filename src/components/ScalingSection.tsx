import { AlertCircle, Rocket, TrendingUp } from 'lucide-react';
import { SCALING_TABLE } from '../data/problemData';
import type { Lang, Translations } from '../i18n/translations';

interface ScalingSectionProps {
  t: Translations;
  lang: Lang;
}

export function ScalingSection({ t, lang }: ScalingSectionProps) {
  return (
    <section id="scaling" className="section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <TrendingUp size={14} />
            <span>{t.scaling.eyebrow}</span>
          </div>
          <h2 className="section-title">{t.scaling.title}</h2>
          <p className="section-subtitle">{t.scaling.subtitle}</p>
        </div>

        {/* Factorial Explosion Visual + Table */}
        <div className="card" style={{ marginBottom: 24 }}>
          <h3 className="card-title">{t.scaling.chartTitle}</h3>
          <p className="card-sub">{t.scaling.chartSub}</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 24 }}>
            {SCALING_TABLE.map((row) => {
              const widthPct = Math.max(6, (row.logRoutes / 65) * 100);
              return (
                <div key={row.cities}>
                  <div
                    className="mono"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.82rem',
                      marginBottom: 5,
                    }}
                  >
                    <span>
                      <strong>n = {row.cities}</strong> · {row.qubits} qubits
                    </span>
                    <span style={{ color: 'var(--accent-cyan)' }}>{row.routes} rotas</span>
                  </div>
                  <div
                    style={{
                      height: 12,
                      borderRadius: 999,
                      background: 'var(--bg-surface-strong)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${widthPct}%`,
                        height: '100%',
                        borderRadius: 999,
                        background:
                          row.cities >= 50
                            ? 'linear-gradient(90deg, var(--accent-violet), var(--accent-rose))'
                            : 'linear-gradient(90deg, var(--accent-emerald), var(--accent-cyan))',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>{t.scaling.tableHeaders.cities}</th>
                  <th>{t.scaling.tableHeaders.qubits}</th>
                  <th>{t.scaling.tableHeaders.routes}</th>
                  <th>{t.scaling.tableHeaders.approach}</th>
                </tr>
              </thead>
              <tbody>
                {SCALING_TABLE.map((row) => (
                  <tr key={row.cities}>
                    <td className="mono">{row.cities}</td>
                    <td className="mono">{row.qubits}</td>
                    <td className="mono" style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>
                      {row.routes}
                    </td>
                    <td style={{ color: 'var(--text-secondary)' }}>
                      {lang === 'pt' ? row.approachPt : row.approachEn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* NISQ Reality + Production Extensions */}
        <div className="grid-2">
          <div className="card">
            <h3 className="card-title">
              <AlertCircle size={18} style={{ color: 'var(--accent-amber)' }} />
              <span>{t.scaling.nisqTitle}</span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 14 }}>
              {t.scaling.nisqItems.map((item) => (
                <div
                  key={item.title}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 12,
                    background: 'var(--bg-surface-strong)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: '0.94rem', marginBottom: 4 }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="card-title">
              <Rocket size={18} style={{ color: 'var(--accent-emerald)' }} />
              <span>{t.scaling.futureTitle}</span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 14 }}>
              {t.scaling.futureItems.map((item) => (
                <div
                  key={item.title}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 12,
                    background: 'var(--bg-surface-strong)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: '0.94rem', marginBottom: 4 }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
