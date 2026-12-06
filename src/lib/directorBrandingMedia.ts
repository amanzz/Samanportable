export interface BrandFilm {
  eyebrow: string;
  title: string;
  description: string;
  runtime: string;
  poster: string;
  webmSrc?: string;
  videoSrc: string;
  captionSrc: string;
  featureLabel: string;
  featureValue: string;
}

export const brandFilms: Record<'leadership' | 'workforce', BrandFilm> = {
  leadership: {
    eyebrow: 'Meet the people behind SAMAN',
    title: 'Leadership: the people behind SAMAN POS India',
    description: 'An introduction to SAMAN POS India’s directors, Business Development Consultant and company team, giving clients a clear view of the people and roles behind the business.',
    runtime: '88 seconds',
    poster: '/images/director-branding/director-md-monazir-alam-960x1200-portrait.webp',
    webmSrc: '/videos/director-branding/leadership-review.webm',
    videoSrc: '/videos/director-branding/leadership-review.mp4',
    captionSrc: '/videos/director-branding/leadership-hi.vtt',
    featureLabel: 'Featured roles',
    featureValue: 'Directors · consultant · team',
  },
  workforce: {
    eyebrow: 'Meet the trade partners',
    title: 'Workforce and contractor partners',
    description: 'Meet SAMAN POS India’s listed welding and painting partners through their confirmed trades, locations and stated crew capacities.',
    runtime: '87 seconds',
    poster: '/images/director-branding/contractors/contractor-dablu-akram-960x1200-portrait.webp',
    webmSrc: '/videos/director-branding/workforce-review.webm',
    videoSrc: '/videos/director-branding/workforce-review.mp4',
    captionSrc: '/videos/director-branding/workforce-hi.vtt',
    featureLabel: 'Trades featured',
    featureValue: 'Welding · painting',
  },
};

export const leadershipTeamFilm: BrandFilm = {
  eyebrow: 'The SAMAN people and role hierarchy',
  title: 'From company leadership to trade partners',
  description: 'A Hinglish narrated hierarchy film introducing 19 verified profiles: two directors, the Business Development Consultant, seven company team members and nine painting or welding contractors. Each profile is highlighted within its group layout as its role is narrated.',
  runtime: '3 min 19 sec',
  poster: '/images/director-branding/leadership-team-19-manzar-poster.jpg',
  videoSrc: '/videos/director-branding/leadership-team-19-manzar.mp4',
  captionSrc: '/videos/director-branding/leadership-team-19-manzar-hi.vtt',
  featureLabel: 'Profiles shown',
  featureValue: '10 company roles · 9 contractors',
};
