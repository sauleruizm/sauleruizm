import { siteContent } from '../../../content/site';
import { usePreferences } from '../../../hooks/usePreferences';
import styles from './Projects.module.css';

function isSafeExternalHref(value: string | undefined): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const url = new URL(trimmed);
    return url.protocol === 'https:' && Boolean(url.hostname);
  } catch {
    return false;
  }
}

export const Projects = () => {
  const { lang } = usePreferences();
  const content = siteContent[lang].projects;

  return (
    <section className={styles.section} id="proyectos" aria-labelledby="projects-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{content.eyebrow}</p>
          <div className={styles.headingRow}>
            <h2 className={styles.title} id="projects-title">
              {content.title}
            </h2>
            <p className={styles.intro}>{content.intro}</p>
          </div>
        </header>

        <div className={styles.grid}>
          {content.items.map((project, index) => {
            const hasSafeHref = isSafeExternalHref(project.cta?.href);

            return (
              <article className={styles.card} key={project.name}>
                <div className={styles.cardTop}>
                  <span className={styles.index} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.status}>{project.status}</span>
                </div>

                <p className={styles.category}>{project.category}</p>
                <h3 className={styles.name}>{project.name}</h3>
                <p className={styles.description}>{project.description}</p>

                {project.tags.length > 0 ? (
                  <ul className={styles.tags}>
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                ) : null}

                {project.cta ? (
                  hasSafeHref ? (
                    <a
                      className={styles.ctaLink}
                      href={project.cta.href?.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className={styles.ctaRule} aria-hidden="true" />
                      {project.cta.label}
                      <span className={styles.visuallyHidden}>
                        {lang === 'ES'
                          ? ' (se abre en una pestaña nueva)'
                          : ' (opens in a new tab)'}
                      </span>
                    </a>
                  ) : (
                    <p className={styles.ctaForthcoming}>
                      <span className={styles.ctaRule} aria-hidden="true" />
                      {project.cta.label}
                    </p>
                  )
                ) : null}
              </article>
            );
          })}
        </div>

        <p className={styles.demoNote}>{content.demoNote}</p>
      </div>
    </section>
  );
};
