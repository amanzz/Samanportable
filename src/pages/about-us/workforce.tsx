import Link from 'next/link';
import Layout from '@/components/Layout';
import { UnifiedSEO } from '@/components/UnifiedSEO';
import { Breadcrumb, Section } from '@/components/ds';
import { dsCssVariables } from '@/components/ds/tokens';
import { dsFontVariables } from '@/components/ds/fonts';
import { BrandFilm } from '@/components/about-us/BrandFilm';
import { ConceptFilm } from '@/components/about-us/ConceptFilm';
import { ContractorPartnerCard } from '@/components/about-us/PeopleCards';
import { pageSEO, siteConfig } from '@/config/seo';
import { brandFilms } from '@/lib/directorBrandingMedia';
import { directorBrandingConceptFilms } from '@/lib/directorBrandingConceptFilms';
import { contractorPartners, directorProfilePath, leadershipPath } from '@/lib/directorBrandingData';
import { getContractorWorkforceSchema } from '@/lib/directorBrandingSchema';
import { ArrowRight, Home, MapPin, Wrench } from 'lucide-react';

const weldingPartners = contractorPartners.filter((partner) => partner.trade === 'Welding');
const paintingPartners = contractorPartners.filter((partner) => partner.trade === 'Painting');
const locations = Array.from(new Set(contractorPartners.map((partner) => partner.location)));
export default function WorkforcePage() {
  return (
    <Layout>
      <UnifiedSEO
        fallbackTitle={pageSEO.workforce.title}
        fallbackDescription={pageSEO.workforce.description}
        fallbackCanonical={pageSEO.workforce.canonical}
        fallbackOgImage={siteConfig.ogImage}
        fallbackOgDescription={pageSEO.workforce.description}
        fallbackTwitterDescription={pageSEO.workforce.description}
        keywords={pageSEO.workforce.keywords}
        author={siteConfig.author}
        publisher={siteConfig.publisher}
        structuredData={getContractorWorkforceSchema()}
      />
      <div data-ds-root="" className={[dsFontVariables, 'min-h-full bg-[var(--ds-background)] text-[var(--ds-text-primary)]'].join(' ')}>
        <style dangerouslySetInnerHTML={{ __html: '[data-ds-root]{' + dsCssVariables() + 'font-family:var(--ds-text-body-family);color:var(--ds-text-primary);font-size:var(--ds-text-body-size);line-height:var(--ds-text-body-lh);}' }} />
        <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8"><Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'About Us', href: '/about-us' }, { label: 'Workforce & Contractors' }]} emitJsonLd={false} /></div>

        <header className="relative mt-4 overflow-hidden bg-[var(--ds-surface-alt)]">
          <div className="mx-auto grid w-full min-w-0 max-w-7xl grid-cols-1 gap-8 px-4 py-9 sm:px-6 sm:py-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-14 lg:px-8 lg:py-16">
            <div className="order-1 min-w-0">
              <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--ds-color-leaf)]"><span className="h-px w-8 bg-[var(--ds-color-leaf)]" />People · trades · project support</p>
              <h1 className="mt-5 max-w-2xl text-[2.65rem] font-black leading-[0.98] tracking-[-0.045em] text-[var(--ds-color-forest)] sm:text-6xl lg:text-[4.5rem]">The people<br />behind the work.</h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-[var(--ds-text-secondary)] sm:text-lg sm:leading-8">Meet the painting and welding partners working exclusively with SAMAN POS India, with each profile showing its location and stated crew capacity.</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="#contractor-partners" className="inline-flex min-h-12 items-center gap-2 bg-[var(--ds-color-forest)] px-5 py-3 text-sm font-bold text-white transition hover:bg-[var(--ds-color-leaf-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ds-color-forest)]">Browse the partners <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                <Link href={leadershipPath} className="inline-flex min-h-12 items-center gap-2 border border-[var(--ds-border-strong)] px-5 py-3 text-sm font-bold text-[var(--ds-color-forest)] transition hover:bg-white">Company leadership <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
              <div className="mt-8 grid max-w-lg grid-cols-3 border-y border-[var(--ds-border-strong)] py-4">
                <div><p className="text-2xl font-black text-[var(--ds-color-forest)]">{contractorPartners.length}</p><p className="mt-1 text-[10px] uppercase tracking-[0.1em] text-[var(--ds-text-secondary)] sm:text-xs">profiles</p></div>
                <div className="border-l border-[var(--ds-border-strong)] pl-4"><p className="text-2xl font-black text-[var(--ds-color-forest)]">{new Set(contractorPartners.map((partner) => partner.trade)).size}</p><p className="mt-1 text-[10px] uppercase tracking-[0.1em] text-[var(--ds-text-secondary)] sm:text-xs">trades</p></div>
                <div className="border-l border-[var(--ds-border-strong)] pl-4"><p className="text-2xl font-black text-[var(--ds-color-forest)]">{locations.length}</p><p className="mt-1 text-[10px] uppercase tracking-[0.1em] text-[var(--ds-text-secondary)] sm:text-xs">locations</p></div>
              </div>
            </div>
            <div className="order-2 min-w-0"><BrandFilm film={brandFilms.workforce} placement="hero" /><p className="mt-3 text-[10px] leading-5 text-[var(--ds-text-secondary)] sm:text-xs">Partner profiles below show each person’s trade, location and stated crew capacity.</p></div>
          </div>
        </header>

        <Section id="overview" className="scroll-mt-24" eyebrow="A clear team structure" heading="Company roles and contractor partners" sub="Explore company leadership and dedicated trade partners in separate sections, with roles and capabilities easy to find.">
          <div className="grid grid-cols-1 gap-8 border-t border-[var(--ds-border-strong)] pt-6 lg:grid-cols-2 lg:gap-12">
            <article className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[var(--ds-surface-alt)] text-[var(--ds-color-forest)]"><Wrench className="h-5 w-5" aria-hidden="true" /></span><div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ds-color-leaf)]">Contractor partners</p><h2 className="mt-2 text-xl font-extrabold text-[var(--ds-color-forest)]">Trade, location and stated crew capacity</h2><p className="mt-2 max-w-xl text-sm leading-6 text-[var(--ds-text-secondary)]">The profiles below list painting and welding partners, with the location and crew-capacity range provided to the company.</p><div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">{locations.map((location) => <span key={location} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ds-text-secondary)]"><MapPin className="h-3.5 w-3.5 text-[var(--ds-color-leaf)]" aria-hidden="true" />{location}</span>)}</div></div></article>
            <article className="flex gap-4 border-t border-[var(--ds-border)] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"><span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[var(--ds-surface-alt)] text-[var(--ds-color-forest)]"><Home className="h-5 w-5" aria-hidden="true" /></span><div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ds-color-leaf)]">Project accommodation</p><h2 className="mt-2 text-xl font-extrabold text-[var(--ds-color-forest)]">Support for contractor teams</h2><p className="mt-2 max-w-xl text-sm leading-6 text-[var(--ds-text-secondary)]">SAMAN POS India provides accommodation for its contractor partners and the people working with them during company project assignments.</p></div></article>
          </div>
        </Section>

        <Section id="contractor-partners" className="scroll-mt-24" eyebrow="Trade partner directory" heading="Meet the people supporting project work" sub="Browse the partner profiles by trade, location and stated crew capacity." background="mist">
          <div className="mb-8 flex flex-wrap gap-2 border-b border-[var(--ds-border-strong)] pb-5"><a href="#welding" className="inline-flex min-h-10 items-center gap-2 border border-[var(--ds-border-strong)] bg-white px-4 text-xs font-bold text-[var(--ds-color-forest)]"><Wrench className="h-3.5 w-3.5" aria-hidden="true" />Welding <span className="text-[var(--ds-text-secondary)]">{weldingPartners.length}</span></a><a href="#painting" className="inline-flex min-h-10 items-center gap-2 border border-[var(--ds-border-strong)] bg-white px-4 text-xs font-bold text-[var(--ds-color-forest)]"><Wrench className="h-3.5 w-3.5" aria-hidden="true" />Painting <span className="text-[var(--ds-text-secondary)]">{paintingPartners.length}</span></a></div>
          <div className="space-y-12">
            <div id="welding" className="scroll-mt-28">
              <div className="mb-5 flex items-end justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[var(--ds-color-leaf)]">01 / Fabrication and site trade</p><h3 className="mt-2 text-2xl font-extrabold text-[var(--ds-color-forest)]">Welding partners</h3></div><span className="text-xs font-semibold text-[var(--ds-text-secondary)]">{weldingPartners.length} profiles</span></div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{weldingPartners.map((partner) => <ContractorPartnerCard key={partner.slug} partner={partner} />)}</div>
            </div>
            <div id="painting" className="scroll-mt-28">
              <div className="mb-5 flex items-end justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[var(--ds-color-leaf)]">02 / Surface finishing</p><h3 className="mt-2 text-2xl font-extrabold text-[var(--ds-color-forest)]">Painting partners</h3></div><span className="text-xs font-semibold text-[var(--ds-text-secondary)]">{paintingPartners.length} profiles</span></div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{paintingPartners.map((partner) => <ContractorPartnerCard key={partner.slug} partner={partner} />)}</div>
            </div>
          </div>
        </Section>

        <Section id="project-context" className="scroll-mt-24" eyebrow="Project concept" heading="Plan the spaces around people and daily routines" sub="Explore an accommodation concept that brings shared spaces, services and everyday movement together for project teams.">
          <ConceptFilm film={directorBrandingConceptFilms.workforce} />
        </Section>

        <Section id="accommodation" className="scroll-mt-24" eyebrow="Workforce support" heading="Accommodation for contractor teams" sub="A practical part of supporting people assigned to SAMAN POS India project work." background="forest">
          <div className="grid gap-8 lg:grid-cols-[auto_1fr_auto] lg:items-center"><span className="flex h-14 w-14 items-center justify-center border border-white/25 text-white"><Home className="h-7 w-7" aria-hidden="true" /></span><div><h3 className="text-xl font-extrabold text-white sm:text-2xl">Space to rest between project days.</h3><p className="mt-3 max-w-3xl text-sm leading-6 text-white/80 sm:text-base">SAMAN POS India provides accommodation for all listed contractor partners and the people working with them during company project assignments. Individual availability and mobilization details can be discussed with the company team.</p></div><Link href="/contact" className="inline-flex min-h-11 items-center gap-2 bg-white px-5 py-3 text-sm font-bold text-[var(--ds-color-forest)]">Discuss a project <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div>
        </Section>

        <section className="bg-[var(--ds-surface-alt)] px-4 py-10 sm:px-6 lg:px-8"><div className="mx-auto flex max-w-7xl flex-col gap-5 border-t border-[var(--ds-border-strong)] pt-6 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--ds-color-leaf)]">Continue exploring</p><h2 className="mt-2 text-2xl font-extrabold text-[var(--ds-color-forest)]">Meet company leadership.</h2></div><Link href={leadershipPath} className="inline-flex min-h-11 items-center gap-2 bg-[var(--ds-color-forest)] px-5 py-3 text-sm font-bold text-white">Leadership &amp; team <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div></section>
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8"><Link href={directorProfilePath} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--ds-color-forest)] underline underline-offset-4">Read Md Monazir Alam’s profile <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div>
      </div>
    </Layout>
  );
}
