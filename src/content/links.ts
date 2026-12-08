/**
 * External links. Updated by the dev team.
 * TODO(open question): fill in the real mailing list, GroupMe, Instagram, Linktree,
 * and Google Calendar URLs. '#' placeholders render but go nowhere.
 */
export const links = {
  campusGroups: 'https://cornell.campusgroups.com/',
  mailingList: '#', // TODO: mailing list signup URL
  groupMe: 'https://web.groupme.com/join_group/45880876/cpqLpF', // DOUBLE CHECK: GroupMe link found on their old website, unsure if this is the right one.
  instagram: 'https://www.instagram.com/cornellbirders', // Instagram I found online, pretty sure it's the right one but double check.
  linktree: 'https://linktr.ee/birdingclubcu', // Was the linktree found on instagram, unsure if this is the up-to date one.
  googleCalendar: '#', // TODO: public Google Calendar URL
  electionInfo: '#', // TODO: "Learn more about running" link
  eBird: 'https://ebird.org/',
  allAboutBirds: 'https://www.allaboutbirds.org/',
  merlin: 'https://merlin.allaboutbirds.org/',
  cornellLab: 'https://www.birds.cornell.edu/',
} as const;

export type NavItem = { label: string; to: string };

/** Header nav. "Join Us" is rendered separately as a button. */
export const mainNav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Events & Research', to: '/events' },
  { label: 'Meet the Team', to: '/team' },
];

export const joinNav: NavItem = { label: 'Join Us', to: '/join' };

export type FooterLink = { label: string; href: string; internal?: boolean };

export const footerColumns: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Navigate',
    links: [
      { label: 'Home', href: '/', internal: true },
      { label: 'Events & research', href: '/events', internal: true },
      { label: 'Join us', href: '/join', internal: true },
      { label: 'Contact', href: '/contact', internal: true },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'GroupMe', href: links.groupMe },
      { label: 'Mailing list', href: links.mailingList },
      { label: 'CampusGroups', href: links.campusGroups },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'eBird', href: links.eBird },
      { label: 'All About Birds', href: links.allAboutBirds },
      { label: 'Cornell Lab', href: links.cornellLab },
    ],
  },
];
