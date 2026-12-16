/**
 * Company, approach, engagement and MAI copy. Draft for business approval.
 */

export const deliveryLifecycle = [
  {
    step: 'Discover',
    description: 'Understand requirements, constraints, users and existing systems.',
    deliverables: 'Discovery notes, priorities and open questions',
  },
  {
    step: 'Design',
    description: 'Agree the proposal, architecture, scope, estimate and milestones.',
    deliverables: 'Solution design, scope, estimate and milestone plan',
  },
  {
    step: 'Build',
    description: 'Engineering and AI-assisted implementation with regular demonstrations.',
    deliverables: 'Working increments and demo sessions',
  },
  {
    step: 'Validate',
    description: 'Testing, security review and user acceptance.',
    deliverables: 'Test results, review findings and sign-off',
  },
  {
    step: 'Deploy',
    description: 'Controlled release with documentation.',
    deliverables: 'Release, runbook and configuration records',
  },
  {
    step: 'Support',
    description: 'Knowledge transfer and agreed maintenance.',
    deliverables: 'Handover, training and support arrangements',
  },
] as const

export const humanReviewNote =
  'AI tools accelerate repetitive work. People remain accountable at every stage: designs are reviewed, code is tested, and releases are approved before they reach your users.'

export const whyChooseUs = [
  { title: 'Microsoft-first expertise', description: 'Connected CRM, apps, automation, data and AI on the Microsoft platform, rather than disconnected tools.' },
  { title: 'Responsible AI acceleration', description: 'AI-assisted engineering for speed on repetitive work, with human accountability, testing and quality controls.' },
  { title: 'Transparent estimates', description: 'Clear scope, honest estimates, milestone visibility and change control, for greater confidence in cost and timeline.' },
  { title: 'Customer ownership', description: 'Maintainable architecture, documentation, agreed source-code rights and knowledge transfer.' },
  { title: 'Security and maintainability', description: 'Least-privilege access, governed environments and solutions designed for long-term change.' },
  { title: 'Long-term support', description: 'Managed services for maintenance, enhancements and health reviews after go-live.' },
] as const

export const engagementModels = [
  {
    name: 'Project-Based Delivery',
    description:
      'Discovery, defined scope, milestones, estimates, implementation, validation, deployment, documentation and handover.',
    points: ['Agreed scope and milestones', 'Estimates with change control', 'Documentation and handover included'],
  },
  {
    name: 'Managed Services',
    description:
      'Ongoing maintenance, troubleshooting, enhancements, health checks and controlled releases.',
    points: ['Coverage and response targets agreed per contract', 'Prioritised enhancement backlog', 'Regular health reviews'],
  },
] as const

export const businessChallenges = [
  { need: 'Improve or customise CRM', service: 'dynamics-365' },
  { need: 'Automate manual processes', service: 'power-platform' },
  { need: 'Adopt business AI', service: 'ai-copilot' },
  { need: 'Connect applications and data', service: 'integration-cloud' },
  { need: 'Improve an AI-built application', service: 'replit' },
  { need: 'Maintain existing systems', service: 'managed-services' },
  { need: 'Create tailored business modules', service: 'mai' },
] as const

/** Text-only technology strip. Product names only, no logos, no implied partnership. */
export const technologies = [
  'Dynamics 365',
  'Power Apps',
  'Power Automate',
  'Power BI',
  'Power Pages',
  'Microsoft Fabric',
  'Copilot Studio',
  'Azure',
  'Dataverse',
  'Microsoft 365',
  'Replit',
] as const

export const mission =
  'Help businesses transform through Dynamics 365, Power Platform and AI, combining Microsoft ecosystem expertise with modern engineering to deliver connected, maintainable solutions.'

export const vision =
  'Organisations of every size running on connected business systems they understand, trust and own.'

export interface TeamMember {
  name: string
  role: string
  bio: string
  certifications: string[]
  linkedin?: string
  /** True until the profile is approved for publication. */
  draft: boolean
}

/** Profile drafted from the CV in Phase/Media. Requires approval before publication. */
export const team: TeamMember[] = [
  {
    name: 'Meg',
    role: 'Senior Power Platform & Dynamics 365 CE Consultant',
    bio:
      '8+ years delivering Dynamics 365 Customer Engagement and Power Platform solutions across the full lifecycle: requirements, design, customisation, integration, deployment and support, from implementation and cloud migrations to enterprise governance, CoE and Copilot Studio agent design.',
    certifications: ['Microsoft Certified: Power Platform Developer Associate (PL-400)'],
    linkedin: 'https://www.linkedin.com/in/hoaakameg/',
    draft: true,
  },
]

export const mai = {
  name: 'MAI',
  tagline: 'Your ideas. Your business. Your platform.',
  headline: 'Don’t adapt your business to software. Build software around your business.',
  description:
    'MAI is an AI-native, customisable CRM and business application platform. Describe the process you need, and the platform helps create the business module around it.',
  status: 'In development · seeking early adopters and design partners',
  flow: [
    'Business idea',
    'AI-assisted design',
    'CRM foundation',
    'Custom module',
    'Validate and refine',
    'Connected systems',
  ],
  /** Conceptual demo, clearly labelled as such until verified on the product. */
  conceptPrompt:
    'Create a leave management system where employees submit requests, managers approve them and HR tracks annual leave balances.',
  conceptOutput: {
    entities: ['Employee', 'Leave request', 'Leave balance', 'Leave type'],
    screens: ['Submit request', 'Manager approvals', 'HR balance overview'],
    workflows: ['Request → manager approval → balance update', 'Annual balance reset'],
  },
} as const
