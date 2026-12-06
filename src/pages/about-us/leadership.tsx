import Link from 'next/link';
import Layout from '@/components/Layout';
import { UnifiedSEO } from '@/components/UnifiedSEO';
import { Breadcrumb, Section } from '@/components/ds';
import { dsCssVariables } from '@/components/ds/tokens';
import { dsFontVariables } from '@/components/ds/fonts';
import { BrandFilm } from '@/components/about-us/BrandFilm';
import { LeadershipProfileCard } from '@/components/about-us/LeadershipProfileCard';
import { pageSEO, siteConfig } from '@/config/seo';
import { brandFilms, leadershipTeamFilm } from '@/lib/directorBrandingMedia';
import { businessDevelopmentConsultant, directorProfilePath, directors, teamMembers, workforcePath } from '@/lib/directorBrandingData';
import { leadershipProfileDescriptions } from '@/lib/directorBrandingProfiles';
import { getLeadershipPageSchema } from '@/lib/directorBrandingSchema';
import { ArrowDown, ArrowRight, Compass } from 'lucide-react';

export default function LeadershipPage() {
  return (
    <Layout>
      <UnifiedSEO
        fallbackTitle={pageSEO.leadership.title}
        fallbackDescription={pageSEO.leadership.description}
        fallbackCanonical={pageSEO.leadership.canonical}
        fallbackOgImage={siteConfig.ogImage}
        fallbackOgDescription={pageSEO.leadership.description}
        fallbackTwitterDescription={pageSEO.leadership.description}
        keywords={pageSEO.leadership.keywords}
        author={siteConfig.author}
        publisher={siteConfig.publisher}
        structuredData={getLeadershipPageSchema()}
      />
      <div data-ds-root="" className={[dsFontVariables, 'min-h-full bg-[var(--ds-background)] text-[var(--ds-text-primary)]'].join(' ')}>
        <style dangerouslySetInnerHTML={{ __html: '[data-ds-root]{' + dsCssVariables() + 'font-family:var(--ds-text-body-family);color:var(--ds-text-primary);font-size:var(--ds-text-body-size);line-height:var(--ds-text-body-lh);}' }} />
        <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8"><Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'About Us', href: '/about-us' }, { label: 'Leadership & Team' }]} emitJsonLd={false} /></div>

        <header className="relative mt-4 overflow-hidden bg-[var(--ds-color-forest)] text-white">
          <div className="pointer-events-none absolute -right-24 -top-28 h-[430px] w-[430px] rounded-full border border-white/10" aria-hidden="true" />
          <div className="relative mx-auto grid grid-cols-1 max-w-7xl gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-12 lg:px-8 lg:py-16">
            <div className="max-w-3xl">
              <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--ds-color-focus)]"><span className="h-px w-8 bg-[var(--ds-color-focus)]" />People · roles · responsibility</p>
              <h1 className="mt-5 max-w-3xl text-[2.7rem] font-black leading-[0.96] tracking-[-0.05em] sm:text-6xl lg:text-[5rem]">Leadership<br />with purpose.</h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">Meet Md Monazir Alam and Gulnaz Shaikh, the two directors presented by SAMAN POS India, followed by Business Development Consultant Md Manzar Alam and the wider company team.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="#company-leadership" className="inline-flex min-h-12 items-center gap-2 bg-white px-5 py-3 text-sm font-bold text-[var(--ds-color-forest)] transition hover:bg-[var(--ds-surface-alt)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Explore the leadership <ArrowDown className="h-4 w-4" aria-hidden="true" /></Link>
                <Link href={workforcePath} className="inline-flex min-h-12 items-center gap-2 border border-white/35 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10">Meet contractor partners <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="min-w-0">
              <BrandFilm film={brandFilms.leadership} placement="hero" />
              <div className="mt-4 grid grid-cols-3 border-y border-white/20">
                <div className="py-3 pr-2"><span className="block text-3xl font-black tracking-tight text-white">{directors.length.toString().padStart(2, '0')}</span><span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.12em] text-white/65">Directors</span></div>
                <div className="border-l border-white/20 px-3 py-3"><span className="block text-3xl font-black tracking-tight text-white">01</span><span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.1em] text-white/65">Consultant</span></div>
                <div className="border-l border-white/20 py-3 pl-3"><span className="block text-3xl font-black tracking-tight text-white">{teamMembers.length.toString().padStart(2, '0')}</span><span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.1em] text-white/65">Team</span></div>
              </div>
            </div>
          </div>
        </header>

        <Section id="company-leadership" className="scroll-mt-24" eyebrow="01 / Directors" heading="Two directors, one company direction" sub="Meet the two directors presented by SAMAN POS India Pvt. Ltd., with equal space and matching portrait proportions.">
          <p className="mb-6 max-w-3xl text-sm leading-6 text-[var(--ds-text-secondary)]">Meet Md Monazir Alam, First Director, and Gulnaz Shaikh, Second Director, with their roles presented side by side as SAMAN POS India’s company leadership.</p>
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">{directors.map((person) => <LeadershipProfileCard key={person.slug} person={person} description={leadershipProfileDescriptions[person.slug]} />)}</div>
          <div className="mt-7 flex justify-center"><Link href={directorProfilePath} className="inline-flex min-h-11 items-center gap-2 border-b-2 border-[var(--ds-color-leaf)] px-1 text-sm font-bold text-[var(--ds-color-forest)]">Explore Md Monazir Alam’s profile <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div>
        </Section>

        <Section id="business-development" className="scroll-mt-24" eyebrow="02 / Business development" heading="Md Manzar Alam · Business Development Consultant" sub="A dedicated profile section for the business development role, between the directors and the company team." background="mist">
          <div className="grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
            <div className="mx-auto w-full max-w-md lg:mx-0"><LeadershipProfileCard person={businessDevelopmentConsultant} description={leadershipProfileDescriptions[businessDevelopmentConsultant.slug]} /></div>
            <div className="border-t border-[var(--ds-border-strong)] pt-5 sm:pt-7">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ds-color-leaf)]">From requirement to conversation</p>
              <h3 className="mt-3 max-w-2xl text-3xl font-black leading-tight tracking-[-0.035em] text-[var(--ds-color-forest)] sm:text-4xl">Business development starts by understanding the space a client needs.</h3>
              <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--ds-text-secondary)]">For portable cabins, container offices and prefabricated structures, early discussions can cover the intended use, site conditions, approximate layout and the information needed to shape a clear proposal. This is the context of the Business Development Consultant role; the page avoids claims about individual project results or career history.</p>
              <ul className="mt-7 grid gap-3 border-t border-[var(--ds-border)] pt-5 sm:grid-cols-3">
                <li className="text-sm font-semibold leading-6 text-[var(--ds-color-forest)]">Understand the intended use</li>
                <li className="text-sm font-semibold leading-6 text-[var(--ds-color-forest)]">Clarify site and layout needs</li>
                <li className="text-sm font-semibold leading-6 text-[var(--ds-color-forest)]">Set practical next steps</li>
              </ul>
            </div>
          </div>
        </Section>

        <Section id="company-team" className="scroll-mt-24" eyebrow="03 / Company team" heading="The people across the work" sub="Explore the team’s management, account and procurement roles across the Bangalore and Greater Noida branches.">
          <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 xl:grid-cols-3">{teamMembers.map((person) => <LeadershipProfileCard key={person.slug} person={person} description={leadershipProfileDescriptions[person.slug]} />)}</div>
        </Section>

        <Section eyebrow="04 / Roles and delivery" heading="A clear hierarchy from leadership to project work" sub="The motion-led profile film maps the directors, business development role, company team and contractor trades. Each person is highlighted as their designation and role are narrated." background="mist">
          <BrandFilm film={leadershipTeamFilm} placement="section" />
        </Section>

        <Section eyebrow="Company direction" heading="The direction we work toward" sub="SAMAN POS India’s published mission and vision describe the company’s priorities." background="forest">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.5fr_1.5fr] lg:items-start">
            <div className="max-w-xs"><Compass className="h-9 w-9 text-[var(--ds-color-focus)]" aria-hidden="true" /><p className="mt-5 text-sm leading-6 text-white/75">A shared direction links the company, its teams and its modular construction work.</p></div>
            <div className="grid gap-8 sm:grid-cols-2">
              <article className="border-t border-white/25 pt-4"><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ds-color-focus)]">Our mission</p><p className="mt-3 text-base leading-7 text-white/90">To design and deliver sustainable, cost-effective, and technology-driven portable construction solutions that help businesses grow and adapt as their sites and teams change.</p></article>
              <article className="border-t border-white/25 pt-4"><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ds-color-focus)]">Our vision</p><p className="mt-3 text-base leading-7 text-white/90">To be India’s leading force in modular construction, setting new benchmarks in quality, innovation, and customer satisfaction, while promoting eco-smart and energy-efficient building practices.</p></article>
            </div>
          </div>
        </Section>

        <section className="bg-[var(--ds-surface-alt)] px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 border-t border-[var(--ds-border-strong)] pt-6 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--ds-color-leaf)]">Next</p><h2 className="mt-2 text-2xl font-extrabold text-[var(--ds-color-forest)]">Meet the people who work alongside the company.</h2></div>
            <Link href={workforcePath} className="inline-flex min-h-11 items-center gap-2 bg-[var(--ds-color-forest)] px-5 py-3 text-sm font-bold text-white">Workforce &amp; contractors <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </section>
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8"><Link href="/about-us" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--ds-color-forest)] underline underline-offset-4">Return to About Us <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div>
      </div>
    </Layout>
  );
}
