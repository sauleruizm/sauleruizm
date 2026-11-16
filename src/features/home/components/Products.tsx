import { siteContent } from '../../../content/site';
import { usePreferences } from '../../../hooks/usePreferences';
import styles from './Products.module.css';

export const Products = () => {
  const { lang } = usePreferences();
  const content = siteContent[lang].products;

  return (
    <section className={styles.section} id="productos" aria-labelledby="products-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{content.eyebrow}</p>
          <div className={styles.headingRow}>
            <h2 className={styles.title} id="products-title">
              {content.title}
            </h2>
            <p className={styles.intro}>{content.intro}</p>
          </div>
        </header>

        <div className={styles.grid}>
          {content.items.map((product) => (
            <article
              className={`${styles.card} ${product.featured ? styles.featured : ''}`}
              key={product.name}
            >
              <div className={styles.cardTop}>
                <h3 className={styles.name}>{product.name}</h3>
                <span className={styles.status}>{product.status}</span>
              </div>

              <p className={styles.tagline}>{product.tagline}</p>
              <p className={styles.description}>{product.description}</p>

              <p className={styles.price}>{product.price}</p>

              <ul className={styles.features}>
                {product.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <a className={styles.cta} href="#contacto">
                {content.cta}
                <svg
                  width="14"
                  height="14"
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
            </article>
          ))}
        </div>

        <p className={styles.demoNote}>{content.demoNote}</p>
      </div>
    </section>
  );
};
