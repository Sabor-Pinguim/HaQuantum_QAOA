import { Atom, ExternalLink, Github } from 'lucide-react';
import { COLAB_URL, GITHUB_URL, KET_URL } from '../data/problemData';
import type { Translations } from '../i18n/translations';

interface FooterProps {
  t: Translations;
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="brand" style={{ marginBottom: 6 }}>
            <span className="brand-orb" style={{ width: 26, height: 26 }}>
              <Atom size={15} />
            </span>
            <span>HaQuantum 2026 · QAOA</span>
          </div>
          <div>{t.footer.tagline}</div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 2 }}>
            {t.footer.builtFor}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="pill-btn">
            <Github size={14} />
            <span>GitHub</span>
          </a>
          <a href={COLAB_URL} target="_blank" rel="noreferrer" className="pill-btn">
            <span>Google Colab</span>
            <ExternalLink size={13} />
          </a>
          <a href={KET_URL} target="_blank" rel="noreferrer" className="pill-btn">
            <span>Ket Quantum</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
