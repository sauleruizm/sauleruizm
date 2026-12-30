import { useEffect } from 'react';
import { siteContent } from '../../content/site';
import { usePreferences } from '../../hooks/usePreferences';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { Products } from './components/Products';

export const HomePage = () => {
  const { lang } = usePreferences();
  const content = siteContent[lang];

  useEffect(() => {
    document.title = content.meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', content.meta.description);
  }, [content]);

  return (
    <>
      <Hero />
      <Products />
      <About />
      <Contact />
    </>
  );
};
