export interface DirectorBrandingConceptFilm {
  eyebrow: string;
  title: string;
  description: string;
  runtime: string;
  uploadDate: string;
  poster: string;
  videoSrc: string;
}

export const directorBrandingConceptFilms: Record<'director' | 'workforce', DirectorBrandingConceptFilm> = {
  director: {
    eyebrow: 'Prefab office concept',
    title: 'A workplace planned around its visitor journey',
    description: 'Explore a modular marketing office concept with reception, product presentation and meeting areas arranged around the visitor journey.',
    runtime: '90 sec',
    uploadDate: '2026-12-06',
    poster: '/images/director-branding/concepts/director-modular-office-concept-poster.webp',
    videoSrc: '/videos/director-branding/concepts/director-modular-office-concept-v15.mp4',
  },
  workforce: {
    eyebrow: 'Workforce accommodation concept',
    title: 'A site campus planned around everyday routines',
    description: 'A G+3 accommodation concept showing how rooms, shared amenities, services and circulation can come together in a considered site layout.',
    runtime: '90 sec',
    uploadDate: '2026-12-06',
    poster: '/images/director-branding/concepts/workforce-labour-colony-concept-poster.webp',
    videoSrc: '/videos/director-branding/concepts/workforce-labour-colony-concept-v15.mp4',
  },
};
