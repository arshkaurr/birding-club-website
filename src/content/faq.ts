/** FAQ for the Join page. Copy from the design outline. */
export type FaqItem = { question: string; answer: string };

export const faq: FaqItem[] = [
  {
    question: 'Do I need experience?',
    answer:
      'Not at all. Complete beginners are welcome on every trip. Experienced members enjoy helping new birders find their first warblers.',
  },
  {
    question: 'Do I need binoculars?',
    answer:
      'Check each listing for recommended equipment. Ask organisers about any borrowing options before attending.',
  },
  {
    question: 'Is there a membership fee?',
    answer:
      'Check CampusGroups for current membership details, any fees, and trip-specific costs before registering.',
  },
  {
    question: 'How often do trips run?',
    answer:
      'Check CampusGroups and club updates for the current schedule. Frequency varies by season and organiser availability.',
  },
  {
    question: 'Who can join?',
    answer:
      "See the club's current CampusGroups listing for membership eligibility and registration requirements.",
  },
  {
    question: 'Where do trips go?',
    answer:
      'Common destinations include Sapsucker Woods, Myers Point, and Montezuma NWR. Check each event listing for location details and meeting points.',
  },
];
