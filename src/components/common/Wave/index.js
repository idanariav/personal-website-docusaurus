import clsx from 'clsx';
import styles from './styles.module.css';

// A loose, hand-drawn horizon. The stroke stays a pen-width line however wide the screen is.
const EDGE = 'M0,34 C120,18 210,44 340,30 S560,12 700,28 S930,46 1060,26 S1300,14 1440,30';

/** Inked edge between two colour bands: `from` is the band above, `to` the band below. */
export default function Wave({ from, to, className }) {
  return (
    <div className={clsx(styles.wave, className)} style={{ background: from }} aria-hidden="true">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
        <path d={`${EDGE} L1440,60 L0,60 Z`} fill={to} />
        <path d={EDGE} fill="none" stroke="var(--ink)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
