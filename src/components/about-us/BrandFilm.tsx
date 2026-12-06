import type { BrandFilm as BrandFilmData } from '@/lib/directorBrandingMedia';

export function BrandFilm({ film, placement = 'section' }: { film: BrandFilmData; placement?: 'hero' | 'section' }) {
  const isHero = placement === 'hero';
  return (
    <div className={isHero ? 'min-w-0 overflow-hidden border border-white/20 bg-[#0b2119] shadow-[0_24px_64px_rgba(0,0,0,0.22)]' : 'grid grid-cols-1 overflow-hidden border border-[var(--ds-border-strong)] bg-white lg:grid-cols-[1.55fr_0.75fr]'}>
      <video
        className="aspect-video w-full bg-black object-contain"
        controls
        preload="metadata"
        playsInline
        poster={film.poster}
        aria-label={film.title + '. Portrait film introducing company roles.'}
      >
        <source src={film.webmSrc} type="video/webm" />
        <source src={film.videoSrc} type="video/mp4" />
        <track kind="captions" srcLang="hi" label="Hinglish captions" src={film.captionSrc} />
        Your browser does not support HTML video.
      </video>
      <div className={isHero ? 'grid gap-3 border-t border-white/15 px-4 py-4 text-white sm:grid-cols-[1fr_auto] sm:items-center sm:px-5' : 'flex flex-col justify-center border-t border-[var(--ds-border)] px-5 py-6 sm:px-7 sm:py-8 lg:border-l lg:border-t-0 lg:px-8'}>
        <div>
          <p className={isHero ? 'text-[9px] font-bold uppercase tracking-[0.17em] text-[var(--ds-color-focus)]' : 'text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ds-color-leaf)]'}>{film.eyebrow}</p>
          <h2 className={isHero ? 'mt-2 text-lg font-extrabold leading-tight text-white sm:text-xl' : 'mt-3 text-2xl font-extrabold leading-tight text-[var(--ds-color-forest)]'}>{film.title}</h2>
          <p className={isHero ? 'mt-2 max-w-xl text-xs leading-5 text-white/70 sm:text-sm' : 'mt-4 text-sm leading-6 text-[var(--ds-text-secondary)]'}>{film.description}</p>
        </div>
        <dl className={isHero ? 'flex items-center gap-5 border-t border-white/15 pt-3 text-left sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0' : 'mt-5 grid grid-cols-2 gap-4 border-t border-[var(--ds-border)] pt-4'}>
          <div><dt className={isHero ? 'text-[8px] font-bold uppercase tracking-[0.14em] text-white/50' : 'text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--ds-text-secondary)]'}>Runtime</dt><dd className={isHero ? 'mt-1 text-sm font-bold text-white' : 'mt-1 text-xs font-bold text-[var(--ds-color-forest)]'}>{film.runtime}</dd></div>
          <div><dt className={isHero ? 'text-[8px] font-bold uppercase tracking-[0.14em] text-white/50' : 'text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--ds-text-secondary)]'}>{film.featureLabel}</dt><dd className={isHero ? 'mt-1 text-[11px] font-semibold text-white/80' : 'mt-1 text-xs font-bold text-[var(--ds-color-forest)]'}>{film.featureValue}</dd></div>
        </dl>
      </div>
    </div>
  );
}
