import { useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import PageHero from '../components/common/PageHero';
import Doodles from '../components/common/Doodles';
import SketchFan from '../components/common/SketchFan';
import SketchStrip from '../components/common/SketchStrip';
import SketchLightbox from '../components/common/SketchLightbox';
import LabelHeading from '../components/common/LabelHeading';
import Wave from '../components/common/Wave';
import NewsletterForm from '../components/newsletter/NewsletterForm';
import FullFooter from '../components/footer/FullFooter';
import PillButton from '../components/common/PillButton';
import ServiceCard from '../components/services/ServiceCard';
import { services } from '@site/src/data/services';
import { reveal } from '../components/common/reveal';
import { sketches as sketchData } from '@site/src/data/sketches';
import styles from './index.module.css';

const bySketchTitle = (title) => sketchData.find((s) => s.title === title);
const HERO_FAN = ['A Rich Mind', 'Naming Gives Power', 'Sunk Cost'].map(bySketchTitle);
const STRIP_COUNT = 12;

// Motifs from the sketches, floating in the free space around the hero (positions are % of the band)
const HERO_DOODLES = [
  { src: '/art/lightbulb.svg', top: '9%', left: '45.5%', size: 62, rotate: -12, duration: 6.5 },
  { src: '/art/pencil.svg', bottom: '13%', left: '47%', size: 92, rotate: 28, duration: 8, delay: -2 },
  { src: '/art/diamond.svg', top: '12%', right: '3.5%', size: 40, rotate: 10, duration: 5.5, delay: -1 },
  { src: '/art/newsletter-logo.svg', bottom: '9%', right: '9%', size: 70, rotate: -8, duration: 7.5, delay: -3.5 },
];

function HomepageHero() {
  return (
    <PageHero
      band
      decor={<Doodles items={HERO_DOODLES} />}
      className={styles.hero}
      eyebrow={
        <span className={styles.greeting}>
          <img src={useBaseUrl('/general/profile_photo.jpg')} alt="Idan Ariav" className={styles.avatar} />
          <span>Hi, I&apos;m Idan — I draw ideas</span>
        </span>
      }
      title={<>Big ideas,<br /><span className={styles.titleAccent}>drawn simply.</span></>}
      subtitle={
        <>
          Sketches on who we are, peaceful living, and creative life.
        </>
      }
      visual={<SketchFan items={HERO_FAN} className={styles.heroFan} />}
    >
      <NewsletterForm variant="hero" />
      <div className={styles.finePrint}>
        Get <strong>The Idea Sketchbook</strong>, my newsletter: one idea, one sketch, straight to your inbox.{' '}
        <Link to="/blog" className={styles.finePrintLink}>Read past issues →</Link>
      </div>
    </PageHero>
  );
}

function FavoritesBand() {
  const featured = sketchData.slice(0, STRIP_COUNT);
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <section className={styles.sketchbookSection}>
      <div className={styles.sketchbookHeader} {...reveal()}>
        <LabelHeading>Some of my favorites</LabelHeading>
        <Link to="/sketches" className={styles.seeAllLink}>See all visuals →</Link>
      </div>
      <div {...reveal(120)}>
        <SketchStrip items={featured} onOpen={setOpenIndex} />
      </div>
      <SketchLightbox
        items={featured}
        index={openIndex}
        onNavigate={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    </section>
  );
}

function DistillBand() {
  return (
    <section id="subscribe" className={styles.distillBand}>
      <div className={styles.distillInner} {...reveal()}>
        <div className={styles.distillArt}>
          <img
            src={useBaseUrl('/general/distill-funnel.webp')}
            alt="A funnel full of rough ideas, with a single blue diamond falling out of the bottom"
            className={styles.funnel}
            loading="lazy"
          />
          {/* The diamond is its own layer so it can float under the spout and catch the light */}
          <span className={styles.gemSlot} aria-hidden="true">
            <img src={useBaseUrl('/general/gem.png')} alt="" className={styles.gem} />
            <span className={`${styles.sparkle} ${styles.sparkleA}`} />
            <span className={`${styles.sparkle} ${styles.sparkleB}`} />
            <span className={`${styles.sparkle} ${styles.sparkleC}`} />
          </span>
        </div>
        <div className={styles.distillText}>
          <div className="eyebrow">how every issue is made</div>
          <LabelHeading tilt={1}>The Idea Sketchbook</LabelHeading>
          <p className={styles.distillBody}>
            Lots of rough ideas go in. I read, wrestle with them, and keep squeezing until one
            clear thought is left — then I draw it.
          </p>
          <p className={styles.distillBody}>
            <strong>One idea, one sketch, straight to your inbox.</strong>
          </p>
          <NewsletterForm variant="section" buttonLabel="Send me the next one" className={styles.distillForm} />
          <Link to="/blog" className={styles.finePrintLink}>Read past issues →</Link>
        </div>
      </div>
    </section>
  );
}

function ServicesBand() {
  return (
    <section className={styles.servicesSection}>
      <div className={styles.sketchbookHeader} {...reveal()}>
        <div>
          <div className="eyebrow">beyond the newsletter</div>
          <LabelHeading>I can draw your ideas, too</LabelHeading>
        </div>
      </div>
      <div className={styles.servicesGrid}>
        {services.map((service, idx) => (
          <div key={service.slug} {...reveal(idx * 90)}>
            <ServiceCard service={service} index={idx} compact tilt={idx % 2 === 0 ? -0.6 : 0.6} />
          </div>
        ))}
      </div>
      <div className={styles.servicesCta} {...reveal(200)}>
        <PillButton variant="primary" to="/work-with-me">See how we can work together</PillButton>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout
      title="Idan Ariav"
      description="Big ideas, drawn simply. Hand-drawn sketches on who we are, peaceful living, and creative life — plus The Idea Sketchbook, a newsletter with one idea and one sketch per issue."
      noFooter
    >
      <HomepageHero />
      <FavoritesBand />
      <Wave from="var(--paper)" to="var(--sketch-bg)" />
      <DistillBand />
      <Wave from="var(--sketch-bg)" to="var(--paper)" />
      <ServicesBand />
      <FullFooter id={null} />
    </Layout>
  );
}
