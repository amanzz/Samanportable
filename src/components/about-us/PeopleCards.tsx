import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MapPin, Wrench } from 'lucide-react';
import type { CompanyPerson, ContractorPartner } from '@/lib/directorBrandingData';
import { directorProfileFacts, directorProfilePath } from '@/lib/directorBrandingData';

export function DirectorSummaryCard({ linkLabel = 'Read Md Monazir Alam’s profile' }: { linkLabel?: string }) {
  return (
    <article className="grid overflow-hidden bg-white sm:grid-cols-[0.78fr_1.22fr]">
      <div className="relative min-h-[250px] overflow-hidden bg-[var(--ds-surface-alt)] sm:min-h-[340px]">
        <Image src={directorProfileFacts.imagePath} alt="Portrait of Md Monazir Alam, Director of SAMAN POS India Pvt. Ltd." fill sizes="(max-width: 640px) 100vw, 42vw" className="object-cover object-[50%_32%]" />
      </div>
      <div className="flex flex-col justify-center border-b border-[var(--ds-border-strong)] p-5 sm:border-l sm:border-b-0 sm:p-7 lg:p-9">
        <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[var(--ds-color-leaf)]">Featured director</p>
        <h2 className="mt-3 text-2xl font-black leading-tight text-[var(--ds-color-forest)] sm:text-3xl">{directorProfileFacts.name}</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--ds-text-secondary)]">{directorProfileFacts.jobTitle} · {directorProfileFacts.companyName}</p>
        <p className="mt-5 max-w-xl text-sm leading-6 text-[var(--ds-text-secondary)]">Read his company profile and see how his confirmed director role connects to SAMAN POS India’s modular construction work.</p>
        <Link href={directorProfilePath} className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 border-b-2 border-[var(--ds-color-leaf)] pb-2 text-sm font-bold text-[var(--ds-color-forest)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ds-color-forest)]">
          {linkLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function TeamMemberCard({ member, directorLink = false }: { member: CompanyPerson; directorLink?: boolean }) {
  const content = (
    <article className="group grid h-full grid-cols-[96px_1fr] gap-4 border-b border-[var(--ds-border-strong)] bg-white p-3 transition-colors hover:bg-[var(--ds-surface-alt)] sm:grid-cols-[112px_1fr] sm:gap-5 sm:p-4">
      <div className="relative min-h-[128px] overflow-hidden bg-[var(--ds-surface-alt)] sm:min-h-[148px]">
        <Image src={member.imagePath} alt={'Portrait of ' + member.name + ', ' + member.designation} fill sizes="112px" className="object-cover object-[50%_32%]" />
      </div>
      <div className="flex min-w-0 flex-col justify-center py-1">
        <p className="text-[9px] font-bold uppercase tracking-[0.13em] text-[var(--ds-color-leaf)] sm:text-[10px]">{member.designation}</p>
        <h3 className="mt-2 text-base font-extrabold leading-tight text-[var(--ds-color-forest)] sm:text-lg">{member.name}</h3>
        <p className="mt-2 text-xs leading-5 text-[var(--ds-text-secondary)] sm:text-sm">{member.detail}</p>
        {directorLink && <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ds-color-forest)]">View profile <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>}
      </div>
    </article>
  );
  return directorLink ? <Link href={directorProfilePath} className="block h-full rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ds-color-forest)]">{content}</Link> : content;
}

export function ContractorPartnerCard({ partner }: { partner: ContractorPartner }) {
  return (
    <article className="group grid h-full grid-cols-[112px_1fr] overflow-hidden border border-[var(--ds-border)] bg-white transition-colors hover:border-[var(--ds-border-strong)] hover:bg-[var(--ds-surface)] sm:grid-cols-[132px_1fr]">
      <div className="relative min-h-[170px] overflow-hidden bg-[var(--ds-surface-alt)] sm:min-h-[190px]">
        <Image src={partner.imagePath} alt={'Portrait of ' + partner.name + ', ' + partner.trade.toLowerCase() + ' contractor partner'} fill sizes="132px" className="object-cover object-[50%_32%]" />
      </div>
      <div className="flex min-w-0 flex-col justify-center p-3 sm:p-4">
        <span className="inline-flex w-fit items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-[var(--ds-color-leaf)] sm:text-[10px]"><Wrench className="h-3.5 w-3.5" aria-hidden="true" />{partner.trade}</span>
        <h3 className="mt-2 text-base font-extrabold leading-tight text-[var(--ds-color-forest)] sm:text-lg">{partner.name}</h3>
        <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[var(--ds-text-secondary)]"><MapPin className="h-3.5 w-3.5 text-[var(--ds-color-leaf)]" aria-hidden="true" />{partner.location}</p>
        <div className="mt-3 border-t border-[var(--ds-border)] pt-2"><span className="block text-[8px] font-bold uppercase tracking-[0.11em] text-[var(--ds-text-secondary)] sm:text-[9px]">Stated crew capacity</span><span className="mt-1 block text-xs font-bold text-[var(--ds-color-forest)] sm:text-sm">{partner.crewCapacity}</span></div>
      </div>
    </article>
  );
}
