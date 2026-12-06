import { siteConfig } from '@/config/seo';

export interface CompanyPerson {
  slug: string;
  name: string;
  designation: string;
  detail: string;
  imagePath: string;
}

export interface ContractorPartner {
  slug: string;
  name: string;
  trade: 'Painting' | 'Welding';
  location: 'Bangalore' | 'Greater Noida';
  crewCapacity: string;
  imagePath: string;
}

export const directorProfileFacts = {
  name: 'Md Monazir Alam',
  jobTitle: 'First Director',
  companyName: 'SAMAN POS India Pvt. Ltd.',
  imagePath: '/images/director-branding/director-md-monazir-alam-960x1200-portrait.webp',
} as const;

export const directors: CompanyPerson[] = [
  {
    slug: 'md-monazir-alam',
    name: 'Md Monazir Alam',
    designation: 'First Director',
    detail: 'SAMAN POS India Pvt. Ltd.',
    imagePath: '/images/director-branding/director-md-monazir-alam-960x1200-portrait.webp',
  },
  {
    slug: 'gulnaz-shaikh',
    name: 'Gulnaz Shaikh',
    designation: 'Second Director',
    detail: 'SAMAN POS India Pvt. Ltd.',
    imagePath: '/images/director-branding/director-gulnaz-shaikh-960x1200-portrait.webp',
  },
];

export const businessDevelopmentConsultant: CompanyPerson = {
  slug: 'md-manzar-alam',
  name: 'Md Manzar Alam',
  designation: 'Business Development Consultant',
  detail: 'SAMAN POS India Pvt. Ltd.',
  imagePath: '/images/director-branding/team-md-manzar-alam-960x1200-portrait.webp',
};

export const teamMembers: CompanyPerson[] = [
  { slug: 'aman-pratab-singh', name: 'Aman Pratab Singh', designation: 'Senior Manager', detail: 'Greater Noida Branch', imagePath: '/images/director-branding/team-aman-pratab-singh-960x1200-portrait.webp' },
  { slug: 'galib-alam', name: 'Galib Alam', designation: 'Account Manager', detail: 'Bangalore and Greater Noida', imagePath: '/images/director-branding/team-galib-alam-960x1200-portrait.webp' },
  { slug: 'muntazim-alam', name: 'Muntazim Alam', designation: 'Procurement Specialist', detail: 'Bangalore', imagePath: '/images/director-branding/team-muntazim-alam-960x1200-portrait.webp' },
  { slug: 'prabhakaran-swamy', name: 'Prabhakaran Swamy', designation: 'Manager', detail: 'Bangalore Branch', imagePath: '/images/director-branding/team-prabhakaran-swamy-960x1200-portrait.webp' },
  { slug: 'shreesail-bennali', name: 'Shreesail Bennali', designation: 'Senior Manager', detail: 'Bangalore Branch', imagePath: '/images/director-branding/team-shreesail-bennali-960x1200-portrait.webp' },
  { slug: 'sufyan-alam', name: 'Sufyan Alam', designation: 'Procurement Specialist', detail: 'Greater Noida', imagePath: '/images/director-branding/team-sufyan-alam-960x1200-portrait.webp' },
  { slug: 'ufyan-alam', name: 'Ufyan Alam', designation: 'Manager', detail: 'Greater Noida Branch', imagePath: '/images/director-branding/team-ufyan-alam-960x1200-portrait.webp' },
];

export const contractorPartners: ContractorPartner[] = [
  { slug: 'dablu-akram', name: 'Dablu Akram', trade: 'Painting', location: 'Bangalore', crewCapacity: '8–11 people', imagePath: '/images/director-branding/contractors/contractor-dablu-akram-960x1200-portrait.webp' },
  { slug: 'imran-alam', name: 'Imran Alam', trade: 'Welding', location: 'Bangalore', crewCapacity: '17–23 people', imagePath: '/images/director-branding/contractors/contractor-imran-alam-960x1200-portrait.webp' },
  { slug: 'masso-alam', name: 'Masso Alam', trade: 'Painting', location: 'Greater Noida', crewCapacity: '9–12 people', imagePath: '/images/director-branding/contractors/contractor-masso-alam-960x1200-portrait.webp' },
  { slug: 'md-mohit', name: 'Md Mohit', trade: 'Welding', location: 'Bangalore', crewCapacity: '6–9 people', imagePath: '/images/director-branding/contractors/contractor-md-mohit-960x1200-portrait.webp' },
  { slug: 'munazir-khan', name: 'Munazir Khan', trade: 'Welding', location: 'Bangalore', crewCapacity: '11–14 people', imagePath: '/images/director-branding/contractors/contractor-munazir-khan-960x1200-portrait.webp' },
  { slug: 'perwej-alam', name: 'Perwej Alam', trade: 'Welding', location: 'Bangalore', crewCapacity: '8–11 people', imagePath: '/images/director-branding/contractors/contractor-perwej-alam-960x1200-portrait.webp' },
  { slug: 'shahnwaz', name: 'Shahnwaz', trade: 'Painting', location: 'Bangalore', crewCapacity: '10–15 people', imagePath: '/images/director-branding/contractors/contractor-shahnwaz-960x1200-portrait.webp' },
  { slug: 'tabib-alam', name: 'Tabib Alam', trade: 'Welding', location: 'Bangalore', crewCapacity: '11–15 people', imagePath: '/images/director-branding/contractors/contractor-tabib-alam-960x1200-portrait.webp' },
  { slug: 'zulfkar-ahmed', name: 'Zulfkar Ahmed', trade: 'Welding', location: 'Greater Noida', crewCapacity: '15–17 people', imagePath: '/images/director-branding/contractors/contractor-zulfkar-ahmed-960x1200-portrait.webp' },
];

export const leadershipPath = '/about-us/leadership';
export const directorProfilePath = '/about-us/md-monazir-alam';
export const workforcePath = '/about-us/workforce';
export const organizationId = siteConfig.url + '/#organization';
