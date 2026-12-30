import { siteContent } from '../../../content/site';
import { usePreferences } from '../../../hooks/usePreferences';
import styles from './About.module.css';

export const About = () => {
  const { lang } = usePreferences();
  const content = siteContent[lang].about;

  return (
    <section className={styles.section} id="sobre-mi" aria-labelledby="about-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{content.eyebrow}</p>
          <h2 className={styles.title} id="about-title">
            {content.title}
          </h2>
        </header>

        <div className={styles.grid}>
          <div className={styles.story}>
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <div className={styles.stack}>
              <p className={styles.stackLabel}>{content.stackLabel}</p>
              <ul className={styles.stackList}>
                {content.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.principles}>
            {content.principles.map((principle, index) => (
              <article className={styles.principle} key={principle.title}>
                <span className={styles.principleIndex} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className={styles.principleTitle}>{principle.title}</h3>
                <p className={styles.principleText}>{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
