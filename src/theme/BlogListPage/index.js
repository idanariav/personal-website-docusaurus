import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { PageMetadata, HtmlClassNameProvider, ThemeClassNames } from '@docusaurus/theme-common';
import SearchMetadata from '@theme/SearchMetadata';
import BlogListPageStructuredData from '@theme/BlogListPage/StructuredData';
import PageHero from '../../components/common/PageHero';
import { reveal } from '../../components/common/reveal';
import PillButton from '../../components/common/PillButton';
import FullFooter from '../../components/footer/FullFooter';
import LabelHeading from '../../components/common/LabelHeading';
import NewsletterForm from '../../components/newsletter/NewsletterForm';
import styles from '../../components/blog/Blog.module.css';

export default function BlogListPage(props) {
  const { metadata } = props;

  return (
    <HtmlClassNameProvider
      className={`${ThemeClassNames.wrapper.blogPages} ${ThemeClassNames.page.blogListPage}`}
    >
      <PageMetadata title={metadata.blogTitle} description={metadata.blogDescription} />
      <SearchMetadata tag="blog_posts_list" />
      <BlogListPageStructuredData {...props} />
      <Layout noFooter>
        <PageHero
          band
          align="center"
          maxWidth={760}
          icon={<img src={useBaseUrl('/art/newsletter-logo.svg')} alt="The Idea Sketchbook logo" className={styles.heroLogo} />}
          eyebrow="the newsletter"
          title="The Idea Sketchbook"
          subtitle="One idea, one sketch, straight to your inbox — on who we are, peaceful living, and creative life."
        />
        <section className={styles.soonSection} {...reveal()}>
          <div className={styles.soonSign}>
            <span className={styles.soonPin} aria-hidden="true" />
            <LabelHeading tilt={-2} className={styles.soonLabel}>Coming soon</LabelHeading>
            <p className={styles.soonBody}>
              The Idea Sketchbook is getting a fresh start — new essays and sketches, in the style
              I draw and write today. Leave your email and you&apos;ll get the first one.
            </p>
            <NewsletterForm variant="section" className={styles.soonForm} />
          </div>
          <PillButton variant="secondary" to="/sketches">Meanwhile, browse the sketches</PillButton>
        </section>
        <FullFooter />
      </Layout>
    </HtmlClassNameProvider>
  );
}
