import intelliFitImage from '@/assets/images/intellifit.png'
import cognipillImage from '@/assets/images/cognipill.png'
import atlasGif from '@/assets/images/atlas_demo_gif.gif'
import kcnabadge from '@/assets/badges/KCNA_badge.png'
import type { StaticImageData } from 'next/image'

export type Certification = {
  name: string
  issuer?: string
  issuedAt?: string
  credentialUrl?: string
  badgeImage?: StaticImageData
  mark?: string
}

export type ProjectEntry = {
  title: string
  category: string
  visual: string
  mark: string
  description: string
  highlights?: string[]
  technologies: readonly string[]
  link: string
  image?: StaticImageData
  isHidden?: boolean
}

export const portfolioContent = {
  heroComponent: {
    herotext: 'N. Pardines',
    monogram: 'NP',
  },
  person: {
    name: 'Nicholo Pardines',
    email: 'nicholo.pardines@outlook.com',
    location: 'Quezon City, Philippines',
  },
  metadata: {
    title: 'Nicholo Pardines | Software Engineer',
    description: 'Portfolio of Nicholo Pardines, Software Engineer at GCash.',
  },
  skipLink: 'Skip to content',
  nav: {
    ariaLabel: 'Primary navigation',
    links: [
      { href: '#about', label: 'About' },
      { href: '#experience', label: 'Experience' },
      { href: '#certifications', label: 'Certifications' },
      { href: '#projects', label: 'Projects' },
      { href: '#skills', label: 'Skills' },
    ],
  },
  navigation: {
    projects: 'View Projects',
    linkedin: 'Open LinkedIn',
    linkedinUrl: 'https://www.linkedin.com/in/nicholo-pardines-303501364',
  },
  hero: {
    headingStart: 'Software Engineer · Fintech',
    upperText: 'Software Engineer | Spring Boot | React | Linux',
    headlineBefore: 'I build ',
    headlineAccent: 'Spring Boot and React systems',
    headlineAfter: ' for fintech products.',
    summary:
      'React, TypeScript, and Java in fintech. Recent work covers OAuth, REST APIs, and release tooling.',
    specialties: ['OAuth / JWT', 'REST APIs', 'React + TypeScript'],
    terminal: {
      windowTitle: 'portfolio@main',
      prompt: '$',
      entries: [
        {
          command: 'git status',
          commandTokens: [{ text: 'git', tone: 'accent' }, { text: ' status', tone: 'default' }],
          output: [
            [{ text: 'On branch main', tone: 'muted' }],
            [{ text: 'Your branch is up to date.', tone: 'success' }],
          ],
        },
        {
          command: 'docker compose up',
          commandTokens: [{ text: 'docker', tone: 'accent' }, { text: ' compose up', tone: 'default' }],
          output: [
            [{ text: '✔ ', tone: 'success' }, { text: 'database', tone: 'default' }],
            [{ text: '✔ ', tone: 'success' }, { text: 'backend', tone: 'default' }],
            [{ text: '✔ ', tone: 'success' }, { text: 'frontend', tone: 'default' }],
          ],
        },
        {
          command: './gradlew test',
          commandTokens: [{ text: './gradlew', tone: 'accent' }, { text: ' test', tone: 'default' }],
          output: [[{ text: 'BUILD SUCCESSFUL', tone: 'success' }]],
        },
        {
          command: 'pnpm build',
          commandTokens: [{ text: 'pnpm', tone: 'accent' }, { text: ' build', tone: 'default' }],
          output: [[{ text: '✓ ', tone: 'success' }, { text: 'Compiled successfully', tone: 'success' }]],
        },
        {
          command: 'gh workflow run deploy.yml',
          commandTokens: [{ text: 'gh', tone: 'accent' }, { text: ' workflow run ', tone: 'default' }, { text: 'deploy.yml', tone: 'muted' }],
          output: [[{ text: '✓ ', tone: 'success' }, { text: 'Deployment started', tone: 'success' }]],
        },
        {
          command: 'curl https://api.example.com/health',
          commandTokens: [{ text: 'curl', tone: 'accent' }, { text: ' ', tone: 'default' }, { text: 'https://api.example.com/health', tone: 'accent' }],
          output: [[
            { text: '{', tone: 'muted' },
            { text: '"status"', tone: 'accent' },
            { text: ': ', tone: 'muted' },
            { text: '"UP"', tone: 'success' },
            { text: '}', tone: 'muted' },
          ]],
        },
      ],
    },
  },
  about: {
    eyebrow: '01 / Profile',
    title: 'About',
    paragraphs: [
      'I write web apps and backend services that stay readable after the first release. Day to day that means auth, APIs, and shipping changes without breaking existing flows.',
      'I take API specs, sequence diagrams, and product requirements and turn them into working software, with clear interfaces and careful requirement analysis.',
    ],
    interestsTitle: 'Areas of Interest',
    interests: [
      'Full-stack web development',
      'Backend services and APIs',
      'System design and architecture',
      'Business process automation',
    ],
  },
  experience: {
    eyebrow: '02 / Track record',
    title: 'Experience',
    entries: [
      {
        company: 'GCash',
        role: 'Software Engineer',
        period: 'June 16, 2025 - Present',
        accomplishments: [
          'Implemented OAuth2/JWT authentication and authorization for distributed backend services, integrating an external identity provider while keeping migration paths compatible.',
          'Built REST APIs for internal administration with pagination, filtering, validation, and unit tests.',
          'Added feature flags and configurable security middleware so frontend and backend releases can roll out by environment.',
          'Worked with product and engineering partners to turn API specs, sequence diagrams, and requirements into shipped services.',
          'Refactored code, raised test coverage, adjusted deployment config, and fixed production issues as they appeared.',
          'Covered the delivery path end to end: requirements analysis, implementation, reviews, testing, QA support, and rollout.',
        ],
      },
      {
        company: 'Power Sector Assets and Liabilities Management Corporation',
        role: 'Software Development Intern',
        period: 'June 2024 - July 2024',
        accomplishments: [
          'Led a team of interns on an Expo React Native inventory-tracking app used across 80+ power-plant inventory audit operations.',
          'Shipped mobile automations that cut device-acquisition costs by 40% by running site inspections on low-cost Android phones.',
        ],
      },
    ],
  },
  projects: {
    eyebrow: '04 / Selected work',
    title: 'Projects',
    highlightsLabel: 'What shipped',
    bottomHighlight: 'Project Link',
    codeLabel: 'Project details',
    liveLabel: 'View project',
    entries: [
      {
        title: 'Atlas Knowledge Base',
        category: 'Self-hosted RAG workspace',
        visual: 'atlas',
        mark: 'AT',
        description:
          'Self-hosted AI knowledge workspace and RAG engine. Upload documents up to 80MB, build vector indexes, and chat with citations that point back to source passages. Runs locally by default.',
        highlights: [
          'Local-first by default: Ollama models (Qwen and nomic-embed-text) on your machine, with optional cloud providers when you choose them.',
          'PostgreSQL pgvector store with HNSW indexing, document chunking, and workspace embedding identity checks.',
          'Spring Boot 3 ingestion pipeline with PENDING / PROCESSING / COMPLETE / FAILED states and Flyway migrations.',
          'Chat UI with citations that link to the exact source passages used in the answer.',
        ],
        technologies: ['Spring Boot 3', 'Java 21', 'Next.js', 'TypeScript', 'PostgreSQL', 'pgvector', 'Ollama', 'Docker'],
        link: 'https://github.com/nicknitride/atlas-knowledge-base-notebooklm-alt',
        image: atlasGif,
        isHidden: false,
      },
      {
        title: 'IntelliFit',
        category: 'Full-stack web application',
        visual: 'fitness',
        mark: 'IF',
        description:
          'Fitness web app for logging meals, workouts, and goals. Session auth, daily nutrition tracking, exercise history, and JSON backup/restore on a Docker Compose stack.',
        highlights: [
          'Log calories and macros (protein, carbs, fats), and search or add custom foods.',
          'Record routines with sets, reps, weight, distance, and duration.',
          'Track daily targets for calories, protein, weight, and height on a profile dashboard.',
          'Import/export JSON backups. Stack: Nginx UI, Express TypeScript API, PostgreSQL, Docker Compose.',
        ],
        technologies: ['React', 'TypeScript', 'Vite', 'Express.js', 'PostgreSQL', 'Docker', 'Tailwind CSS'],
        link: 'https://github.com/nicknitride/intellifit_project',
        image: intelliFitImage,
        isHidden: false,
      },
      {
        title: 'CogniPill',
        category: 'Research & hardware prototype',
        visual: 'health',
        mark: 'CP',
        description:
          'Hardware and software pill-dispensing prototype explored for older adults who need clearer, safer medication routines.',
        highlights: [
          'Hardware and software prototype aimed at medication compliance for older adults.',
          'High-contrast UI, visual prompts, and simplified navigation for accessibility.',
          'Iterated with user feedback and accessibility guidelines through usability testing.',
        ],
        technologies: ['Figma', 'User research', 'Usability testing', 'Accessibility'],
        link: 'https://canva.link/izu6aeqgo0q2hym',
        image: cognipillImage,
        isHidden: false,
      },
      {
        title: 'Airline Ticket System',
        category: 'Web application',
        visual: 'travel',
        mark: 'AL',
        description:
          'A Django-based airline ticket system built as part of a Python web-development course.',
        technologies: ['Python', 'Django'],
        link: '',
        isHidden: true,
      },
      {
        title: 'Dockerized Portfolio Site',
        category: 'Developer experience',
        visual: 'deploy',
        mark: 'DX',
        description:
          'A personal portfolio site packaged for repeatable deployment using Docker.',
        technologies: ['Docker', 'Web deployment'],
        link: '',
        isHidden: true,
      },
    ],
  },
  skills: {
    eyebrow: '05 / Toolkit',
    title: 'Technical Skills',
    categories: [
      { category: 'Languages', skills: ['TypeScript', 'Python', 'Java', 'Bash'] },
      { category: 'Web Development', skills: ['React', 'Node.js', 'Django', 'REST APIs', 'Spring Boot'] },
      { category: 'Data', skills: ['MySQL', 'PostgreSQL'] },
      { category: 'Tools', skills: ['Docker', 'Figma', 'Git'] },
    ],
  },
  certifications: {
    eyebrow: '03 / Credentials',
    title: 'Certifications',
    credentialEyebrow: 'Credential',
    issuerLabel: 'Issued by',
    issuedAtLabel: 'Issued',
    credentialLabel: 'View {name} credential',
    entries: [
      {
        name: 'OCA 8',
        issuedAt: '2025',
        issuer: 'Oracle',
        mark: 'OCA',
        credentialUrl:
          'https://catalog-education.oracle.com/ords/certview/sharebadge?id=B7BB67DE24C8FDEE4E0B1B27E99ACD24661165BEEC432C9AC1C98C9817CF9206',
      },
      {
        name: 'KCNA',
        issuedAt: '2025',
        issuer: 'The Linux Foundation',
        mark: 'KCNA',
        badgeImage: kcnabadge,
        credentialUrl: 'https://www.credly.com/badges/6b6f01a9-3075-42cf-9097-47f4a1036982',
      },
    ] as readonly Certification[],
  },
  contact: {
    title: 'Open to software engineering roles',
    description:
      'Open to software engineering roles and collaborative projects.',
    emailLabel: 'Email',
    footerMessage: 'Back to top',
    footer: `© ${new Date().getFullYear()} Nicholo Pardines. All rights reserved.`,
  },
} as const
