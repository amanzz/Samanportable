import { Building2, Image as ImageIcon, UserRound } from 'lucide-react';

type ImagePlaceholderProps = {
  label: string;
  caption?: string;
  kind?: 'portrait' | 'project';
  className?: string;
};

export function ImagePlaceholder({ label, caption = 'Image to be added', kind = 'project', className = '' }: ImagePlaceholderProps) {
  const Icon = kind === 'portrait' ? UserRound : Building2;
  return (
    <div role="img" aria-label={label + '. ' + caption} className={'group relative flex items-center justify-center overflow-hidden bg-[var(--ds-surface-alt)] text-[var(--ds-color-forest)] ' + className}>
      <div className="pointer-events-none absolute inset-3 border border-[var(--ds-border-strong)] transition-colors group-hover:border-[var(--ds-color-leaf)] sm:inset-4" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-[18%] -right-[8%] h-[55%] w-[70%] -rotate-12 border border-[var(--ds-border-strong)]" aria-hidden="true" />
      <div className="relative flex flex-col items-center px-4 text-center">
        <span className="flex h-12 w-12 items-center justify-center border border-[var(--ds-border-strong)] bg-white/70 sm:h-14 sm:w-14"><Icon className="h-5 w-5 text-[var(--ds-color-leaf)] sm:h-6 sm:w-6" aria-hidden="true" /></span>
        <span className="mt-4 max-w-[16rem] text-xs font-bold leading-5 sm:text-sm">{label}</span>
        <span className="mt-1 inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--ds-text-secondary)]"><ImageIcon className="h-3 w-3" aria-hidden="true" />{caption}</span>
      </div>
    </div>
  );
}
