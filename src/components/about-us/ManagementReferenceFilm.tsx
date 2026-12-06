const youtubeUrl = 'https://www.youtube-nocookie.com/embed/aujxINBd-lg?rel=0';
const watchUrl = 'https://youtu.be/aujxINBd-lg';

export function ManagementReferenceFilm() {
  return (
    <figure className="overflow-hidden border border-[var(--ds-border-strong)] bg-white shadow-[0_16px_44px_rgba(16,40,31,0.08)]">
      <div className="aspect-video bg-[#0b2119]">
        <iframe
          className="h-full w-full"
          src={youtubeUrl}
          title="Management System of SAMAN | Call 06200909435"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <figcaption className="grid gap-5 p-5 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-8 lg:p-8">
        <div>
          <p className="text-[9px] font-extrabold uppercase tracking-[0.17em] text-[var(--ds-color-leaf)]">Existing SAMAN channel video · 41 sec</p>
          <h3 className="mt-3 max-w-3xl text-2xl font-black leading-tight tracking-[-0.035em] text-[var(--ds-color-forest)] sm:text-3xl">A management message from SAMAN</h3>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--ds-text-secondary)] sm:text-base sm:leading-7">The company video you shared, embedded from SAMAN POS India Private Limited’s YouTube channel. Its meeting-room footage gives visitors a direct look at the management communication style you referenced.</p>
          <p className="mt-3 text-xs leading-5 text-[var(--ds-text-secondary)]"><strong className="text-[var(--ds-color-forest)]">Review before public release:</strong> confirm the contact details shown in the source video are still current.</p>
        </div>
        <a href={watchUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center border border-[var(--ds-border-strong)] px-4 py-3 text-xs font-bold text-[var(--ds-color-forest)] underline decoration-[var(--ds-color-leaf)] underline-offset-4">Open on YouTube</a>
      </figcaption>
    </figure>
  );
}
