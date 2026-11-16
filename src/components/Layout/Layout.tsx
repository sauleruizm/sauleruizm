import { useCallback, useState, type ReactNode } from 'react';
import { siteContent } from '../../content/site';
import { usePreferences } from '../../hooks/usePreferences';
import { LoginModal } from '../LoginModal/LoginModal';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
}

const NAV_ITEMS = [
  { key: 'projects', href: '#proyectos' },
  { key: 'products', href: '#productos' },
  { key: 'about', href: '#sobre-mi' },
  { key: 'contact', href: '#contacto' },
] as const;

export const Layout = ({ children }: LayoutProps) => {
  const { lang, setLang } = usePreferences();
  const content = siteContent[lang];
  const [loginOpen, setLoginOpen] = useState(false);
  const closeLogin = useCallback(() => setLoginOpen(false), []);

  return (
    <div className={styles.layout}>
      <a className={styles.skipLink} href="#contenido">
        {content.skipLink}
      </a>

      <header className={styles.topbar}>
        <div className={styles.topbarInner}>
          <a className={styles.brand} href="#inicio" aria-label="saru">
            <span className={styles.brandMark} aria-hidden="true">
              s
            </span>
            <span className={styles.brandName}>saru</span>
            <span className={styles.brandSuffix}>.pro</span>
          </a>

          <nav className={styles.nav} aria-label={content.nav.label}>
            {NAV_ITEMS.map((item) => (
              <a key={item.key} className={styles.navLink} href={item.href}>
                {content.nav[item.key]}
              </a>
            ))}
          </nav>

          <div className={styles.actions}>
            <div className={styles.langSwitch} role="group" aria-label={content.language.label}>
              <button
                type="button"
                className={`${styles.langButton} ${lang === 'ES' ? styles.langActive : ''}`}
                onClick={() => setLang('ES')}
                aria-pressed={lang === 'ES'}
                aria-label={content.language.es}
              >
                ES
              </button>
              <button
                type="button"
                className={`${styles.langButton} ${lang === 'EN' ? styles.langActive : ''}`}
                onClick={() => setLang('EN')}
                aria-pressed={lang === 'EN'}
                aria-label={content.language.en}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              className={styles.loginButton}
              onClick={() => setLoginOpen(true)}
            >
              {content.nav.login}
            </button>
          </div>
        </div>

        <nav className={styles.mobileNav} aria-label={content.nav.mobileLabel}>
          {NAV_ITEMS.map((item) => (
            <a key={item.key} className={styles.mobileNavLink} href={item.href}>
              {content.nav[item.key]}
            </a>
          ))}
        </nav>
      </header>

      <main className={styles.main} id="contenido">
        {children}
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <span className={styles.footerMark} aria-hidden="true">
              s
            </span>
            <div>
              <p className={styles.footerName}>saru.pro</p>
              <p className={styles.footerNote}>{content.footer.note}</p>
            </div>
          </div>

          <p className={styles.footerRights}>{content.footer.rights}</p>

          <div className={styles.footerActions}>
            {content.contact.socials.map((social) => (
              <a
                key={social.label}
                className={styles.socialLink}
                href={social.href}
                target="_blank"
                rel="noreferrer"
              >
                {social.label}
              </a>
            ))}
            <a className={styles.backToTop} href="#inicio">
              {content.footer.backToTop} ↑
            </a>
          </div>
        </div>
      </footer>

      {loginOpen && <LoginModal content={content.login} onClose={closeLogin} />}
    </div>
  );
};
