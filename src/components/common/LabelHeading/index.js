import clsx from 'clsx';
import styles from './styles.module.css';

/** Section title drawn like the grey title boxes in the sketches ("Learning", "Capture", "Distill"). */
export default function LabelHeading({ as: Tag = 'h2', tilt = -1.5, className, children }) {
  return (
    <Tag className={clsx(styles.label, className)} style={{ '--tilt': `${tilt}deg` }}>
      {children}
    </Tag>
  );
}
