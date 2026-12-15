import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import SketchFan from '../common/SketchFan';
import { contactHref } from '@site/src/data/services';
import styles from './ServiceCard.module.css';

// The page peeking out under each card, one palette colour per service.
const PAGE_COLORS = ['var(--aqua-400)', 'var(--sun)', 'var(--accent-bright)', 'var(--aqua-500)'];

/**
 * One illustration service, drawn as the top page of a small stack; on hover it lifts and tilts. `compact` (homepage) shows the sample and the one-liner;
 * the full card (/work-with-me) adds the description, "good for" tags, and an enquiry link.
 */
export default function ServiceCard({ service, compact = false, tilt = 0, index = 0 }) {
  const { withBaseUrl } = useBaseUrlUtils();
  const { slug, title, short, body, goodFor, samples, sampleAlt, art: serviceArt, artAlt } = service;

  const isFan = !serviceArt && samples.length > 1;
  const art = serviceArt ? (
    <img src={withBaseUrl(serviceArt)} alt={artAlt} className={styles.sample} loading="lazy" />
  ) : samples.length > 1 ? (
    <SketchFan items={samples.map((image) => ({ image, title: sampleAlt }))} className={styles.fan} />
  ) : (
    <img src={withBaseUrl(samples[0])} alt={sampleAlt} className={styles.sample} loading="lazy" />
  );

  return (
    <div
      className={clsx(styles.stack, compact && styles.compact)}
      style={{
        '--tilt': `${tilt}deg`,
        '--hover-tilt': `${index % 2 === 0 ? -2.5 : 2.5}deg`,
        '--page': PAGE_COLORS[index % PAGE_COLORS.length],
      }}
    >
      <article className={styles.card}>
        <div className={clsx(styles.art, !isFan && styles.artBleed)}>{art}</div>
        <div className={styles.text}>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.body}>{compact ? short : body}</p>
          {!compact && (
            <>
              <ul className={styles.tags} aria-label="Good for">
                {goodFor.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <Link to={contactHref(slug)} className={styles.link}>
                Tell me about yours →
              </Link>
            </>
          )}
        </div>
      </article>
    </div>
  );
}
