import { siteConfig } from '@/config/seo';
import {
  businessDevelopmentConsultant,
  contractorPartners,
  directorProfileFacts,
  directorProfilePath,
  directors,
  leadershipPath,
  organizationId,
  teamMembers,
  workforcePath,
} from '@/lib/directorBrandingData';
import type { CompanyPerson } from '@/lib/directorBrandingData';
import { directorBrandingConceptFilms } from '@/lib/directorBrandingConceptFilms';
import { leadershipTeamFilm } from '@/lib/directorBrandingMedia';

const origin = siteConfig.url;
const websiteId = origin + '/#website';
const leadershipUrl = origin + leadershipPath;
const directorUrl = origin + directorProfilePath;
const workforceUrl = origin + workforcePath;
const directorPersonId = directorUrl + '#person';

function breadcrumbNode(pageUrl: string, items: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList',
    '@id': pageUrl + '#breadcrumb',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: origin + item.path,
    })),
  };
}

function companyPersonNode(person: CompanyPerson) {
  const isFeaturedDirector = person.slug === 'md-monazir-alam';
  const personId = isFeaturedDirector ? directorPersonId : leadershipUrl + '#person-' + person.slug;
  return {
    '@type': 'Person',
    '@id': personId,
    name: person.name,
    jobTitle: person.designation,
    worksFor: { '@id': organizationId },
    ...(isFeaturedDirector ? { url: directorUrl } : {}),
  };
}

function conceptVideoNode(
  pageUrl: string,
  key: 'director' | 'workforce',
) {
  const film = directorBrandingConceptFilms[key];
  return {
    '@type': 'VideoObject',
    '@id': pageUrl + '#video-' + key,
    name: film.title,
    description: film.description + ' AI-generated concept visualizations; not documentary footage.',
    thumbnailUrl: origin + film.poster,
    contentUrl: origin + film.videoSrc,
    uploadDate: film.uploadDate,
    duration: 'PT1M30S',
    inLanguage: 'hi-IN',
    publisher: { '@id': organizationId },
    isPartOf: { '@id': pageUrl + '#webpage' },
  };
}

function leadershipHierarchyVideoNode() {
  return {
    '@type': 'VideoObject',
    '@id': leadershipUrl + '#video-leadership-hierarchy',
    name: leadershipTeamFilm.title,
    description: leadershipTeamFilm.description,
    thumbnailUrl: origin + leadershipTeamFilm.poster,
    contentUrl: origin + leadershipTeamFilm.videoSrc,
    uploadDate: '2026-12-06',
    duration: 'PT3M19S',
    inLanguage: 'hi-IN',
    publisher: { '@id': organizationId },
    isPartOf: { '@id': leadershipUrl + '#webpage' },
  };
}

function managementVideoNode() {
  return {
    '@type': 'VideoObject',
    '@id': leadershipUrl + '#video-management-system',
    name: 'Management System of SAMAN | Call 06200909435',
    description: 'A 41-second company management video from the SAMAN POS India Private Limited YouTube channel.',
    thumbnailUrl: 'https://i.ytimg.com/vi/aujxINBd-lg/hqdefault.jpg',
    embedUrl: 'https://www.youtube-nocookie.com/embed/aujxINBd-lg',
    uploadDate: '2022-05-19T02:24:19-07:00',
    duration: 'PT41S',
    publisher: { '@id': organizationId },
    isPartOf: { '@id': leadershipUrl + '#webpage' },
  };
}

export function getLeadershipPageSchema() {
  const people = [...directors, businessDevelopmentConsultant, ...teamMembers];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': leadershipUrl + '#webpage',
        url: leadershipUrl,
        name: 'SAMAN POS India Leadership and Team',
        description: 'Meet Md Monazir Alam and Gulnaz Shaikh, the directors of SAMAN POS India Pvt. Ltd., Business Development Consultant Md Manzar Alam and the company team.',
        isPartOf: { '@id': websiteId },
        publisher: { '@id': organizationId },
        about: { '@id': organizationId },
        mainEntity: { '@id': leadershipUrl + '#leadership-team' },
        breadcrumb: { '@id': leadershipUrl + '#breadcrumb' },
      },
      {
        '@type': 'ItemList',
        '@id': leadershipUrl + '#leadership-team',
        name: 'SAMAN POS India directors, business development and team',
        numberOfItems: people.length,
        itemListElement: people.map((person, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: { '@id': person.slug === 'md-monazir-alam' ? directorPersonId : leadershipUrl + '#person-' + person.slug },
        })),
      },
      ...people.map(companyPersonNode),
      leadershipHierarchyVideoNode(),
      managementVideoNode(),
      breadcrumbNode(leadershipUrl, [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about-us' },
        { name: 'Leadership & Team', path: leadershipPath },
      ]),
    ],
  };
}

export function getDirectorProfileSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': directorUrl + '#webpage',
        url: directorUrl,
        name: 'Md Monazir Alam | First Director of SAMAN POS India',
        description: 'Company profile for Md Monazir Alam, First Director of SAMAN POS India Pvt. Ltd.',
        isPartOf: { '@id': websiteId },
        publisher: { '@id': organizationId },
        mainEntity: { '@id': directorPersonId },
        breadcrumb: { '@id': directorUrl + '#breadcrumb' },
      },
      {
        '@type': 'Person',
        '@id': directorPersonId,
        name: directorProfileFacts.name,
        jobTitle: directorProfileFacts.jobTitle,
        url: directorUrl,
        worksFor: { '@id': organizationId },
      },
      conceptVideoNode(directorUrl, 'director'),
      breadcrumbNode(directorUrl, [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about-us' },
        { name: 'Leadership & Team', path: leadershipPath },
        { name: directorProfileFacts.name, path: directorProfilePath },
      ]),
    ],
  };
}

export function getContractorWorkforceSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': workforceUrl + '#webpage',
        url: workforceUrl,
        name: 'Workforce and Contractor Partners | SAMAN POS India',
        description: 'The listed company team and contractor partners at SAMAN POS India, with trades, locations and stated crew capacities.',
        isPartOf: { '@id': websiteId },
        publisher: { '@id': organizationId },
        about: { '@id': organizationId },
        mainEntity: { '@id': workforceUrl + '#contractor-partners' },
        breadcrumb: { '@id': workforceUrl + '#breadcrumb' },
      },
      {
        '@type': 'ItemList',
        '@id': workforceUrl + '#contractor-partners',
        name: 'SAMAN POS India contractor partners',
        numberOfItems: contractorPartners.length,
        itemListElement: contractorPartners.map((partner, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: { '@id': workforceUrl + '#person-' + partner.slug },
        })),
      },
      ...contractorPartners.map((partner) => ({
        '@type': 'Person',
        '@id': workforceUrl + '#person-' + partner.slug,
        name: partner.name,
        jobTitle: partner.trade + ' contractor',
        description: partner.location + ' · stated crew capacity ' + partner.crewCapacity,
        affiliation: { '@id': organizationId },
      })),
      conceptVideoNode(workforceUrl, 'workforce'),
      breadcrumbNode(workforceUrl, [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about-us' },
        { name: 'Workforce & Contractors', path: workforcePath },
      ]),
    ],
  };
}
