import Link from 'next/link';
import Image from 'next/image';
import Layout from '@/components/Layout';
import { UnifiedSEO } from '@/components/UnifiedSEO';
import { siteConfig } from '@/config/seo';
import projectData from '@/data/completed-projects.json';
import styles from '@/styles/completed-projects.module.css';

type PortfolioProject = (typeof projectData)[number];
const projects = projectData as PortfolioProject[];
const pageDescription = 'Explore how SAMAN POS India transforms client requirements into professionally executed prefabricated spaces.';
const canonical = siteConfig.url + '/completed-projects';

export default function CompletedProjectsPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': canonical + '#webpage',
        url: canonical,
        name: 'COMPLETED PROJECTS',
        description: pageDescription,
        isPartOf: { '@id': siteConfig.url + '/#website' },
      },
      {
        '@type': 'ItemList',
        name: 'Completed Projects',
        itemListElement: projects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: siteConfig.url + '/completed-projects/' + project.slug,
          name: project.name,
          image: siteConfig.url + project.coverImage,
        })),
      },
    ],
  };

  return (
    <Layout>
      <div className={styles.page}>
        <UnifiedSEO
          fallbackTitle="Completed Projects | SAMAN POS India"
          fallbackDescription={pageDescription}
          fallbackCanonical={canonical}
          fallbackOgImage={siteConfig.url + projects[0].coverImage}
          fallbackOgImageWidth={1280}
          fallbackOgImageHeight={720}
          fallbackOgImageType="image/jpeg"
          structuredData={structuredData}
          keywords="completed prefab projects, modular office projects, SAMAN POS India projects"
        />
        <header className={styles.hero}>
          <div className={styles.shell}>
            <p className={styles.eyebrow}>SAMAN POS INDIA</p>
            <h1>COMPLETED PROJECTS</h1>
            <p className={styles.tagline}>From Client Vision to Completed Reality.</p>
            <p className={styles.intro}>{pageDescription}</p>
          </div>
        </header>

        <main className={styles.shell}>
          <section className={styles.content} aria-labelledby="project-list-heading">
            <h2 id="project-list-heading" className={styles.sectionHeading}>Selected Work</h2>
            <div className={styles.grid}>
              {projects.map((project) => (
                <Link
                  key={project.slug}
                  href={'/completed-projects/' + project.slug}
                  className={styles.card}
                  aria-label={project.name + ', ' + project.category + ', ' + project.location}
                >
                  <Image
                    className={styles.cardImage}
                    src={project.coverImage}
                    alt={project.images[0]?.alt || project.name}
                    width={1280}
                    height={720}
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                    loading="lazy"
                  />
                  <div className={styles.cardBody}>
                    <p className={styles.category}>{project.category}</p>
                    <h3 className={styles.cardTitle}>{project.name}</h3>
                    <p className={styles.cardLocation}>{project.location}</p>
                    <p className={styles.cardDate}>Completed {project.completionDate}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className={styles.content} aria-label="Project enquiry">
            <div className={styles.cta}>
              <div>
                <h2>Planning a prefabricated space?</h2>
                <p>Share your requirements with the SAMAN POS India team.</p>
              </div>
              <Link href="/contact" className={styles.ctaLink}>Make an Enquiry</Link>
            </div>
          </section>
        </main>
      </div>
    </Layout>
  );
}
