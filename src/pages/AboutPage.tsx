import React from 'react';
import { Link } from 'react-router-dom';
import { ABOUT_COPY, HERO_STACK_IMAGES, SITE_CONFIG } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { Layout } from '../components/Layout';
import styles from './AboutPage.module.css';

export const AboutPage: React.FC = () => {
  usePageMeta(`About — ${SITE_CONFIG.fullName}`, ABOUT_COPY.lead);
  const portrait = HERO_STACK_IMAGES[0];
  if (!portrait) return null;
  return <Layout>
    <section className={styles.page} aria-labelledby="about-title">
      <Link className={styles.back} to="/">← Back home</Link>
      <div className={styles.grid}>
        <div className={styles.portrait}><img src={portrait.imageSrc} alt={portrait.alt} loading="eager" decoding="async" /></div>
        <article className={styles.copy}>
          <p className={styles.eyebrow}>About ▪</p>
          <h1 id="about-title">{ABOUT_COPY.headline}<span>▪</span></h1>
          <p className={styles.lead}>{ABOUT_COPY.lead}</p>
          <div className={styles.body}>{ABOUT_COPY.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
          <Link className={styles.cta} to="/#contact">Let’s build <span aria-hidden="true">▪</span></Link>
        </article>
      </div>
    </section>
  </Layout>;
};
