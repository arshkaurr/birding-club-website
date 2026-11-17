/**
 * E-board for the current semester. Updated by the dev team each semester.
 * Photos go in public/images/team/ (e.g. public/images/team/jane-doe.jpg -> photo: '/images/team/jane-doe.jpg').
 */
export type TeamMember = {
  name: string;
  position: string;
  major: string;
  photo?: string;
};

export const eboardYear = 2026;

/** TODO(team page owner): replace placeholders with the real e-board. */
export const team: TeamMember[] = [
  { name: 'Name', position: 'President', major: 'Major' },
  { name: 'Name', position: 'Vice President', major: 'Major' },
  { name: 'Name', position: 'Treasurer', major: 'Major' },
  { name: 'Name', position: 'Secretary', major: 'Major' },
  { name: 'Name', position: 'Trip Coordinator', major: 'Major' },
  { name: 'Name', position: 'Outreach Chair', major: 'Major' },
];

/** Election banner on the Team page. Set `show: false` outside election season. */
export const election = {
  show: true,
  text: 'Elections for the 2027 e-board are in April 2027.',
};
