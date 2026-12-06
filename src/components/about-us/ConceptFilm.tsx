import type { DirectorBrandingConceptFilm } from '@/lib/directorBrandingConceptFilms';

export function ConceptFilm({ film }: { film: DirectorBrandingConceptFilm }) {
  return (
    <figure className="overflow-hidden border border-[var(--ds-border-strong)] bg-white shadow-[0_16px_44px_rgba(16,40,31,0.08)]">
      <div className="bg-[#0b2119]">
        <video
          className="aspect-video w-full bg-black object-contain"
          controls
          preload="metadata"
          playsInline
          poster={film.poster}
          aria-label={film.title + '. Illustrative design concept.'}
        >
          <source src={film.videoSrc} type="video/mp4" />
          Your browser does not support HTML video.
        </video>
      </div>
      <figcaption className="grid gap-5 p-5 sm:p-7 lg:grid-cols-[1fr_auto] lg:gap-8 lg:p-8">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-[0.17em] text-[var(--ds-color-leaf)]"><span className="h-1.5 w-1.5 rounded-full bg-[var(--ds-color-leaf)]" />{film.eyebrow}</p>
          <h3 className="mt-3 max-w-3xl text-2xl font-black leading-tight tracking-[-0.035em] text-[var(--ds-color-forest)] sm:text-3xl">{film.title}</h3>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--ds-text-secondary)] sm:text-base sm:leading-7">{film.description}</p>
          <p className="mt-5 border-t border-[var(--ds-border)] pt-4 text-xs leading-5 text-[var(--ds-text-secondary)]"><strong className="text-[var(--ds-color-forest)]">Design concept:</strong> An illustrative reference for planning discussion; final layout and specification depend on the project brief.</p>
        </div>
        <dl className="flex gap-6 border-t border-[var(--ds-border)] pt-4 text-left lg:min-w-36 lg:flex-col lg:gap-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <div><dt className="text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--ds-text-secondary)]">Runtime</dt><dd className="mt-1 text-sm font-extrabold text-[var(--ds-color-forest)]">{film.runtime}</dd></div>
          <div><dt className="text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--ds-text-secondary)]">Format</dt><dd className="mt-1 text-sm font-extrabold text-[var(--ds-color-forest)]">16:9 · HD</dd></div>
        </dl>
      </figcaption>
    </figure>
  );
}
