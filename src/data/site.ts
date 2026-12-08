export type Resource = {
  slug: string;
  title: string;
  summary: string;
  /** Paste a form or PDF URL here when it is ready. Leave empty to keep the on-site page. */
  externalUrl?: string;
};

export type ScheduleItem = {
  time: string;
  title: string;
  detail: string;
};

export type Announcement = {
  date: string;
  title: string;
  paragraphs: string[];
};

export type TeamGroup = {
  role: string;
  remit: string;
  people: string[];
};

export type GalleryPhoto = {
  /** Path inside public/, for example gallery/opening.jpg */
  src: string;
  alt: string;
  caption: string;
};

export const conference = {
  name: 'Model Solvay Conference',
  short: 'MSC',
  year: '2027',
  theme: 'Astro & Particle Physics',
  host: 'IISER Bhopal',
  organizer: 'Physics Club, IISER Bhopal',
  place: 'IISER Bhopal, Bhauri',
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/schedule', label: 'Schedule' },
  { href: '/announcements', label: 'Announcements' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/team', label: 'Team' },
];

export const socials = [
  {
    label: 'Instagram',
    mark: 'IG',
    href: 'https://www.instagram.com/phyclub_iiserb/',
  },
  {
    label: 'Mail',
    mark: '@',
    href: 'mailto:iiserbhopalphyclub@gmail.com',
  },
  {
    label: 'YouTube',
    mark: 'YT',
    href: 'https://www.youtube.com/@physicsclubiiserb5203',
  },
  {
    label: 'Facebook',
    mark: 'f',
    href: 'https://www.facebook.com/ibphyclub',
  },
  {
    label: 'LinkedIn',
    mark: 'in',
    href: 'https://www.linkedin.com/company/physics-club-iiser-b',
  },
];

export const resources: Resource[] = [
  {
    slug: 'rules',
    title: 'Rules and Guidelines',
    summary: 'Who can take part, how teams are formed, and how the conference is conducted.',
  },
  {
    slug: 'registration',
    title: 'Registration and Solution Upload',
    summary: 'Register a team, then submit the written solution when it is ready.',
  },
  {
    slug: 'problem-statement',
    title: 'Problem Statement',
    summary: 'The question set for MSC 2027, on astro and particle physics.',
  },
  {
    slug: 'poster',
    title: 'Poster Presentation',
    summary: 'Size, format, and what a poster should carry into the discussion.',
  },
];

export const schedule: { label: string; note: string; items: ScheduleItem[] }[] = [
  {
    label: 'Day 1',
    note: 'Opening and the problem',
    items: [
      {
        time: 'TBA',
        title: 'Inauguration',
        detail: 'Welcome from the Physics Club and IISER Bhopal.',
      },
      {
        time: 'TBA',
        title: 'Theme lecture',
        detail: 'An opening lecture to set the ground for astro and particle physics.',
      },
      {
        time: 'TBA',
        title: 'Problem release',
        detail: 'The conference problem is given to every team.',
      },
      {
        time: 'TBA',
        title: 'Working session',
        detail: 'Teams start on the solution.',
      },
    ],
  },
  {
    label: 'Day 2',
    note: 'Solutions, in public',
    items: [
      {
        time: 'TBA',
        title: 'Working session',
        detail: 'Final writing, figures, and the poster.',
      },
      {
        time: 'TBA',
        title: 'Solution presentations',
        detail: 'Teams present their reasoning and take questions.',
      },
      {
        time: 'TBA',
        title: 'Poster session',
        detail: 'Posters stay up so the arguments can be read slowly.',
      },
      {
        time: 'TBA',
        title: 'Closing',
        detail: 'Remarks, and the end of the conference.',
      },
    ],
  },
];

export const announcements: Announcement[] = [
  {
    date: '2026-12-08',
    title: 'MSC 2027 will be held at IISER Bhopal',
    paragraphs: [
      'The Physics Club will host the Model Solvay Conference 2027 at IISER Bhopal. The theme this year is Astro & Particle Physics.',
      'Rules, registration, the problem statement, and poster instructions will be linked from the home page as each one is released. Dates and the timetable will be posted on the schedule.',
    ],
  },
];

export const team: TeamGroup[] = [
  {
    role: 'Faculty advisor',
    remit: 'Academic oversight for the problem and the meeting.',
    people: [],
  },
  {
    role: 'Student convenors',
    remit: 'Overall charge of MSC 2027 for the Physics Club.',
    people: [],
  },
  {
    role: 'Problem committee',
    remit: 'Sets the problem, the rules, and the standard for a solution.',
    people: [],
  },
  {
    role: 'Programme and logistics',
    remit: 'The timetable, the rooms, and the two days of the conference.',
    people: [],
  },
  {
    role: 'Outreach',
    remit: 'Announcements, the poster session, and this website.',
    people: [],
  },
];

export const gallery: GalleryPhoto[] = [];
