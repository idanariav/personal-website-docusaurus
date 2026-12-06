import clsx from 'clsx';
import sketch from './sketch';
import styles from './styles.module.css';

/**
 * The "Ideation system" drawing, inline so its parts can move: the hammer strikes the pencil,
 * the chips fly off the rock of ideas, and the uncovered gem catches the light.
 * Inline (not an <img>) so the labels use the site's Architects Daughter font.
 */
export default function IdeationSketch({ className, label }) {
  return (
    <div
      className={clsx(styles.sketch, className)}
      role="img"
      aria-label={label}
      dangerouslySetInnerHTML={{ __html: sketch }}
    />
  );
}
