import clsx from 'clsx';
import sketch from './sketch';
import styles from './styles.module.css';

/**
 * The "Distilling" drawing, inline so its parts can move: the hammer drives the chisel until the
 * rock of an idea cracks, and the rock under the arrow splits open into an amethyst geode.
 * Inline (not an <img>) so the labels use the site's Architects Daughter font.
 */
export default function GeodeSketch({ className, label }) {
  return (
    <div
      className={clsx(styles.sketch, className)}
      role="img"
      aria-label={label}
      dangerouslySetInnerHTML={{ __html: sketch }}
    />
  );
}
