import { useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import PageHero from '../components/common/PageHero';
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
import { sketches as sketchData } from '@site/src/data/sketches';
import styles from './index.module.css';

const bySketchTitle = (title) => sketchData.find((s) => s.title === title);
const HERO_FAN = ['A Rich Mind', 'Naming Gives Power', 'Sunk Cost'].map(bySketchTitle);
const STRIP_COUNT = 12;

function HomepageHero() {
  return (
    <PageHero
      band
      eyebrow="Hi, I'm Idan — I draw ideas"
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
        Get <strong>Philosopher&apos;s Code</strong>, my newsletter: one idea, one sketch, straight to your inbox.{' '}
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
      <div className={styles.sketchbookHeader}>
        <LabelHeading>Some of my favorites</LabelHeading>
        <Link to="/sketches" className={styles.seeAllLink}>See all visuals →</Link>
      </div>
      <SketchStrip items={featured} onOpen={setOpenIndex} />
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
      <div className={styles.distillInner}>
        <img
          src={useBaseUrl('/general/distill-funnel.webp')}
          alt="A funnel full of rough ideas, with a single blue diamond falling out of the bottom"
          className={styles.distillArt}
          loading="lazy"
        />
        <div className={styles.distillText}>
          <div className="eyebrow">how every issue is made</div>
          <LabelHeading tilt={1}>Philosopher&apos;s Code</LabelHeading>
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
      <div className={styles.sketchbookHeader}>
        <div>
          <div className="eyebrow">beyond the newsletter</div>
          <LabelHeading>I can draw your ideas, too</LabelHeading>
        </div>
      </div>
      <div className={styles.servicesGrid}>
        {services.map((service, idx) => (
          <ServiceCard key={service.slug} service={service} compact tilt={idx % 2 === 0 ? -0.6 : 0.6} />
        ))}
      </div>
      <div className={styles.servicesCta}>
        <PillButton variant="primary" to="/work-with-me">See how we can work together</PillButton>
      </div>
    </section>
  );
}

function AboutStrip() {
  return (
    <section className={styles.aboutStrip}>
      <img src={useBaseUrl('/general/profile_photo.jpg')} alt="Idan Ariav" className={styles.aboutPhoto} />
      <div>
        <h2 className={styles.aboutTitle}>A curious person with a pen</h2>
        <p className={styles.aboutBody}>
          I turn complicated ideas into simple visuals — to spark new ways of thinking about
          life&apos;s challenges.
        </p>
        <div className={styles.aboutLinks}>
          <Link to="/about" className={styles.aboutLink}>More about me →</Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout
      title="Idan Ariav"
      description="Big ideas, drawn simply. Hand-drawn sketches on who we are, peaceful living, and creative life — plus Philosopher's Code, a newsletter with one idea and one sketch per issue."
      noFooter
    >
      <HomepageHero />
      <FavoritesBand />
      <Wave from="var(--paper)" to="var(--sketch-bg)" />
      <DistillBand />
      <Wave from="var(--sketch-bg)" to="var(--paper)" />
      <ServicesBand />
      <AboutStrip />
      <FullFooter id={null} />
    </Layout>
  );
}
