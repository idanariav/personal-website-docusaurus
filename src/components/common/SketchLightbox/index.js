import { useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Full-size view of one sketch, drawn as a spiral-bound sketchbook.
 * Moving between sketches turns the page: "next" flips the current page up over the rings,
 * "previous" brings the earlier page back down onto the stack.
 * Controlled: the parent owns `index` (null = closed) and passes `onNavigate(newIndex)` / `onClose()`.
 * `subscribeHref` points at the page's newsletter form (an in-page anchor).
 */
export default function SketchLightbox({ items, index, onNavigate, onClose, subscribeHref = '#subscribe' }) {
  const { withBaseUrl } = useBaseUrlUtils();
  const closeRef = useRef(null);
  const touchX = useRef(null);
  const pendingDir = useRef(null);
  const shownIndex = useRef(null);
  const [turn, setTurn] = useState(null); // { fromIndex, dir, id } while a page is turning
  const isOpen = index !== null && index !== undefined;
  const item = isOpen ? items[index] : null;
  const count = items.length;

  const go = (delta) => {
    pendingDir.current = delta > 0 ? 'next' : 'prev';
    onNavigate((index + delta + count) % count);
  };

  // Start a page turn whenever the shown sketch changes while open.
  useEffect(() => {
    if (!isOpen) {
      shownIndex.current = null;
      setTurn(null);
      return;
    }
    const from = shownIndex.current;
    shownIndex.current = index;
    const dir = pendingDir.current ?? 'next';
    pendingDir.current = null;
    if (from === null || from === index || prefersReducedMotion()) return;
    setTurn({ fromIndex: from, dir, id: Date.now() });
  }, [isOpen, index]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previouslyFocused = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, index]);

  if (!isOpen) return null;

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  // While turning "next", the old page lies on top and lifts away; while turning "prev",
  // the old page stays underneath and the new one falls onto it.
  const from = turn ? items[turn.fromIndex] : null;
  const basePage = turn?.dir === 'prev' ? from : item;
  const turningPage = turn ? (turn.dir === 'next' ? from : item) : null;

  const page = (sketch) => (
    <img src={withBaseUrl(sketch.image)} alt={sketch.title} className={styles.image} draggable="false" />
  );

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button ref={closeRef} type="button" className={styles.close} onClick={onClose} aria-label="Close">
        ×
      </button>
      <button type="button" className={`${styles.nav} ${styles.prev}`} onClick={() => go(-1)} aria-label="Previous sketch">
        ←
      </button>

      <figure className={styles.figure}>
        <div className={styles.book}>
          <div className={styles.page}>{page(basePage)}</div>
          {turningPage && (
            <div
              key={turn.id}
              className={`${styles.page} ${styles.turning} ${turn.dir === 'next' ? styles.turnAway : styles.turnBack}`}
              onAnimationEnd={(e) => e.target === e.currentTarget && setTurn(null)}
              aria-hidden="true"
            >
              <div className={styles.front}>{page(turningPage)}</div>
              <div className={styles.back} />
            </div>
          )}
        </div>
        <figcaption className={styles.caption} key={index}>
          <span className={styles.title}>{item.title}</span>
          {item.idea && <span className={styles.idea}>{item.idea}</span>}
          <span className={styles.actions}>
            {item.link && (
              <Link to={item.link} className={styles.secondaryLink}>
                Read the full idea →
              </Link>
            )}
            <a href={subscribeHref} className={styles.subscribeLink} onClick={onClose}>
              Get the next sketch in your inbox →
            </a>
          </span>
          <span className={styles.counter}>
            {index + 1} / {count}
          </span>
        </figcaption>
      </figure>

      <button type="button" className={`${styles.nav} ${styles.next}`} onClick={() => go(1)} aria-label="Next sketch">
        →
      </button>
    </div>
  );
}
