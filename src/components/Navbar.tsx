import { Atom, ExternalLink, Github, Globe, Moon, Sun } from 'lucide-react';
import { COLAB_URL, GITHUB_URL } from '../data/problemData';
import type { Lang, Translations } from '../i18n/translations';

interface NavbarProps {
  t: Translations;
  lang: Lang;
  onToggleLang: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Navbar({ t, lang, onToggleLang, theme, onToggleTheme }: NavbarProps) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          <span className="brand-orb">
            <Atom size={18} strokeWidth={2.2} />
          </span>
          <span>
            HaQuantum <span style={{ color: 'var(--accent-cyan)' }}>QAOA</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          <a href="#event">{t.nav.event}</a>
          <a href="#dilemma">{t.nav.dilemma}</a>
          <a href="#simulator">{t.nav.simulator}</a>
          <a href="#under-hood">{t.nav.underHood}</a>
          <a href="#scaling">{t.nav.scaling}</a>
        </nav>

        <div className="nav-controls">
          <button
            type="button"
            className="pill-btn"
            onClick={onToggleLang}
            aria-label="Toggle language"
            title={lang === 'pt' ? 'Switch to English' : 'Mudar para Português'}
          >
            <Globe size={14} />
            <span>{lang === 'pt' ? 'PT' : 'EN'}</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <a
            href={COLAB_URL}
            target="_blank"
            rel="noreferrer"
            className="pill-btn"
            title="Google Colab"
          >
            <span>{t.nav.colab}</span>
            <ExternalLink size={13} />
          </a>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
            aria-label="GitHub Repository"
            title={t.nav.github}
          >
            <Github size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
