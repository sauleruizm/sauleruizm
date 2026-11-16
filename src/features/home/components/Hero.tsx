import { siteContent } from '../../../content/site';
import { usePreferences } from '../../../hooks/usePreferences';
import styles from './Hero.module.css';

export const Hero = () => {
  const { lang } = usePreferences();
  const content = siteContent[lang].hero;

  return (
    <section className={styles.hero} id="inicio" aria-labelledby="hero-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <span className={styles.demoBadge}>{content.demoBadge}</span>

          <p className={styles.eyebrow}>
            <span className={styles.dot} aria-hidden="true" />
            {content.eyebrow}
          </p>

          <h1 className={styles.title} id="hero-title">
            {content.title} <span className={styles.accent}>{content.titleAccent}</span>
          </h1>

          <p className={styles.description}>{content.description}</p>

          <div className={styles.ctas}>
            <a className={styles.primary} href="#proyectos">
              {content.primaryCta}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <a className={styles.secondary} href="#contacto">
              {content.secondaryCta}
            </a>
          </div>
        </div>

        <div className={styles.terminalWrap} aria-hidden="true">
          <div className={styles.terminal}>
            <div className={styles.terminalBar}>
              <span className={styles.terminalDots}>
                <i />
                <i />
                <i />
              </span>
              <span className={styles.terminalFile}>{content.terminal.file}</span>
              <span className={styles.terminalStatus}>online</span>
            </div>

            <div className={styles.terminalBody}>
              {content.terminal.lines.map((line) => (
                <div className={styles.terminalLine} key={line.command}>
                  <p className={styles.command}>
                    <span className={styles.prompt}>$</span> {line.command}
                  </p>
                  <p className={styles.output}>{line.output}</p>
                </div>
              ))}
              <p className={styles.cursorLine}>
                <span className={styles.prompt}>$</span>
                <span className={styles.cursor} />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
