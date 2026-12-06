import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { Container } from '@mui/material';
import PageHero from '../components/common/PageHero';
import PillButton from '../components/common/PillButton';
import Wave from '../components/common/Wave';
import { reveal } from '../components/common/reveal';
import styles from './about.module.css';

const pillars = [
  {
    kicker: 'the pen',
    title: 'Visual Notes',
    body: 'I turn complicated ideas into simple, hand-drawn sketches — exploring who we are, peaceful living, and creative life.',
    linkLabel: 'See the sketchbook →',
    linkHref: '/sketches',
    external: false,
    image: '/general/about_pen_sketch.png',
  },
  {
    kicker: 'the inspiration',
    title: "The Idea Sketchbook",
    body: "Each sketch comes from somewhere — a newsletter exploring who we are, peaceful living, and creative life, translating timeless questions into practical insights.",
    linkLabel: 'Read the latest issue →',
    linkHref: '/blog',
    external: false,
    image: '/general/about_code_sketch.png',
  },
  {
    kicker: 'the system',
    title: 'Knowledge Management',
    body: 'Behind the scenes, I build PKM systems to capture, organize, and resurface ideas — the vault where these sketches and essays actually live and connect.',
    linkLabel: 'Explore the Knowledge Vault →',
    linkHref: '/docs/welcome',
    external: false,
    image: '/general/about_system_sketch.png',
  },
];

function PillarCard({ kicker, title, body, linkLabel, linkHref, external, rotate, image }) {
  return (
    <div className={styles.pillarCard} style={{ transform: `rotate(${rotate}deg)` }}>
      <div className={styles.pillarImageWrap}>
        <img src={image} alt={title} className={styles.pillarImage} />
      </div>
      <div className="eyebrow">{kicker}</div>
      <h3 className={styles.pillarTitle}>{title}</h3>
      <p className={styles.pillarBody}>{body}</p>
      {external ? (
        <a href={linkHref} className={styles.pillarLink} target="_blank" rel="noopener noreferrer">
          {linkLabel}
        </a>
      ) : (
        <Link to={linkHref} className={styles.pillarLink}>{linkLabel}</Link>
      )}
    </div>
  );
}

export default function About() {
  return (
    <Layout
      title="About Me"
      description="Learn more about Idan Ariav — data analyst, knowledge management consultant, and author of The Idea Sketchbook."
    >
      <PageHero
        band
        eyebrow="nice to meet you"
        title="I'm Idan."
        subtitle="A curious thinker with a passion for bringing clarity to how we live, think, and act."
        columns="auto 1fr"
        gap="56px"
        reverse
        visual={
          <div className={styles.photoWrap}>
            <img src="/general/profile_photo.jpg" alt="Idan Ariav" className={styles.photo} />
            <div className={`caption ${styles.photoCaption}`}></div>
          </div>
        }
      />

      <section className={styles.pillarsSection}>
        <Container maxWidth="lg">
          <div className={styles.pillarsGrid}>
            {pillars.map((pillar, idx) => (
              <div key={pillar.title} {...reveal(idx * 110)}>
                <PillarCard {...pillar} rotate={idx % 2 === 0 ? -0.5 : 0.6} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Wave from="var(--paper)" to="var(--aqua)" />
      <section className={styles.connectSection}>
        <Container maxWidth="sm">
          <h2 className={styles.connectTitle}>Let&apos;s connect</h2>
          <p className={styles.connectBody}>
            Exploring opportunities, setting up a knowledge system, or just want to talk about ideas — I&apos;d love to hear from you.
          </p>
          <div className={styles.ctaRow}>
            <PillButton variant="primary" to="/contactPage">Get in touch</PillButton>
            <PillButton variant="secondary" to="/blog">Read the newsletter</PillButton>
          </div>
        </Container>
      </section>
    </Layout>
  );
}
