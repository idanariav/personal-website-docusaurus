import Layout from '@theme/Layout';
import { useThemeConfig } from '@docusaurus/theme-common';
import useBaseUrl from '@docusaurus/useBaseUrl';
import PageHero from '../components/common/PageHero';
import Contact from '../components/contact/Contact';
import styles from './contactPage.module.css';

// Line-drawn glyphs in the sketch style, keyed by the footer's "Elsewhere" labels
const SOCIAL_ICONS = {
  LinkedIn: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M8 10.5v6M8 7.5v.01M12 16.5v-6M12 13c0-1.5 1-2.5 2.3-2.5S16 11.5 16 13v3.5" />
    </>
  ),
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17 7v.01" />
    </>
  ),
  Facebook: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M13 21v-10.5c0-1.4.8-2.2 2.2-2.2h.8M10.5 13h5" />
    </>
  ),
};

const REASONS = [
  'Looking for custom visuals for your ideas, talk, or book',
  'Exploring collaborations or opportunities',
  'Sharing feedback, questions, or just starting a conversation',
];

export default function ContactPage() {
  const { footer } = useThemeConfig();
  const elsewhere = footer?.links?.[1]?.items ?? [];

  return (
    <Layout title="Contact" description="Let's get in touch!">
      <PageHero
        band
        eyebrow={
          <span className={styles.greeting}>
            <img src={useBaseUrl('/art/avatar-waving.svg')} alt="" className={styles.avatar} />
            <span>don&apos;t be a stranger</span>
          </span>
        }
        title="Say hi!"
        columns="0.9fr 1.1fr"
        gap="72px"
        alignItems="start"
        visual={<Contact />}
      >
        <p className={styles.intro}>I read everything that lands in my inbox. Write me if you&apos;re:</p>
        <ul className={styles.reasons}>
          {REASONS.map((reason) => (
            <li key={reason}>
              <span className={`eyebrow ${styles.arrow}`}>→</span>
              <span>{reason}</span>
            </li>
          ))}
        </ul>
        <div className={styles.socials}>
          {elsewhere.map((item) => (
            <a key={item.label} href={item.href} className={styles.socialLink}>
              {SOCIAL_ICONS[item.label] && (
                <svg
                  className={styles.socialIcon}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {SOCIAL_ICONS[item.label]}
                </svg>
              )}
              {item.label}
            </a>
          ))}
        </div>
      </PageHero>
    </Layout>
  );
}
