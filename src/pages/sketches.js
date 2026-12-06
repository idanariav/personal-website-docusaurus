import { useEffect, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Heading from '@theme/Heading';
import SketchFan from '../components/common/SketchFan';
import Wave from '../components/common/Wave';
import SketchFrame from '../components/common/SketchFrame';
import SketchLightbox from '../components/common/SketchLightbox';
import NewsletterForm from '../components/newsletter/NewsletterForm';
import { sketches as sketchData } from '@site/src/data/sketches';
import { reveal } from '../components/common/reveal';
import styles from './sketches.module.css';

const BANNER_FAN = ['Mattering', 'Momentum', 'Always Be a Kid'].map((t) => sketchData.find((s) => s.title === t));

const slugify = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Each open sketch gets its own shareable URL (/sketches#group-think).
function setHash(index) {
  const hash = index === null ? '' : `#${slugify(sketchData[index].title)}`;
  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${hash}`);
}

function SketchGallery() {
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    const slug = window.location.hash.slice(1);
    const idx = sketchData.findIndex((s) => slugify(s.title) === slug);
    if (idx >= 0) setOpenIndex(idx);
  }, []);

  const open = (idx) => {
    setOpenIndex(idx);
    setHash(idx);
  };
  const close = () => {
    setOpenIndex(null);
    setHash(null);
  };

  return (
    <section className={styles.gallerySection}>
      <div className={styles.grid}>
        {sketchData.map((sketch, idx) => (
          <div key={sketch.title} {...reveal((idx % 3) * 90)}>
            <SketchFrame
              src={useBaseUrl(sketch.image)}
              alt={sketch.title}
              caption={sketch.title}
              onClick={() => open(idx)}
              rotate={idx % 2 === 0 ? -0.7 : 0.7}
            />
          </div>
        ))}
      </div>
      <SketchLightbox items={sketchData} index={openIndex} onNavigate={open} onClose={close} />
    </section>
  );
}

function ClosingSection() {
  return (
    <section id="subscribe" className={styles.closingSection}>
      <div className={styles.closingInner}>
        <img src={useBaseUrl('/art/newsletter-logo.svg')} alt="The Idea Sketchbook logo" className={styles.closingLogo} />
        <p className={styles.closingBlurb}>
          I&apos;m Idan — I like turning complicated ideas into simple visuals that spark new ways
          of thinking. If one of these made you pause or smile, there&apos;s more in{' '}
          <strong>The Idea Sketchbook</strong>, my newsletter: one idea, one sketch, straight to your inbox.
        </p>
        <NewsletterForm variant="section" className={styles.closingForm} />
        <Link to="/blog" className={styles.pastIssues}>Read past issues →</Link>
        <p className={styles.commission}>
          Want a sketch like these for your own idea, talk, or book?{' '}
          <Link to="/work-with-me" className={styles.commissionLink}>Let&apos;s work together →</Link>
        </p>
      </div>
    </section>
  );
}

export default function Sketches() {
  return (
    <Layout
      title="Visual Notes"
      description="Life's big questions, answered with a pen — sketches about who we are, peaceful living, and creative life."
    >
      <header className={styles.banner}>
        <div className={styles.bannerText}>
          <Heading as="h1" className={styles.bannerTitle}>Visual Notes</Heading>
          <p className={styles.bannerSubtitle}>
            Life&apos;s big questions, answered with a pen — sketches about who we are, peaceful living, and creative life.
          </p>
          <div className={styles.heroHint}>Tap any sketch to see it up close</div>
        </div>
        <SketchFan items={BANNER_FAN} className={styles.bannerFan} />
      </header>
      <SketchGallery />
      <Wave from="var(--paper)" to="var(--aqua)" />
      <ClosingSection />
    </Layout>
  );
}
