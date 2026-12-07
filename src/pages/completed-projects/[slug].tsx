import { useEffect, useState } from 'react';
import type { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '@/components/Layout';
import { UnifiedSEO } from '@/components/UnifiedSEO';
import { siteConfig } from '@/config/seo';
import projectData from '@/data/completed-projects.json';
import styles from '@/styles/completed-projects.module.css';

type PortfolioProject = (typeof projectData)[number];

interface ProjectPageProps {
  project: PortfolioProject;
  relatedProjects: PortfolioProject[];
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: projectData.map((project) => ({ params: { slug: project.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<ProjectPageProps> = async ({ params }) => {
  const project = projectData.find((item) => item.slug === params?.slug);
  if (!project) return { notFound: true };
  return {
    props: {
      project,
      relatedProjects: projectData.filter((item) => item.slug !== project.slug).slice(0, 3),
    },
  };
};

export default function CompletedProjectDetail({ project, relatedProjects }: ProjectPageProps) {
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const canonical = siteConfig.url + '/completed-projects/' + project.slug;
  const selectedImage = activeImage === null ? null : project.images[activeImage];

  useEffect(() => {
    if (activeImage === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveImage(null);
      if (event.key === 'ArrowRight') setActiveImage((current) => current === null ? 0 : (current + 1) % project.images.length);
      if (event.key === 'ArrowLeft') setActiveImage((current) => current === null ? project.images.length - 1 : (current - 1 + project.images.length) % project.images.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeImage, project.images.length]);

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': canonical + '#project',
        url: canonical,
        name: project.name,
        description: project.overview,
        creator: { '@type': 'Organization', name: 'SAMAN POS India Private Limited' },
        image: project.images.map((image) => siteConfig.url + image.src),
        video: {
          '@type': 'VideoObject',
          name: project.name + ' | Completed Project Video',
          description: project.overview,
          thumbnailUrl: siteConfig.url + project.coverImage,
          contentUrl: siteConfig.url + project.video,
          uploadDate: project.videoUploadDate,
          duration: 'PT1M58S',
          inLanguage: 'en',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
          { '@type': 'ListItem', position: 2, name: 'Completed Projects', item: siteConfig.url + '/completed-projects' },
          { '@type': 'ListItem', position: 3, name: project.name, item: canonical },
        ],
      },
    ],
  };

  return (
    <Layout>
      <div className={styles.page}>
        <UnifiedSEO
          fallbackTitle={project.name + ' | Completed Project | SAMAN POS India'}
          fallbackDescription={project.overview}
          fallbackCanonical={canonical}
          fallbackOgImage={siteConfig.url + project.coverImage}
          fallbackOgImageWidth={1280}
          fallbackOgImageHeight={720}
          fallbackOgImageType="image/jpeg"
          structuredData={structuredData}
          keywords={[project.name, project.clientName, project.category, project.location, 'completed ' + project.category.toLowerCase(), 'SAMAN POS India'].filter(Boolean).join(', ')}
        />
        <header className={styles.detailHero}>
          <div className={styles.shell}>
            <p className={styles.breadcrumb}>
              <Link href="/completed-projects">Completed Projects</Link> / {project.name}
            </p>
            <h1 className={styles.detailTitle}>{project.name}</h1>
            <p className={styles.overview}>{project.overview}</p>
            <div className={styles.detailCover}>
              <Image
                className={styles.detailCoverImage}
                src={project.coverImage}
                alt={project.images[0]?.alt || ''}
                fill
                sizes="(max-width: 900px) 100vw, 76rem"
                priority
              />
            </div>
            <dl className={styles.facts}>
              <div className={styles.fact}>
                <dt>Project type</dt>
                <dd>{project.category}</dd>
              </div>
              <div className={styles.fact}>
                <dt>Client</dt>
                <dd>{project.clientName}</dd>
                {project.clientNameApproval !== 'APPROVED' && (
                  <small className={styles.reviewFlag}>Client display approval pending</small>
                )}
              </div>
              <div className={styles.fact}>
                <dt>Location</dt>
                <dd>{project.location}</dd>
              </div>
              <div className={styles.fact}>
                <dt>Completion</dt>
                <dd>{project.completionDate}</dd>
              </div>
              {project.projectRepresentative && (
                <div className={styles.fact}>
                  <dt>Project representative</dt>
                  <dd>{project.projectRepresentative}</dd>
                </div>
              )}
            </dl>
          </div>
        </header>

        <main className={styles.shell}>
          <section className={styles.block} aria-labelledby="project-video-heading">
            <h2 id="project-video-heading" className={styles.sectionHeading}>Project Video</h2>
            <video className={styles.video} controls playsInline preload="metadata" poster={project.coverImage} aria-label={project.name + ' completed project video'}>
              <source src={project.video} type="video/mp4" />
              <track kind="captions" src={project.captions.english} srcLang="en" label="English" default />
            </video>
            <div className={styles.cta}>
              <div>
                <p className={styles.category}>RELATED PRODUCT</p>
                <h3 className={styles.cardTitle}>{project.relatedProductName}</h3>
                <p>Explore product details and options for your next project.</p>
              </div>
              <Link href={project.relatedProductHref} className={styles.ctaLink}>View product range</Link>
            </div>
          </section>

          <section className={styles.block} aria-labelledby="project-gallery-heading">
            <h2 id="project-gallery-heading" className={styles.sectionHeading}>Project Gallery</h2>
            <div className={styles.gallery}>
              {project.images.map((image, index) => (
                <button
                  className={styles.galleryButton}
                  type="button"
                  key={image.src}
                  onClick={() => setActiveImage(index)}
                  aria-label={'Open image ' + (index + 1) + ' of ' + project.images.length + ': ' + image.alt}
                >
                  <span className={styles.galleryFrame}>
                    <Image
                      className={styles.galleryImage}
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 600px) 50vw, (max-width: 900px) 33vw, 25vw"
                      loading="lazy"
                    />
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className={styles.block} aria-labelledby="project-story-heading">
            <h2 id="project-story-heading" className={styles.sectionHeading}>About This Project</h2>
            <div className={styles.projectStory}>
              {project.projectDescription.split(/\n\n+/).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section className={styles.block} aria-labelledby="additional-3d-views-heading">
            <h2 id="additional-3d-views-heading" className={styles.sectionHeading}>Additional 3D Views</h2>
            <p className={styles.galleryDisclosure}>{project.illustrativeDisclosure}</p>
            <div className={styles.gallery}>
              {project.illustrativeImages.map((image) => (
                <figure className={styles.conceptTile} key={image.src}>
                  <span className={styles.galleryFrame}>
                    <Image
                      className={styles.galleryImage}
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 600px) 50vw, (max-width: 900px) 33vw, 25vw"
                      loading="lazy"
                    />

                  </span>
                </figure>
              ))}
            </div>
          </section>

          <section className={styles.block} aria-label="Project enquiry">
            <div className={styles.cta}>
              <div>
                <h2>Discuss a similar project</h2>
                <p>Contact SAMAN POS India to start an enquiry.</p>
              </div>
              <Link href="/contact" className={styles.ctaLink}>Make an Enquiry</Link>
            </div>
          </section>

          <section className={styles.block} aria-labelledby="related-projects-heading">
            <h2 id="related-projects-heading" className={styles.sectionHeading}>More Completed Projects</h2>
            <div className={styles.grid}>
              {relatedProjects.map((related) => (
                <Link key={related.slug} href={'/completed-projects/' + related.slug} className={styles.card}>
                  <Image
                    className={styles.cardImage}
                    src={related.coverImage}
                    alt={related.images[0]?.alt || related.name}
                    width={1280}
                    height={720}
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                    loading="lazy"
                  />
                  <div className={styles.cardBody}>
                    <p className={styles.category}>{related.category}</p>
                    <h3 className={styles.cardTitle}>{related.name}</h3>
                    <p className={styles.cardLocation}>{related.location}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </main>

        {selectedImage && (
          <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label="Project image viewer" onClick={() => setActiveImage(null)}>
            <button className={styles.lightboxClose} type="button" aria-label="Close image viewer" onClick={() => setActiveImage(null)}>×</button>
            <button
              className={styles.lightboxArrow + ' ' + styles.lightboxPrevious}
              type="button"
              aria-label="Previous image"
              onClick={(event) => {
                event.stopPropagation();
                setActiveImage((activeImage! - 1 + project.images.length) % project.images.length);
              }}
            >
              ‹
            </button>
            <div className={styles.lightboxImageFrame} onClick={(event) => event.stopPropagation()}>
              <Image
                className={styles.lightboxImage}
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                sizes="90vw"
              />
            </div>
            <button
              className={styles.lightboxArrow + ' ' + styles.lightboxNext}
              type="button"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation();
                setActiveImage((activeImage! + 1) % project.images.length);
              }}
            >
              ›
            </button>
            <p className={styles.lightboxCaption}>{selectedImage.alt}</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
