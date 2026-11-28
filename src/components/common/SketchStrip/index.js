import { useState } from 'react';
import clsx from 'clsx';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

/**
 * A slow, endless row of sketches, like flipping through a sketchbook.
 * The list is rendered twice so the loop is seamless; the copy is hidden from assistive tech.
 * Pauses on hover/focus and via the toggle; with reduced motion it becomes a plain scrollable row.
 */
export default function SketchStrip({ items, onOpen }) {
  const { withBaseUrl } = useBaseUrlUtils();
  const [paused, setPaused] = useState(false);

  const row = (copy) =>
    items.map((item, idx) => (
      <li key={`${copy}-${item.title}`} className={styles.item} aria-hidden={copy ? 'true' : undefined}>
        <button
          type="button"
          className={styles.card}
          style={{ '--tilt': `${[-2, 1.5, -1, 2, -1.5][idx % 5]}deg` }}
          onClick={() => onOpen(idx)}
          tabIndex={copy ? -1 : undefined}
          aria-label={`View ${item.title}`}
        >
          <img src={withBaseUrl(item.image)} alt={item.title} loading="lazy" />
          <span className={clsx('caption', styles.caption)}>{item.title}</span>
        </button>
      </li>
    ));

  return (
    <div className={clsx(styles.strip, paused && styles.paused)}>
      <ul className={styles.track}>
        {row(0)}
        {row(1)}
      </ul>
      <button
        type="button"
        className={styles.toggle}
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Play sketch strip' : 'Pause sketch strip'}
      >
        {paused ? '▶' : '❚❚'}
      </button>
    </div>
  );
}
