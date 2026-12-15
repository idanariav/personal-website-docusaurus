import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { useThemeConfig } from '@docusaurus/theme-common';
import NewsletterForm from '../newsletter/NewsletterForm';
import Wave from '../common/Wave';
import styles from './FullFooter.module.css';

/**
 * `id` is the in-page subscribe anchor; pass null when the page has its own subscribe section.
 * `waveFrom` is the colour of the section just above, so the footer's wave starts from it.
 */
export default function FullFooter({ id = 'subscribe', waveFrom = 'var(--paper)' }) {
  const { footer } = useThemeConfig();
  const logoSrc = useBaseUrl('/art/newsletter-logo.svg');
  if (!footer) return null;

  const [exploreGroup, elsewhereGroup] = footer.links;

  return (
    <>
      <Wave from={waveFrom} to="var(--footer-bg)" />
      <footer id={id ?? undefined} className={styles.footer}>
        <div className={styles.inner}>
          <div className={styles.columns}>
            <div className={styles.about}>
              <div className={styles.wordmark}>
                <img src={logoSrc} alt="" className={styles.logo} />
                The Idea Sketchbook
              </div>
              <p className={styles.tagline}>One idea, one sketch, straight to your inbox.</p>
              <NewsletterForm variant="footer" />
            </div>
            <div className={styles.group}>
              <span className={styles.groupTitle}>{exploreGroup?.title}</span>
              {exploreGroup?.items.map((item) => (
                <Link key={item.label} to={item.to} className={styles.link}>
                  {item.label}
                </Link>
              ))}
            </div>
            <div className={styles.group}>
              <span className={styles.groupTitle}>{elsewhereGroup?.title}</span>
              {elsewhereGroup?.items.map((item) => (
                <a key={item.label} href={item.href} className={styles.link}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div className={styles.bottomRow}>
            <span className={styles.copyright}>{footer.copyright}</span>
            <span className={styles.signoff}>every sketch here is drawn by hand — by me</span>
          </div>
        </div>
      </footer>
    </>
  );
}
