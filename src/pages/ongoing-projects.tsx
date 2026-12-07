import Layout from '@/components/Layout';
import { UnifiedSEO } from '@/components/UnifiedSEO';
import { siteConfig } from '@/config/seo';
import styles from '@/styles/completed-projects.module.css';

export default function OngoingProjectsPage() {
  return (
    <Layout>
      <div className={styles.page}>
        <UnifiedSEO
          fallbackTitle="Ongoing Projects | SAMAN POS India"
          fallbackDescription="Ongoing project information will be added after it is approved for publication."
          fallbackCanonical={siteConfig.url + '/ongoing-projects'}
          noindex
        />
        <main className={styles.shell + ' ' + styles.placeholder}>
          <p className={styles.eyebrow}>SAMAN POS INDIA</p>
          <h1>ONGOING PROJECTS</h1>
          <p>Ongoing project information will be added after it is approved for publication.</p>
        </main>
      </div>
    </Layout>
  );
}
