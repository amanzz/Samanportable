import Image from 'next/image';
import { ChevronDown, MapPin } from 'lucide-react';
import type { CompanyPerson } from '@/lib/directorBrandingData';

export function LeadershipProfileCard({ person, description }: { person: CompanyPerson; description: string }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-[var(--ds-border)] bg-white shadow-[0_18px_50px_rgba(17,47,37,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[var(--ds-border-strong)] hover:shadow-[0_26px_64px_rgba(17,47,37,0.11)]">
      <figure className="relative aspect-[4/5] overflow-hidden bg-[var(--ds-surface-alt)]">
        <Image
          src={person.imagePath}
          alt={'Portrait of ' + person.name + ', ' + person.designation + ' at SAMAN POS India Pvt. Ltd.'}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-[50%_30%] transition duration-700 group-hover:scale-[1.025]"
        />
        <span className="absolute left-4 top-4 bg-white/95 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.15em] text-[var(--ds-color-forest)]">{person.designation}</span>
      </figure>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-black leading-tight tracking-[-0.025em] text-[var(--ds-color-forest)] sm:text-2xl">{person.name}</h3>
        <p className="mt-2 inline-flex items-center gap-2 text-xs text-[var(--ds-text-secondary)] sm:text-sm">
          <MapPin className="h-3.5 w-3.5 text-[var(--ds-color-leaf)]" aria-hidden="true" />{person.detail}
        </p>
        <details className="group/details mt-5 border-t border-[var(--ds-border)] pt-4">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[var(--ds-color-forest)] marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ds-color-forest)] [&::-webkit-details-marker]:hidden">
            <span>Read role overview</span>
            <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open/details:rotate-180" aria-hidden="true" />
          </summary>
          <div className="space-y-4 pt-4 text-sm leading-7 text-[var(--ds-text-secondary)]">
            {description.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
        </details>
      </div>
    </article>
  );
}
