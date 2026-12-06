import Link from 'next/link';
import Image from 'next/image';
import Layout from '@/components/Layout';
import { UnifiedSEO } from '@/components/UnifiedSEO';
import { Breadcrumb, Section } from '@/components/ds';
import { dsCssVariables } from '@/components/ds/tokens';
import { dsFontVariables } from '@/components/ds/fonts';
import { ConceptFilm } from '@/components/about-us/ConceptFilm';
import { pageSEO, siteConfig } from '@/config/seo';
import { directorProfileFacts, directorProfilePath, leadershipPath, workforcePath } from '@/lib/directorBrandingData';
import { getDirectorProfileSchema } from '@/lib/directorBrandingSchema';
import { directorBrandingConceptFilms } from '@/lib/directorBrandingConceptFilms';
import { ArrowRight, Building2, MoveUpRight } from 'lucide-react';

const conceptImages = [
  {
    title: 'Modular office exterior',
    src: '/images/director-branding/concepts/modular-office-exterior-concept.webp',
    alt: 'Concept visualization of a contemporary modular office exterior with panel cladding and shaded entry',
    caption: 'Generated concept visualization · not a completed SAMAN project',
  },
  {
    title: 'Modular office interior',
    src: '/images/director-branding/concepts/modular-office-interior-concept.webp',
    alt: 'Concept visualization of a modular office interior with meeting space, work desk and insulated wall panels',
    caption: 'Generated concept visualization · not a completed SAMAN project',
  },
];

export default function MdMonazirAlamPage() {
  return (
    <Layout>
      <UnifiedSEO
        fallbackTitle={pageSEO.mdMonazirAlam.title}
        fallbackDescription={pageSEO.mdMonazirAlam.description}
        fallbackCanonical={pageSEO.mdMonazirAlam.canonical}
        fallbackOgImage={siteConfig.ogImage}
        fallbackOgDescription={pageSEO.mdMonazirAlam.description}
        fallbackTwitterDescription={pageSEO.mdMonazirAlam.description}
        keywords={pageSEO.mdMonazirAlam.keywords}
        author={siteConfig.author}
        publisher={siteConfig.publisher}
        structuredData={getDirectorProfileSchema()}
      />
      <div data-ds-root="" className={[dsFontVariables, 'min-h-full bg-[var(--ds-background)] text-[var(--ds-text-primary)]'].join(' ')}>
        <style dangerouslySetInnerHTML={{ __html: '[data-ds-root]{' + dsCssVariables() + 'font-family:var(--ds-text-body-family);color:var(--ds-text-primary);font-size:var(--ds-text-body-size);line-height:var(--ds-text-body-lh);}' }} />
        <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8"><Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'About Us', href: '/about-us' }, { label: 'Leadership', href: leadershipPath }, { label: directorProfileFacts.name }]} emitJsonLd={false} /></div>

        <header className="relative mt-4 overflow-hidden bg-[#112c22] text-white">
          <div className="pointer-events-none absolute -right-28 -top-20 h-[520px] w-[520px] rounded-full border border-white/[0.08]" aria-hidden="true" />
          <div className="relative mx-auto grid grid-cols-1 max-w-7xl gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16 lg:px-8 lg:py-16">
            <div className="order-2 min-w-0 lg:order-1">
              <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.23em] text-[var(--ds-color-focus)] sm:text-[11px]"><span className="h-px w-8 bg-[var(--ds-color-focus)]" />First Director profile · SAMAN POS India</p>
              <h1 className="mt-5 max-w-3xl text-[2.8rem] font-black leading-[0.95] tracking-[-0.055em] sm:text-6xl lg:text-[5.2rem]">Md Monazir<br className="hidden sm:block" /> Alam</h1>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-white/70 sm:text-sm">First Director <span className="mx-2 text-[var(--ds-color-focus)]">/</span> SAMAN POS India Pvt. Ltd.</p>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">A considered introduction to Md Monazir Alam’s confirmed role and the company behind SAMAN’s portable and modular spaces.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="#profile" className="inline-flex min-h-12 items-center gap-2 bg-white px-5 py-3 text-sm font-bold text-[var(--ds-color-forest)] transition hover:bg-[var(--ds-surface-alt)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Explore the profile <MoveUpRight className="h-4 w-4" aria-hidden="true" /></Link>
                <Link href={leadershipPath} className="inline-flex min-h-12 items-center gap-2 border border-white/35 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10">Meet the leadership <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/20 pt-5 text-xs font-semibold text-white/70 sm:text-sm">
                <span className="inline-flex items-center gap-2"><Building2 className="h-4 w-4 text-[var(--ds-color-focus)]" aria-hidden="true" />SAMAN POS India Pvt. Ltd.</span>
                <Link href={workforcePath} className="inline-flex items-center gap-2 text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">Meet the workforce <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
            </div>
            <figure className="order-1 relative mx-auto w-full max-w-[520px] border border-white/15 bg-[#0b2119] p-2 lg:order-2 lg:mx-0 lg:justify-self-end sm:p-3">
              <div className="relative aspect-[4/5] overflow-hidden bg-[var(--ds-color-mist)]">
                <Image src={directorProfileFacts.imagePath} alt="Portrait of Md Monazir Alam, First Director of SAMAN POS India Pvt. Ltd." fill priority sizes="(max-width: 1024px) 88vw, 520px" className="object-cover object-center" />
                <span className="absolute left-4 top-4 border border-white/30 bg-[#10281f]/85 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.17em] text-white backdrop-blur-sm">First Director · SAMAN POS India</span>
              </div>
              <figcaption className="flex items-center justify-between gap-3 border-t border-white/15 bg-[#0b2119] px-4 py-4 sm:px-5"><span className="text-sm font-bold">Md Monazir Alam</span><span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-white/60 sm:text-[10px]">First Director · SAMAN POS India</span></figcaption>
            </figure>
          </div>
        </header>

        <Section id="profile" className="scroll-mt-24" eyebrow="The company behind the profile" heading="A role connected to practical spaces" sub="SAMAN POS India works in portable cabins, container offices and prefabricated structures for business and project requirements.">
          <div className="grid grid-cols-1 items-stretch gap-9 border-t border-[var(--ds-border-strong)] pt-7 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <figure className="mx-auto flex h-full w-full max-w-[280px] flex-col overflow-hidden border border-[var(--ds-border-strong)] bg-[#0b2119] shadow-[0_18px_48px_rgba(16,40,31,0.12)] lg:mx-0">
              <video className="aspect-[9/16] w-full shrink-0 bg-black object-contain" controls preload="metadata" playsInline poster="/images/director-branding/concepts/peb-v15-portrait-poster.webp" aria-label="Pre-Engineered Building concept video, from site planning through factory preparation and delivery">
                <source src="/videos/director-branding/01_PEB_V15_9x16_90s.mp4" type="video/mp4" />
                Your browser does not support HTML video.
              </video>
              <figcaption className="flex flex-1 flex-col justify-center border-t border-white/15 px-4 py-4 text-white">
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--ds-color-focus)]">Pre-Engineered Building concept · 90 seconds</p>
                <p className="mt-2 text-sm font-extrabold leading-5">From site planning to an engineered workspace</p>
                <p className="mt-2 text-xs leading-5 text-white/70">An illustrative concept exploring site flow, engineered planning and factory preparation for a PEB project.</p>
                <p className="mt-3 text-[10px] font-semibold leading-4 text-white/55">Design concept for discussion · final specifications depend on the project brief.</p>
              </figcaption>
            </figure>
            <div className="max-w-3xl space-y-5 text-[var(--ds-text-secondary)] sm:text-lg sm:leading-8">
              <h2 className="text-2xl font-black leading-tight tracking-[-0.03em] text-[var(--ds-color-forest)] sm:text-3xl">Md Monazir Alam is the First Director of SAMAN POS India Pvt. Ltd.</h2>
              <h3 className="text-lg font-extrabold leading-snug tracking-[-0.02em] text-[var(--ds-color-leaf-dark)] sm:text-xl">Md Monazir Alam: Leadership Behind SAMAN POS India’s Modular Spaces</h3>
              <p>His confirmed role gives clients a direct introduction to the leadership and company behind SAMAN POS India’s modular building solutions.</p>
              <p>SAMAN POS India presents portable cabins, container offices and prefabricated structures for business and project-site needs. The most useful starting point for any enquiry is the requirement itself: the purpose of the space, its intended location, the layout needed and the details that should be confirmed before a decision.</p>
              <p>A clear project brief helps clients and the SAMAN team discuss access, dimensions, utilities, delivery conditions and finish preferences before finalizing a design. Sharing these details early makes the first conversation more focused and useful.</p>
              <p>For PEB and modular projects, practical decisions begin with the site: intended use, available access, movement, utilities and the kind of work the space must support. Gathering these details helps frame a productive conversation with the SAMAN team.</p>
              <p>From offices and workspaces to project-site facilities, the right configuration depends on operating needs and site conditions. Clients can use this profile as a starting point, then share their site and layout requirements with SAMAN POS India.</p>
            </div>
          </div>
        </Section>

        <Section id="company-work" className="scroll-mt-24" eyebrow="Spatial concepts" heading="Thoughtful spaces, designed around their use" sub="A pair of illustrative modular office concepts created for this profile. These are design visualizations, not photographs of completed SAMAN POS India projects." background="mist">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
            {conceptImages.map((image, index) => <figure key={image.title} className={'group min-w-0 overflow-hidden border border-[var(--ds-border)] bg-white ' + (index === 0 ? 'lg:col-span-7' : 'lg:col-span-5')}>
              <div className="relative aspect-[16/10] overflow-hidden bg-[var(--ds-surface-alt)]">
                <Image src={image.src} alt={image.alt} fill sizes={index === 0 ? '(max-width: 1024px) 100vw, 780px' : '(max-width: 1024px) 100vw, 560px'} className="object-cover transition duration-700 group-hover:scale-[1.025]" />
                <span className="absolute left-4 top-4 bg-white/95 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.15em] text-[var(--ds-color-forest)]">Design concept</span>
              </div>
              <figcaption className="flex flex-col gap-1 border-t border-[var(--ds-border)] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <span className="text-sm font-extrabold text-[var(--ds-color-forest)]">{image.title}</span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[var(--ds-text-secondary)]">{image.caption}</span>
              </figcaption>
            </figure>)}
          </div>
          <p className="mt-4 max-w-4xl text-xs leading-5 text-[var(--ds-text-secondary)]">These visuals are generated design illustrations for inspiration. Final dimensions, materials, finishes and configuration depend on the project brief and must be confirmed with SAMAN POS India.</p>
          <div className="mt-8"><ConceptFilm film={directorBrandingConceptFilms.director} /></div>
        </Section>

        <Section eyebrow="A useful project brief" heading="Start with the way the space will work" sub="A clear brief helps clients and the company discuss a solution in practical terms.">
          <div className="grid grid-cols-1 gap-px border border-[var(--ds-border-strong)] bg-[var(--ds-border-strong)] sm:grid-cols-2 xl:grid-cols-4">
            {[
              ['01', 'Purpose', 'What work or activity should the space support?'],
              ['02', 'Site', 'Where will it be placed, and what access conditions matter?'],
              ['03', 'Layout', 'Which rooms, openings or work zones are needed?'],
              ['04', 'Finish', 'What comfort, service and finish details should be discussed?'],
            ].map(([number, title, text]) => <article key={number} className="min-h-[190px] bg-white p-5 sm:p-6"><span className="text-xs font-black tracking-[0.17em] text-[var(--ds-color-leaf)]">{number}</span><h3 className="mt-7 text-lg font-extrabold text-[var(--ds-color-forest)]">{title}</h3><p className="mt-2 text-sm leading-6 text-[var(--ds-text-secondary)]">{text}</p></article>)}
          </div>
        </Section>

        <section className="bg-[var(--ds-color-forest)] px-4 py-11 text-white sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 border-t border-white/20 pt-7 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--ds-color-focus)]">Continue exploring</p><h2 className="mt-3 max-w-2xl text-2xl font-extrabold leading-tight sm:text-3xl">Meet the people and structure behind SAMAN.</h2></div>
            <div className="flex flex-wrap gap-3"><Link href={leadershipPath} className="inline-flex min-h-11 items-center gap-2 bg-white px-5 py-3 text-sm font-bold text-[var(--ds-color-forest)]">Leadership &amp; team <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link><Link href={workforcePath} className="inline-flex min-h-11 items-center gap-2 border border-white/40 px-5 py-3 text-sm font-bold text-white">Contractor partners <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div>
          </div>
        </section>
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8"><Link href="/about-us" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--ds-color-forest)] underline underline-offset-4">Return to About Us <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div>
      </div>
    </Layout>
  );
}
