/**
 * Site-wide copy that changes rarely. Updated by the dev team, not officers.
 * TODO(open question): confirm meeting location and contact emails with the e-board.
 */
export const site = {
  name: 'Cornell Birding Club',
  shortName: 'Cornell',
  tagline: 'Birding Club',
  location: 'Ithaca, New York',
  mission:
    "Connecting Cornell students, faculty, and staff through the joy of birdwatching — from Sapsucker Woods to the world's flyways.",
  meetingLocation: '[Location TBD]',
  /**
   * Emails listed on the Contact page and in "Connect with us" on Home.
   * There is no contact form: visitors email these directly.
   */
  contacts: [
    { label: 'General questions', email: '[email TBD]' },
    { label: 'Trips & events', email: '[email TBD]' },
  ] as { label: string; email: string }[],
  cta: {
    title: 'Ready to find your first lifer?',
    body: 'Join Cornell Birding Club — all skill levels welcome, binoculars optional.',
  },
  eventsFallback: 'Events coming soon. Check GroupMe for updates.',
} as const;
