/**
 * Case studies.
 *
 * Plan rules applied:
 *  - No invented metrics; outcomes describe observable workflow/capability changes.
 *  - Previous-employment projects are labelled "Team experience" and anonymised:
 *    no employer or client names, logos, screens or architecture without permission.
 *  - Proposed stories with no approved material yet are "draft-outline": they show
 *    the planned story structure and what evidence is still needed, nothing more.
 *
 * Source for team-experience entries: Phase/Media/Meg CV.md and my CV.md.
 */

export type CaseStudyStatus = 'team-experience' | 'draft-outline'

export interface CaseStudy {
  slug: string
  title: string
  status: CaseStudyStatus
  sector: string
  technologies: string[]
  /** Service slugs this story supports. */
  services: string[]
  summary: string
  context: string
  challenge: string
  scope: string[]
  solution: string[]
  approach: string
  technicalChallenges: string[]
  outcomes: string[]
  /** For draft outlines: evidence that must be prepared before publication. */
  evidenceNeeded?: string
  /** CTA target service slug. */
  ctaService: string
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'crm-customer-service',
    title: 'Enterprise CRM customer service with two-way order integration',
    status: 'team-experience',
    sector: 'Distribution (United States)',
    technologies: ['Dynamics 365 Customer Service', 'Dataverse', 'Oracle', 'SSIS'],
    services: ['dynamics-365', 'integration-cloud'],
    summary:
      'Customer Service teams worked in Dynamics 365 while sales-order data lived in Oracle. A two-way integration brought order information into service workflows.',
    context:
      'A distribution business used Dynamics 365 Customer Service for case handling, while sales orders were mastered in an Oracle system.',
    challenge:
      'Service agents needed current order information inside CRM, and changes made during service interactions needed to flow back to the order system.',
    scope: [
      'Customer Service module customisation for sales-order data',
      'Two-way integration design and development',
      'Data migration packages',
    ],
    solution: [
      'Extended the Customer Service data model and forms to hold order context',
      'Built two-way synchronisation between Oracle and Dynamics 365 using SSIS',
      'Adjusted CRM customisations to meet integration requirements',
    ],
    approach:
      'Integration rules were agreed field by field, then delivered and validated incrementally against both systems.',
    technicalChallenges: [
      'Keeping two systems of record consistent in both directions',
      'Mapping order structures to CRM entities without duplicating ownership',
    ],
    outcomes: [
      'Agents could see order information alongside cases in one workspace',
      'Order updates moved between systems through a defined integration instead of re-keying',
    ],
    ctaService: 'dynamics-365',
  },
  {
    slug: 'compliance-training',
    title: 'Compliance training management',
    status: 'draft-outline',
    sector: 'To be confirmed',
    technologies: ['Power Apps', 'Dataverse', 'Power Automate'],
    services: ['power-platform'],
    summary:
      'Proposed story: role-based compliance training with scheduling, evidence tracking and automated reminders.',
    context: 'To be written from approved project material.',
    challenge: 'To be written from approved project material.',
    scope: ['Role-based access', 'Training scheduling', 'Evidence tracking', 'Automated reminders'],
    solution: [],
    approach: 'To be written from approved project material.',
    technicalChallenges: [],
    outcomes: [],
    evidenceNeeded: 'Role-based access model, scheduling and evidence-tracking design, reminder automation; client consent and anonymisation.',
    ctaService: 'power-platform',
  },
  {
    slug: 'supply-chain-platform',
    title: 'Supply chain platform',
    status: 'draft-outline',
    sector: 'To be confirmed',
    technologies: ['To be confirmed'],
    services: ['integration-cloud'],
    summary: 'Proposed story: full-stack engineering, integrations and deployment for a supply chain platform.',
    context: 'To be written from approved project material.',
    challenge: 'To be written from approved project material.',
    scope: ['Full-stack engineering', 'Integrations', 'Deployment'],
    solution: [],
    approach: 'To be written from approved project material.',
    technicalChallenges: [],
    outcomes: [],
    evidenceNeeded: 'Architecture overview, integration list, deployment approach; client consent and anonymisation.',
    ctaService: 'integration-cloud',
  },
  {
    slug: 'education-platform',
    title: 'CRM as the system of record for an education platform',
    status: 'team-experience',
    sector: 'Education',
    technologies: ['Dynamics 365 CE', 'Dataverse', 'Power Apps', 'Power Pages', 'Power Automate', 'React'],
    services: ['dynamics-365', 'power-platform'],
    summary:
      'Dynamics 365 and Dataverse serve as the central system of record and integration layer for staff, teachers, students and parents.',
    context:
      'A large education organisation needed one governed platform for records and processes shared by internal staff and external users.',
    challenge:
      'Different audiences (teachers, staff, students and parents) needed tailored experiences over the same data, with room to grow and future AI extensions.',
    scope: [
      'CRM entity and Dataverse data-model design',
      'Model-driven and canvas apps for internal users',
      'Power Pages portal for parents and external users',
      'Workflow automation and integrations',
    ],
    solution: [
      'Designed CRM entities and Dataverse models as the shared foundation',
      'Built model-driven and canvas apps for teachers, staff and students',
      'Delivered Power Pages experiences for parents and external users',
      'Implemented workflow automation and integration with a custom React application',
    ],
    approach:
      'Data ownership and lifecycle were defined first, so apps, portals and automation could evolve without reworking the model.',
    technicalChallenges: [
      'Serving internal and external audiences from one secure data model',
      'Preparing CRM data and processes for future agentic AI extensions',
    ],
    outcomes: [
      'Internal and external users work from the same governed records',
      'New capabilities can be added on a stable, documented data model',
    ],
    ctaService: 'dynamics-365',
  },
  {
    slug: 'platform-governance',
    title: 'Power Platform governance and CoE at enterprise scale',
    status: 'team-experience',
    sector: 'Large enterprise (Europe)',
    technologies: ['Power Platform', 'CoE Starter Kit', 'ALM Accelerator', 'Azure DevOps', 'Dataverse'],
    services: ['power-platform', 'managed-services'],
    summary:
      'Governance, Centre of Excellence tooling and CI/CD for a large organisation scaling Power Platform to many makers.',
    context:
      'A large organisation wanted to make Power Platform available broadly while keeping environments, data and solutions governed.',
    challenge:
      'Growing numbers of makers and solutions required consistent governance, safe deployments and dependable support.',
    scope: [
      'Administration of users, access and environments',
      'Maintenance and upgrades of CoE solutions',
      'CI/CD for CoE upgrades and maker solutions via ALM Accelerator',
      'Governance and compliance processes',
    ],
    solution: [
      'Maintained and upgraded Centre of Excellence solutions',
      'Implemented CI/CD for CoE upgrades and supported ALM Accelerator for makers',
      'Developed governance processes, including a compliance application',
      'Built a central hub for platform news, documentation, tools and AI capabilities',
    ],
    approach: 'Delivered within an agile fusion team alongside platform administrators.',
    technicalChallenges: ['Upgrading CoE tooling safely while it is in use', 'Making ALM approachable for citizen developers'],
    outcomes: [
      'Makers had a repeatable route to deploy solutions across environments',
      'Governance and compliance checks became an operational process',
    ],
    ctaService: 'power-platform',
  },
  {
    slug: 'contract-signature',
    title: 'Contract management with external digital signatures',
    status: 'team-experience',
    sector: 'Professional services',
    technologies: ['Power Apps', 'Power Automate', 'SharePoint', 'Adobe Sign', 'Dataverse'],
    services: ['power-platform'],
    summary: 'An internal contract solution with approval and external signing workflows, migrated toward Dataverse.',
    context: 'An organisation managed contracts through documents and email, with external parties signing separately.',
    challenge: 'Contracts needed structured capture, internal approval and external digital signature in one process.',
    scope: ['Canvas app UI and data capture', 'Approval and signing workflows', 'Migration toward Dataverse', 'Multi-organisation versions'],
    solution: [
      'Designed a canvas app for contract capture',
      'Implemented approval and Adobe Sign signing workflows',
      'Migrated the solution toward Dataverse for stronger security',
      'Separated the solution into versions for different organisations',
    ],
    approach: 'Customisation was kept controlled so each organisation’s version remained maintainable.',
    technicalChallenges: ['Supporting several organisations without forking the solution uncontrollably'],
    outcomes: ['Contract approval and signature followed one tracked process'],
    ctaService: 'power-platform',
  },
  {
    slug: 'document-approval',
    title: 'Configurable multi-level document approval',
    status: 'team-experience',
    sector: 'Enterprise',
    technologies: ['Power Apps', 'Power Automate', 'Outlook'],
    services: ['power-platform'],
    summary: 'An approval platform with configurable approval matrices, Outlook approvals and audit tracking.',
    context: 'Document approvals followed different chains depending on type and value, managed manually.',
    challenge: 'Approvals needed to follow configurable rules with a complete audit trail.',
    scope: ['Approval matrix design', 'Multi-level flows', 'Outlook-based approvals', 'Lifecycle and audit tracking'],
    solution: [
      'Implemented multi-level approval flows driven by a configurable matrix',
      'Integrated Outlook actionable approvals',
      'Designed lifecycle and audit tracking',
    ],
    approach: 'Rules were held as configuration so administrators could change approval chains without redevelopment.',
    technicalChallenges: ['Modelling variable approval chains without hard-coding them'],
    outcomes: ['Approvals followed configured rules with a recorded history'],
    ctaService: 'power-platform',
  },
  {
    slug: 'crm-cloud-migration',
    title: 'Dynamics CRM on-premise to cloud migration',
    status: 'team-experience',
    sector: 'Enterprise (Japan)',
    technologies: ['Dynamics 365 CRM', 'SSIS', 'SQL Server'],
    services: ['dynamics-365', 'integration-cloud'],
    summary: 'A team-led migration from on-premise CRM to the cloud, with integration redesigned for hybrid synchronisation.',
    context: 'An organisation moved its CRM from on-premise to the cloud while keeping reporting integrations working.',
    challenge: 'Data and integrations had to move without disrupting reporting that depended on them.',
    scope: ['One-time data migration', 'Cloud and on-premise synchronisation design', 'Post-migration maintenance'],
    solution: [
      'Led a small team through migration and integration',
      'Designed SSIS integration for cloud and on-premise synchronisation',
      'Maintained the integration for a year after migration',
    ],
    approach: 'Migration was rehearsed and validated before cut-over, with post-migration support.',
    technicalChallenges: ['Synchronising cloud CRM with on-premise reporting sources'],
    outcomes: ['CRM operated in the cloud with reporting integrations maintained'],
    ctaService: 'dynamics-365',
  },
  {
    slug: 'copilot-agents',
    title: 'Migrating a CRM bot to focused Copilot agents',
    status: 'team-experience',
    sector: 'Education',
    technologies: ['Copilot Studio', 'Dataverse', 'Bot Framework'],
    services: ['ai-copilot', 'power-platform'],
    summary: 'Advisory work splitting a legacy CRM bot into several focused Copilot Studio agents with strict knowledge boundaries.',
    context: 'An organisation ran a single legacy bot over CRM-related topics.',
    challenge: 'The bot was hard to maintain, and answers needed to stay within approved knowledge.',
    scope: ['Migration consulting', 'Multi-agent design', 'Knowledge-agent boundaries'],
    solution: [
      'Consulted on migration from Bot Framework to Copilot Studio agents',
      'Split the legacy bot into CRM-aligned agents',
      'Designed knowledge agents with strict data boundaries',
    ],
    approach: 'Research and advisory engagement, with patterns validated through prototypes.',
    technicalChallenges: ['Keeping each agent within its knowledge and data boundaries'],
    outcomes: ['A clearer, feature-based agent architecture for future development'],
    ctaService: 'ai-copilot',
  },
  {
    slug: 'crm-email-case-resolution',
    title: 'CRM email and case resolution',
    status: 'draft-outline',
    sector: 'To be confirmed',
    technologies: ['Dynamics 365 Customer Service', 'Custom pages', 'Dataverse', 'Power Automate'],
    services: ['dynamics-365'],
    summary: 'Proposed story: custom pages, Dataverse and automation for email-driven case resolution.',
    context: 'To be written from approved project material.',
    challenge: 'To be written from approved project material.',
    scope: ['Custom pages', 'Dataverse', 'Automation'],
    solution: [],
    approach: 'To be written from approved project material.',
    technicalChallenges: [],
    outcomes: [],
    evidenceNeeded: 'Approved diagrams or a recreated demo.',
    ctaService: 'dynamics-365',
  },
  {
    slug: 'digital-tax-processing',
    title: 'Digital tax processing',
    status: 'draft-outline',
    sector: 'To be confirmed',
    technologies: ['To be confirmed'],
    services: ['power-platform', 'integration-cloud'],
    summary: 'Proposed story: process modernisation, architecture and application delivery for tax processing.',
    context: 'To be written from approved project material.',
    challenge: 'To be written from approved project material.',
    scope: ['Process modernisation', 'Architecture', 'Application delivery'],
    solution: [],
    approach: 'To be written from approved project material.',
    technicalChallenges: [],
    outcomes: [],
    evidenceNeeded: 'Process before/after, architecture overview; client consent and anonymisation.',
    ctaService: 'power-platform',
  },
]

/** Homepage featured stories, as named in the plan (section 05/07). */
export const featuredCaseStudySlugs = ['crm-customer-service', 'compliance-training', 'supply-chain-platform']

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug)
}

export function caseStudiesBySlugs(slugs: string[]): CaseStudy[] {
  return slugs.map(getCaseStudy).filter((c): c is CaseStudy => Boolean(c))
}
