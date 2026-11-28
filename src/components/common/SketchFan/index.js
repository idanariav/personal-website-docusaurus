import clsx from 'clsx';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

/** Three sketches dealt out like cards on a desk. `items` = [{ image, title }] — the middle one sits on top. */
export default function SketchFan({ items, className }) {
  const { withBaseUrl } = useBaseUrlUtils();
  const [left, center, right] = items;
  const card = (item, pos) => (
    <div className={clsx(styles.card, styles[pos])}>
      <img src={withBaseUrl(item.image)} alt={item.title} loading={pos === 'center' ? 'eager' : 'lazy'} />
    </div>
  );
  return (
    <div className={clsx(styles.fan, className)}>
      {card(left, 'left')}
      {card(right, 'right')}
      {card(center, 'center')}
    </div>
  );
}
