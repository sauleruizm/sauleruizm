import { siteContent } from '../../../content/site';
import { usePreferences } from '../../../hooks/usePreferences';
import styles from './Contact.module.css';

export const Contact = () => {
  const { lang } = usePreferences();
  const content = siteContent[lang].contact;

  return (
    <section className={styles.section} id="contacto" aria-labelledby="contact-title">
      <div className={styles.inner}>
        <div className={styles.panel}>
          <span className={styles.glow} aria-hidden="true" />

          <div className={styles.copy}>
            <p className={styles.eyebrow}>{content.eyebrow}</p>
            <h2 className={styles.title} id="contact-title">
              {content.title}
            </h2>
            <p className={styles.description}>{content.description}</p>

            <div className={styles.actions}>
              <a className={styles.cta} href={`mailto:${content.email}`}>
                {content.cta}
                <svg
                  width="15"
                  height="15"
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

              <p className={styles.emailLabel}>
                {content.emailLabel}
                <a className={styles.email} href={`mailto:${content.email}`}>
                  {content.email}
                </a>
              </p>
            </div>
          </div>

          <div className={styles.aside}>
            <p className={styles.socialLabel}>{content.socialLabel}</p>
            <ul className={styles.socialList}>
              {content.socials.map((social) => (
                <li key={social.label}>
                  <a
                    className={styles.social}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className={styles.socialName}>{social.label}</span>
                    <span className={styles.socialHandle}>{social.handle}</span>
                    <span className={styles.socialArrow} aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <p className={styles.note}>{content.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
