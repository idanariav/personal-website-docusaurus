import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import PageHero from '../components/common/PageHero';
import PillButton from '../components/common/PillButton';
import SketchFan from '../components/common/SketchFan';
import LabelHeading from '../components/common/LabelHeading';
import Wave from '../components/common/Wave';
import ServiceCard from '../components/services/ServiceCard';
import { services, contactHref } from '@site/src/data/services';
import { reveal } from '../components/common/reveal';
import styles from './work-with-me.module.css';

const HERO_FAN = [services[2], services[0], services[1]].map((s) => ({ image: s.samples[0], title: s.sampleAlt }));

const STEPS = [
  { label: 'Share', icon: '/art/step-share.svg', body: 'Tell me about your idea, who it is for, and where the visuals will live.' },
  { label: 'Sketch', icon: '/art/step-sketch.svg', body: 'I turn the core of it into rough visual concepts for you to react to.' },
  { label: 'Refine', icon: '/art/step-refine.svg', body: 'We pick a direction together and polish it until it feels right.' },
  { label: 'Deliver', icon: '/art/step-deliver.svg', body: 'You get the final, high-resolution files, ready to use.' },
];

export default function WorkWithMe() {
  const baseUrl = useBaseUrl('/');
  return (
    <Layout
      title="Work with me"
      description="Custom hand-drawn visuals for your ideas, presentations, and books — in the same simple style as my sketches and newsletter."
    >
      <PageHero
        band
        eyebrow="beyond the newsletter"
        title={<>Your ideas,<br /><span className={styles.titleAccent}>drawn simply.</span></>}
        subtitle="The same hand-drawn style as my sketches and newsletter — made for your post, your talk, or your book."
        visual={<SketchFan items={HERO_FAN} className={styles.heroFan} />}
      >
        <PillButton variant="primary" to={contactHref()}>Tell me about your project</PillButton>
      </PageHero>

      <section className={styles.servicesSection}>
        <div {...reveal()}>
          <LabelHeading>What I can draw for you</LabelHeading>
        </div>
        <div className={styles.servicesGrid}>
          {services.map((service, idx) => (
            <div key={service.slug} {...reveal((idx % 2) * 120)}>
              <ServiceCard service={service} index={idx} tilt={idx % 2 === 0 ? -0.4 : 0.4} />
            </div>
          ))}
        </div>
      </section>

      <section className={styles.stepsSection}>
        <div {...reveal()}>
          <LabelHeading tilt={1}>How it works</LabelHeading>
        </div>
        <ol className={styles.steps}>
          {STEPS.map((step, idx) => (
            <li key={step.label} className={styles.step} {...reveal(idx * 120)}>
              <span className={styles.stepNumber} aria-hidden="true">{idx + 1}</span>
              <img src={baseUrl + step.icon.slice(1)} alt="" className={styles.stepIcon} />
              <h3 className={styles.stepLabel}>{step.label}</h3>
              <p className={styles.stepBody}>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <Wave from="var(--paper)" to="var(--aqua)" />
      <section className={styles.ctaSection}>
        <div className="eyebrow">no brief needed</div>
        <h2 className={styles.ctaTitle}>Have an idea that needs a picture?</h2>
        <p className={styles.ctaBody}>
          Tell me a little about it, and we&apos;ll figure out the scope together.
        </p>
        <div className={styles.ctaRow}>
          <PillButton variant="primary" to={contactHref()}>Tell me about your project</PillButton>
          <PillButton variant="secondary" to="/sketches">See more of my sketches</PillButton>
        </div>
      </section>
    </Layout>
  );
}
