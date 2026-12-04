import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import SketchFan from '../common/SketchFan';
import { contactHref } from '@site/src/data/services';
import styles from './ServiceCard.module.css';

/**
 * One illustration service. `compact` (homepage) shows the sample and the one-liner;
 * the full card (/work-with-me) adds the description, "good for" tags, and an enquiry link.
 */
export default function ServiceCard({ service, compact = false, tilt = 0 }) {
  const { withBaseUrl } = useBaseUrlUtils();
  const { slug, title, short, body, goodFor, samples, sampleAlt } = service;

  const art =
    samples.length > 1 ? (
      <SketchFan items={samples.map((image) => ({ image, title: sampleAlt }))} className={styles.fan} />
    ) : (
      <img src={withBaseUrl(samples[0])} alt={sampleAlt} className={styles.sample} loading="lazy" />
    );

  return (
    <article className={clsx(styles.card, compact && styles.compact)} style={{ '--tilt': `${tilt}deg` }}>
      <div className={styles.art}>{art}</div>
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
  );
}
