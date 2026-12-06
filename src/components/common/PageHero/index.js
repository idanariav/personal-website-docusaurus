import clsx from 'clsx';
import Heading from '@theme/Heading';
import Wave from '../Wave';
import styles from './styles.module.css';

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  align = 'split',
  maxWidth,
  columns = '1.05fr 0.95fr',
  gap = '72px',
  alignItems = 'center',
  reverse = false,
  visual,
  icon,
  band = false,
  decor,
  children,
  className,
}) {
  const isSplit = align === 'split';
  const style = {
    ...(maxWidth ? { maxWidth } : {}),
    ...(isSplit ? { gridTemplateColumns: columns, gap, alignItems } : {}),
  };

  const header = (
    <header
      className={clsx(styles.hero, isSplit ? styles.split : styles.center, className)}
      style={style}
    >
      {isSplit && reverse && visual && <div className={styles.visual}>{visual}</div>}
      <div className={styles.text}>
        {icon && <div className={styles.icon}>{icon}</div>}
        {eyebrow && <div className={clsx('eyebrow', styles.eyebrow)}>{eyebrow}</div>}
        {title && (
          <Heading as="h1" className={styles.title}>
            {title}
          </Heading>
        )}
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {children}
      </div>
      {isSplit && !reverse && visual && <div className={styles.visual}>{visual}</div>}
    </header>
  );

  if (!band) return header;

  // `band`: open the page on the sketch aqua, with an inked wave edge down into the page.
  return (
    <>
      <div className={styles.band}>
        {decor}
        {header}
      </div>
      <Wave from="var(--aqua)" to="var(--paper)" />
    </>
  );
}
