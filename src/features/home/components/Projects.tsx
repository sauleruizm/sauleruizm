import { siteContent } from '../../../content/site';
import { usePreferences } from '../../../hooks/usePreferences';
import styles from './Projects.module.css';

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
          {content.items.map((project, index) => (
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

              <ul className={styles.tags}>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className={styles.demoNote}>{content.demoNote}</p>
      </div>
    </section>
  );
};
