import type {
  CertGroup,
  Club,
  Faq,
  Repo,
  Stat,
  Testimonial,
} from '../landing.types';

/**
 * Landing content service.
 *
 * The DSi Klubs landing page is content-driven (stats, clubs, testimonials,
 * FAQs). These would normally be `httpClient.get(...)` calls to the backend
 * (see docs/frontend.md — Service Pattern); until that endpoint exists we
 * resolve local fixtures so the TanStack Query wiring is real and swappable.
 *
 * NOTE: stats/testimonials below are realistic PLACEHOLDERS, not real figures —
 * swap for verified data before go-live (see landing-redesign.md §3).
 */

const STATS: Stat[] = [
  { id: 'members', value: '120+', label: 'Club members' },
  { id: 'clubs', value: '6', label: 'Active clubs' },
  { id: 'certs', value: '40+', label: 'Certifications earned' },
];

const CLUBS: Club[] = [
  {
    id: 'frontend',
    name: 'Frontend',
    blurb: 'React, Tailwind, and design systems at scale.',
  },
  {
    id: 'java',
    name: 'Java',
    blurb: 'Spring Boot and microservices.',
    targetCert: 'Oracle Java (OCP)',
  },
  {
    id: 'devops',
    name: 'DevOps',
    blurb: 'Kubernetes, CI/CD, and infrastructure as code.',
    targetCert: 'CKA',
  },
  {
    id: 'security',
    name: 'Security',
    blurb: 'OWASP Top 10, pen testing, and secure design.',
    targetCert: 'CompTIA Security+',
  },
  {
    id: 'data',
    name: 'Data & AI',
    blurb: 'Python, machine learning, and data pipelines.',
    targetCert: 'AWS ML Specialty',
  },
  {
    id: 'mobile',
    name: 'Mobile',
    blurb: 'iOS, Android, and React Native.',
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rafiul',
    name: 'Rafiul H.',
    role: 'Backend Engineer',
    quote:
      'The Java club review sessions changed how I write services. I finally understand the tradeoffs I used to just guess at.',
  },
  {
    id: 'nusrat',
    name: 'Nusrat A.',
    role: 'DevOps Engineer',
    quote:
      'I joined to prep for the CKA. The weekly labs with the mentors are what got me through it — I passed on the first try.',
  },
  {
    id: 'tanvir',
    name: 'Tanvir K.',
    role: 'Frontend Engineer',
    quote:
      'Getting real feedback on my PRs every week is the part I would miss most. It is the fastest I have improved in years.',
  },
];

const FAQS: Faq[] = [
  {
    id: 'time',
    question: 'What is the expected time commitment?',
    answer:
      'Most clubs suggest a commitment of 3-5 hours per week. This includes the weekly sync session, independent lab work, and code reviews. Each path is self-paced, allowing you to go faster if you have more bandwidth.',
  },
  {
    id: 'groups',
    question: 'How are the study groups formed?',
    answer:
      'Groups are formed based on your current skill level and time zone to ensure optimal collaboration. We typically group 4-6 engineers with one senior mentor for maximum interaction.',
  },
  {
    id: 'multiple',
    question: 'Can I join more than one club at once?',
    answer:
      'Technically yes, but we recommend focusing on one learning path at a time to truly master the material. Once you complete a certification, you can immediately enroll in your next choice.',
  },
];

const CERTS: CertGroup[] = [
  {
    id: 'aws',
    provider: 'AWS',
    certs: [
      { name: 'Cloud Practitioner', count: 14 },
      { name: 'Solutions Architect', count: 8 },
      { name: 'Developer Associate', count: 5 },
    ],
  },
  {
    id: 'cncf',
    provider: 'Kubernetes · CNCF',
    certs: [
      { name: 'KCNA', count: 7 },
      { name: 'CKA', count: 6 },
      { name: 'CKAD', count: 4 },
      { name: 'CKS', count: 2 },
    ],
  },
  {
    id: 'security',
    provider: 'Security',
    certs: [
      { name: 'CompTIA Security+', count: 6 },
      { name: 'CEH', count: 3 },
      { name: 'OSCP', count: 2 },
    ],
  },
  {
    id: 'qa',
    provider: 'QA & Testing',
    certs: [
      { name: 'ISTQB Foundation', count: 9 },
      { name: 'ISTQB Advanced', count: 3 },
    ],
  },
];

const REPOS: Repo[] = [
  {
    id: 'klubs',
    name: 'dsi-klubs',
    description: "The growth tracker you're using right now.",
    language: 'TypeScript',
    stars: 128,
    url: 'https://github.com/arBishal/DSi-Clubs',
    club: 'Frontend & Backend',
  },
  {
    id: 'k8s-lab-kit',
    name: 'k8s-lab-kit',
    description: 'Hands-on Kubernetes labs from the DevOps learning path.',
    language: 'Go',
    stars: 86,
    url: 'https://github.com/dsinnovators/k8s-lab-kit',
    club: 'DevOps',
  },
];

const resolve = <T>(data: T): Promise<T> => Promise.resolve(data);

export const landingService = {
  getStats: (): Promise<Stat[]> => resolve(STATS),
  getClubs: (): Promise<Club[]> => resolve(CLUBS),
  getTestimonials: (): Promise<Testimonial[]> => resolve(TESTIMONIALS),
  getFaqs: (): Promise<Faq[]> => resolve(FAQS),
  getCertifications: (): Promise<CertGroup[]> => resolve(CERTS),
  getRepos: (): Promise<Repo[]> => resolve(REPOS),
};
