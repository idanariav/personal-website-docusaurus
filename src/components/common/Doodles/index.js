import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

/**
 * Small motifs that float around a section, behind its content (decoration only).
 * `items`: [{ src, top|bottom, left|right, size (px height), rotate (deg), duration (s), delay (s) }].
 * Hidden on narrow screens, where there is no free space around the content.
 */
export default function Doodles({ items }) {
  const { withBaseUrl } = useBaseUrlUtils();
  return (
    <div className={styles.layer} aria-hidden="true">
      {items.map(({ src, size, rotate = 0, duration = 7, delay = 0, ...pos }) => (
        <img
          key={src}
          src={withBaseUrl(src)}
          alt=""
          className={styles.doodle}
          style={{
            ...pos,
            height: size,
            '--rot': `${rotate}deg`,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  );
}
