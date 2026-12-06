import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { PageMetadata, HtmlClassNameProvider, ThemeClassNames } from '@docusaurus/theme-common';
import SearchMetadata from '@theme/SearchMetadata';
import BlogListPageStructuredData from '@theme/BlogListPage/StructuredData';
import PageHero from '../../components/common/PageHero';
import Doodles from '../../components/common/Doodles';
import { reveal } from '../../components/common/reveal';
import PillButton from '../../components/common/PillButton';
import FullFooter from '../../components/footer/FullFooter';
import FeaturedIssue from '../../components/blog/FeaturedIssue';
import IssueRowList from '../../components/blog/IssueRowList';
import styles from '../../components/blog/Blog.module.css';

// Motifs floating either side of the centred hero (positions are % of the band)
const HERO_DOODLES = [
  { src: '/art/lightbulb.svg', top: '16%', left: '14%', size: 64, rotate: -12, duration: 6.5 },
  { src: '/art/pencil.svg', bottom: '18%', left: '17%', size: 96, rotate: 30, duration: 8, delay: -2 },
  { src: '/art/diamond.svg', top: '22%', right: '15%', size: 42, rotate: 10, duration: 5.5, delay: -1 },
  { src: '/art/avatar-waving.svg', bottom: '14%', right: '13%', size: 104, rotate: 4, duration: 7.5, delay: -3.5 },
];

export default function BlogListPage(props) {
  const { items, metadata } = props;
  const isFirstPage = metadata.page === 1;
  const [featured, ...rest] = items;
  const listItems = isFirstPage && featured ? rest : items;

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
          decor={<Doodles items={HERO_DOODLES} />}
          icon={<img src={useBaseUrl('/art/newsletter-logo.svg')} alt="The Idea Sketchbook logo" className={styles.heroLogo} />}
          eyebrow="the newsletter archive"
          title="The Idea Sketchbook"
          subtitle="Short essays on who we are, peaceful living, and creative life — each with a sketch. Read a few, then get the next one in your inbox."
        />
        {isFirstPage && featured && (
          <div {...reveal()}>
            <FeaturedIssue item={featured} />
          </div>
        )}
        <IssueRowList items={listItems} />
        {metadata.nextPage && (
          <div className={styles.paginationRow}>
            <PillButton variant="secondary" to={metadata.nextPage}>Browse all issues</PillButton>
          </div>
        )}
        <FullFooter />
      </Layout>
    </HtmlClassNameProvider>
  );
}
