import { Calendar, Flag, Info, Sparkles, Trophy, Users } from 'lucide-react';
import type { Translations } from '../i18n/translations';

interface EventSectionProps {
  t: Translations;
}

export function EventSection({ t }: EventSectionProps) {
  return (
    <section id="event" className="section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <Sparkles size={14} />
            <span>{t.event.eyebrow}</span>
          </div>
          <h2 className="section-title">{t.event.title}</h2>
          <p className="section-subtitle">{t.event.subtitle}</p>
        </div>

        <div className="notice-banner">
          <Info size={18} />
          <span>{t.event.placeholderBanner}</span>
        </div>

        {/* Event Metadata Strip */}
        <div className="grid-4" style={{ marginBottom: 24 }}>
          <div className="card" style={{ padding: 18 }}>
            <div className="kpi-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Flag size={13} />
              <span>{t.event.metaCards.organizerLabel}</span>
            </div>
            <div style={{ fontWeight: 700, fontSize: '1.02rem', marginTop: 8 }}>
              {t.event.metaCards.organizerVal}
            </div>
          </div>

          <div className="card" style={{ padding: 18 }}>
            <div className="kpi-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={13} />
              <span>{t.event.metaCards.formatLabel}</span>
            </div>
            <div style={{ fontWeight: 700, fontSize: '1.02rem', marginTop: 8 }}>
              {t.event.metaCards.formatVal}
            </div>
          </div>

          <div className="card" style={{ padding: 18 }}>
            <div className="kpi-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Calendar size={13} />
              <span>{t.event.metaCards.durationLabel}</span>
            </div>
            <div style={{ fontWeight: 700, fontSize: '1.02rem', marginTop: 8 }}>
              {t.event.metaCards.durationVal}
            </div>
          </div>

          <div
            className="card"
            style={{
              padding: 18,
              borderColor: 'color-mix(in srgb, var(--accent-emerald) 38%, var(--border-subtle))',
            }}
          >
            <div
              className="kpi-label"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                color: 'var(--accent-emerald)',
              }}
            >
              <Trophy size={13} />
              <span>{t.event.metaCards.resultLabel}</span>
            </div>
            <div
              style={{
                fontWeight: 700,
                fontSize: '1.02rem',
                marginTop: 8,
                color: 'var(--accent-emerald)',
              }}
            >
              {t.event.metaCards.resultVal}
            </div>
          </div>
        </div>

        {/* Two narrative cards */}
        <div className="grid-2">
          <div className="card">
            <h3 className="card-title">{t.event.whatWasTitle}</h3>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              {t.event.whatWasBody}
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">{t.event.challengeTitle}</h3>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              {t.event.challengeBody}
            </p>
          </div>
        </div>

        {/* Event Journey Timeline */}
        <div style={{ marginTop: 34 }}>
          <h3 style={{ fontSize: '1.22rem', marginBottom: 4 }}>{t.event.timelineTitle}</h3>
          <div className="timeline-grid">
            {t.event.timeline.map((item) => (
              <div key={item.step} className="timeline-step">
                <span className="timeline-badge">{item.step}</span>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team & Behind the Scenes Placeholder Card */}
        <div className="card" style={{ marginTop: 24 }}>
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
              <Users size={18} style={{ color: 'var(--accent-cyan)' }} />
              <span>{t.event.teamTitle}</span>
            </h3>
            <span
              className="mono"
              style={{
                fontSize: '0.78rem',
                padding: '4px 10px',
                borderRadius: 999,
                background: 'var(--accent-violet-soft)',
                color: 'var(--accent-violet)',
              }}
            >
              {t.event.teamName}
            </span>
          </div>

          <p style={{ margin: '0 0 18px', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
            {t.event.teamStory}
          </p>

          <div className="grid-3">
            {t.event.teamMembers.map((member) => (
              <div
                key={member.name}
                style={{
                  padding: '14px 16px',
                  borderRadius: 12,
                  background: 'var(--bg-surface-strong)',
                  border: '1px dashed var(--border-strong)',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{member.name}</div>
                <div
                  className="mono"
                  style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}
                >
                  {member.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
