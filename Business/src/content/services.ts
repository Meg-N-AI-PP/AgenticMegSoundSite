/**
 * Service content — single source of truth for the mega menu, homepage
 * service cards, service pages, sitemap and structured data.
 *
 * Copy follows the plan's messaging guardrails: outcomes before technology,
 * "greater confidence" rather than guarantees, no partner-status, SLA,
 * certification or savings claims. All copy is a draft for business approval.
 */

export type IconName =
  | 'crm'
  | 'platform'
  | 'ai'
  | 'replit'
  | 'cloud'
  | 'support'
  | 'apps'
  | 'flow'
  | 'chart'
  | 'portal'
  | 'data'
  | 'agent'

export interface Capability {
  title: string
  description: string
}

export interface Faq {
  question: string
  answer: string
}

export interface ServicePage {
  slug: string
  /** Absolute path of the page. */
  href: string
  /** Short label for menus and cards. */
  name: string
  icon: IconName
  /** H1 on the service page. */
  headline: string
  /** Outcome-led one-liner used on cards and meta descriptions. */
  summary: string
  intro: string
  audience: string[]
  challenges: string[]
  outcomes: string[]
  capabilities: Capability[]
  faqs: Faq[]
  /** Case-study slugs shown as relevant evidence. */
  evidence: string[]
  ctaLabel: string
  /** Optional page-specific journey shown instead of the generic lifecycle. */
  journey?: { title: string; steps: string[] }
  /** Optional extra checklist section (e.g. Replit handover acceptance). */
  checklist?: { title: string; intro: string; items: string[] }
  /** Optional cautionary note displayed near the CTA. */
  note?: string
}

export interface ServiceCategory extends ServicePage {
  /** Card headline on the homepage. */
  cardHeadline: string
  /** Items in the mega menu. Items with href link to dedicated pages. */
  menuItems: { label: string; href?: string }[]
  children?: ServicePage[]
}

/* ───────────────────────── Power Platform capability pages ───────────────────────── */

const ppBase = '/services/power-platform'

const powerPlatformChildren: ServicePage[] = [
  {
    slug: 'power-apps',
    href: `${ppBase}/power-apps`,
    name: 'Power Apps',
    icon: 'apps',
    headline: 'Business apps your teams actually use',
    summary: 'Canvas and model-driven apps, business applications and reusable components built on Dataverse.',
    intro:
      'Replace spreadsheets, email chains and ageing tools with secure business applications that fit the way your teams work, and that your organisation can maintain after go-live.',
    audience: ['Operations and business-unit leaders', 'IT teams standardising on Power Platform', 'Organisations replacing legacy line-of-business tools'],
    challenges: [
      'Processes held together by spreadsheets and email',
      'Citizen-developer apps that have grown beyond their original design',
      'Inconsistent data and no clear ownership of business records',
    ],
    outcomes: [
      'A single, governed place to capture and manage business data',
      'Role-appropriate experiences for staff, managers and administrators',
      'Apps designed for change, with documented data models and components',
    ],
    capabilities: [
      { title: 'Model-driven apps', description: 'Data-centric apps on Dataverse with forms, views, business rules and security roles.' },
      { title: 'Canvas apps', description: 'Task-focused, pixel-controlled apps for desktop, tablet and mobile users.' },
      { title: 'Custom pages and PCF', description: 'Richer interfaces inside model-driven apps where configuration alone is not enough.' },
      { title: 'Reusable components', description: 'Component libraries and patterns that keep multiple apps consistent and maintainable.' },
      { title: 'Dataverse modelling', description: 'Tables, relationships, auditing and field-level security designed for long-term evolution.' },
      { title: 'ALM and environments', description: 'Solutions, pipelines and environment strategy so changes are tested before release.' },
    ],
    faqs: [
      { question: 'Should we use a canvas or a model-driven app?', answer: 'It depends on the data and the users. Model-driven apps suit structured, record-centric processes; canvas apps suit focused tasks and custom layouts. Many solutions combine both, and we recommend an approach during discovery.' },
      { question: 'Can you improve an app our team already built?', answer: 'Yes. We can review an existing app, its data model and its flows, then agree a scope to stabilise, extend or rebuild the parts that need it.' },
      { question: 'Do we need Dataverse?', answer: 'Not always. SharePoint or other sources can be appropriate for simple scenarios. Dataverse is usually recommended when you need relational data, security roles, auditing or growth.' },
    ],
    evidence: ['education-platform', 'contract-signature'],
    ctaLabel: 'Discuss your app',
  },
  {
    slug: 'power-automate',
    href: `${ppBase}/power-automate`,
    name: 'Power Automate',
    icon: 'flow',
    headline: 'Automate the work that slows your teams down',
    summary: 'Cloud flows, approvals, integrations and workflow optimisation with clear ownership and monitoring.',
    intro:
      'Turn repetitive, manual steps into reliable automated workflows, with approvals, notifications and integrations that are visible, monitored and easy to change.',
    audience: ['Operations leaders with manual, multi-step processes', 'Finance, HR and procurement teams with approval chains', 'IT teams consolidating scattered automations'],
    challenges: [
      'Approvals that stall in inboxes with no audit trail',
      'Re-keying data between systems',
      'Fragile flows that nobody owns or monitors',
    ],
    outcomes: [
      'Consistent, auditable approval processes',
      'Less manual data entry between connected systems',
      'Flows with error handling, ownership and documentation',
    ],
    capabilities: [
      { title: 'Approval workflows', description: 'Multi-level and matrix-based approvals in Teams, Outlook or apps, with history and reminders.' },
      { title: 'Cloud flows and integration', description: 'Connectors, HTTP actions and custom connectors linking Microsoft 365, Dataverse and third-party systems.' },
      { title: 'Document automation', description: 'Generate, route and store documents such as contracts or PDFs from templates.' },
      { title: 'Business process flows', description: 'Guided stages in model-driven apps so work follows an agreed process.' },
      { title: 'Error handling and monitoring', description: 'Retry patterns, alerts and run-history review so failures are noticed and resolved.' },
      { title: 'Flow review and optimisation', description: 'Assess existing flows for reliability, licensing impact and maintainability.' },
    ],
    faqs: [
      { question: 'Can you take over flows built by our staff?', answer: 'Yes. We typically start with a review of ownership, connections, error handling and dependencies, then agree what to stabilise or redesign.' },
      { question: 'Does Power Automate replace an integration platform?', answer: 'For many business workflows it is a good fit. For high-volume or complex integration we may recommend Azure services alongside it, and explain the trade-offs.' },
    ],
    evidence: ['document-approval', 'contract-signature'],
    ctaLabel: 'Discuss your process',
  },
  {
    slug: 'power-bi',
    href: `${ppBase}/power-bi`,
    name: 'Power BI',
    icon: 'chart',
    headline: 'Reporting your decision-makers can trust',
    summary: 'Dashboards, semantic models and business analytics connected to the systems you already use.',
    intro:
      'Give leaders and teams clear, consistent reporting built on well-designed data models, so the numbers in the meeting match the numbers in the system.',
    audience: ['Leadership teams needing consistent KPIs', 'Operations teams tracking service and pipeline health', 'Organisations consolidating spreadsheet reporting'],
    challenges: [
      'Conflicting figures across reports and spreadsheets',
      'Manual monthly reporting effort',
      'Limited visibility into CRM and operational data',
    ],
    outcomes: [
      'Shared definitions for key measures',
      'Reports refreshed from source systems rather than manual exports',
      'Dashboards designed around the decisions they support',
    ],
    capabilities: [
      { title: 'Dashboards and reports', description: 'Interactive reports for leadership, operations and service teams.' },
      { title: 'Semantic models', description: 'Reusable datasets with agreed measures, relationships and documentation.' },
      { title: 'Dataverse and CRM reporting', description: 'Reporting over Dynamics 365 and Dataverse data, including embedded visuals.' },
      { title: 'Row-level security', description: 'Ensure people see the data appropriate to their role.' },
    ],
    faqs: [
      { question: 'Can you work with our existing reports?', answer: 'Yes. We can review existing reports and models, and recommend whether to refine, consolidate or rebuild them.' },
    ],
    evidence: [],
    ctaLabel: 'Discuss your reporting',
  },
  {
    slug: 'power-pages',
    href: `${ppBase}/power-pages`,
    name: 'Power Pages',
    icon: 'portal',
    headline: 'Secure portals for customers and partners',
    summary: 'Customer, partner and self-service portals connected securely to your Dataverse data.',
    intro:
      'Let customers, partners, parents or suppliers submit requests, track progress and update information themselves, through a secure portal connected to the same data your staff use.',
    audience: ['Service organisations with external requesters', 'Membership, education and partner networks', 'Teams receiving requests by email or paper forms'],
    challenges: [
      'External requests arriving by email and re-keyed by staff',
      'No self-service view of request status',
      'Concerns about exposing internal data safely',
    ],
    outcomes: [
      'Self-service submission and status tracking',
      'Fewer manual hand-offs between external users and staff',
      'Access controlled through web roles and table permissions',
    ],
    capabilities: [
      { title: 'Self-service portals', description: 'Forms, lists and request tracking for external users.' },
      { title: 'Authentication and access', description: 'Identity provider setup, web roles and table permissions.' },
      { title: 'Dataverse integration', description: 'Portal data shared directly with internal model-driven apps and flows.' },
      { title: 'Branding and accessibility', description: 'Portals that reflect your brand and follow accessibility good practice.' },
    ],
    faqs: [
      { question: 'Is a portal secure enough for external users?', answer: 'Power Pages provides authentication, web roles and table permissions. We design the permission model with you and review it before go-live.' },
    ],
    evidence: ['education-platform'],
    ctaLabel: 'Discuss your portal',
  },
  {
    slug: 'microsoft-fabric',
    href: `${ppBase}/microsoft-fabric`,
    name: 'Microsoft Fabric',
    icon: 'data',
    headline: 'Connect your data for analytics and AI',
    summary: 'Connected data, pipelines, analytics and data engineering on Microsoft Fabric.',
    intro:
      'Microsoft Fabric is a related Microsoft data capability rather than a core Power Platform product. We use it where organisations need to bring data from CRM, applications and other sources together for analytics and AI.',
    audience: ['Organisations with data spread across several systems', 'Teams preparing data for AI and advanced analytics'],
    challenges: ['Data silos between CRM, finance and operations', 'Slow, manual data preparation for reporting'],
    outcomes: ['A clearer path from source systems to trusted analytics', 'Data foundations that can support future AI use cases'],
    capabilities: [
      { title: 'Data pipelines', description: 'Ingest and transform data from Dataverse and other sources.' },
      { title: 'Lakehouse and analytics', description: 'Organise data for reporting with Power BI and further analysis.' },
      { title: 'Dataverse link', description: 'Use Dynamics 365 and Dataverse data alongside other enterprise data.' },
    ],
    faqs: [
      { question: 'Do we need Fabric to use Power BI?', answer: 'No. Many reporting needs are met by Power BI alone. Fabric becomes relevant when you need to combine and engineer data at a larger scale.' },
    ],
    evidence: [],
    ctaLabel: 'Discuss your data',
  },
  {
    slug: 'copilot-studio',
    href: `${ppBase}/copilot-studio`,
    name: 'Copilot Studio',
    icon: 'agent',
    headline: 'Custom agents grounded in your knowledge',
    summary: 'Custom agents, knowledge integration and intelligent workflows built with Copilot Studio.',
    intro:
      'Build agents that answer from approved sources, take actions through your systems and hand over to people when needed, with clear boundaries on what each agent can see and do.',
    audience: ['Service and HR teams answering repeated questions', 'CRM teams modernising existing bots', 'Organisations piloting business AI'],
    challenges: [
      'Repeated questions consuming staff time',
      'Legacy bots that are hard to maintain',
      'Uncertainty about what data an AI agent should access',
    ],
    outcomes: [
      'Agents scoped to defined use cases and knowledge sources',
      'Actions through Power Automate and connectors with appropriate permissions',
      'Measured pilots before broader rollout',
    ],
    capabilities: [
      { title: 'Knowledge agents', description: 'Agents answering from controlled sources such as SharePoint, Dataverse or websites.' },
      { title: 'Action-taking agents', description: 'Agents that trigger flows or call APIs, with human approval where appropriate.' },
      { title: 'Bot modernisation', description: 'Plan migration from legacy bot frameworks to Copilot Studio agents.' },
      { title: 'Multi-agent design', description: 'Split broad assistants into focused agents aligned to business areas.' },
    ],
    faqs: [
      { question: 'Will an agent answer questions it should not?', answer: 'Agents are designed around specific knowledge sources and topics, and tested against expected and unexpected questions before release. Boundaries are part of the design, not an afterthought.' },
    ],
    evidence: ['copilot-agents'],
    ctaLabel: 'Discuss your agent',
  },
]

/* ───────────────────────── Service categories ───────────────────────── */

export const services: ServiceCategory[] = [
  {
    slug: 'dynamics-365',
    href: '/services/dynamics-365',
    name: 'Dynamics 365 CE',
    icon: 'crm',
    cardHeadline: 'Make Dynamics 365 work for your business',
    headline: 'Make Dynamics 365 work for your business',
    summary: 'Implementation, customisation, integration and support for Dynamics 365 Sales and Customer Service.',
    intro:
      'We help organisations improve sales, customer service and business operations through Dynamics 365 Customer Engagement: implementation, customisation, integration and ongoing support.',
    audience: ['IT and CRM leaders', 'Sales and customer-service leaders', 'Organisations migrating or upgrading CRM'],
    challenges: [
      'A CRM that no longer matches how the business works',
      'Customisations that are risky to change or upgrade',
      'Customer data disconnected from other systems',
      'On-premise or legacy CRM that needs to move to the cloud',
    ],
    outcomes: [
      'A CRM aligned with your sales and service processes',
      'Customisations built for safe upgrades and long-term change',
      'Customer data connected to the systems that need it',
      'Clear environments, solutions and release governance',
    ],
    capabilities: [
      { title: 'CRM applications', description: 'Sales, Customer Service, case management, queues, routing and SLAs.' },
      { title: 'Customisation', description: 'C# plugins, custom APIs, JavaScript, PCF, custom pages, forms and command bar.' },
      { title: 'Data and automation', description: 'Dataverse models, migration, Power Automate and business process flows.' },
      { title: 'Security and ALM', description: 'Roles, teams, environments, solutions, pipelines, testing and release governance.' },
      { title: 'Integration and support', description: 'REST APIs, Azure, third-party applications, troubleshooting and optimisation.' },
    ],
    faqs: [
      { question: 'Do you work with existing Dynamics 365 implementations?', answer: 'Yes. Much of our work involves improving, extending or stabilising existing implementations, including those built by other partners.' },
      { question: 'Can you migrate us from on-premise CRM?', answer: 'Our team has experience with on-premise to cloud migrations, including data migration and integration redesign. We start with an assessment of customisations and integrations.' },
      { question: 'Which Dynamics 365 apps do you cover?', answer: 'Our focus is Customer Engagement: Sales, Customer Service and custom model-driven apps on Dataverse. We do not currently offer Finance & Operations implementation.' },
    ],
    evidence: ['crm-customer-service', 'crm-cloud-migration'],
    ctaLabel: 'Discuss your CRM',
    menuItems: [
      { label: 'Sales' },
      { label: 'Customer Service' },
      { label: 'CRM customisation' },
      { label: 'Integration and migration' },
      { label: 'Support' },
    ],
  },
  {
    slug: 'power-platform',
    href: ppBase,
    name: 'Power Platform',
    icon: 'platform',
    cardHeadline: 'Transform processes into intelligent digital solutions',
    headline: 'Transform business processes into intelligent digital solutions',
    summary: 'Power Apps, Power Automate, Power BI, Power Pages, Copilot Studio and related Microsoft Fabric capabilities.',
    intro:
      'From a single approval workflow to an enterprise platform with governance and ALM, we design and build Power Platform solutions that are connected, secure and maintainable.',
    audience: ['Operations leaders', 'IT teams scaling Power Platform', 'Centres of Excellence and governance teams'],
    challenges: [
      'Manual processes and disconnected tools',
      'Growing numbers of apps and flows without governance',
      'Limited visibility into operational data',
    ],
    outcomes: [
      'Connected apps, automation and reporting on a shared data foundation',
      'Governance, environment strategy and ALM that support scale',
      'Solutions your team can understand and maintain',
    ],
    capabilities: [
      { title: 'Apps, automation and portals', description: 'Power Apps, Power Automate and Power Pages delivered as connected solutions.' },
      { title: 'Analytics and data', description: 'Power BI reporting and, where appropriate, Microsoft Fabric data foundations.' },
      { title: 'Agents', description: 'Copilot Studio agents connected to your processes and knowledge.' },
      { title: 'Governance and CoE', description: 'Environment strategy, DLP policies, CoE tooling and maker enablement.' },
      { title: 'ALM and CI/CD', description: 'Solution pipelines and automated deployments across environments.' },
    ],
    faqs: [
      { question: 'Can you help us govern Power Platform at scale?', answer: 'Yes. Our team has experience with CoE tooling, environment strategy, ALM and maker support in large organisations.' },
      { question: 'Is Microsoft Fabric part of Power Platform?', answer: 'Fabric is a related Microsoft data platform rather than a core Power Platform product. We include it here because it often supports Power BI and data-heavy solutions.' },
    ],
    evidence: ['platform-governance', 'education-platform', 'document-approval'],
    ctaLabel: 'Discuss your project',
    menuItems: powerPlatformChildren.map((c) => ({ label: c.name, href: c.href })),
    children: powerPlatformChildren,
  },
  {
    slug: 'ai-copilot',
    href: '/services/ai-copilot',
    name: 'AI & Copilot',
    icon: 'ai',
    cardHeadline: 'Turn AI into real business value',
    headline: 'Turn AI into real business value',
    summary: 'Copilot adoption, business-specific agents, knowledge assistants and AI-powered workflows.',
    intro:
      'We focus on business use cases rather than generic chatbots: practical agents, assistants and AI-powered workflows connected to approved data, with permissions, human oversight and evaluation built in.',
    audience: ['AI adoption and innovation teams', 'Service and operations leaders', 'IT leaders responsible for secure data access'],
    challenges: [
      'Unclear where AI would add genuine value',
      'Concerns about data access, accuracy and oversight',
      'Pilots that never reach real users',
    ],
    outcomes: [
      'A prioritised set of AI use cases with clear scope',
      'Agents and workflows connected to approved data sources',
      'Permissions, human approvals, evaluation and monitoring by design',
    ],
    capabilities: [
      { title: 'AI readiness assessment', description: 'Identify and prioritise opportunities, data readiness and risks.' },
      { title: 'Microsoft Copilot adoption', description: 'Plan and support Copilot rollout alongside governance and training.' },
      { title: 'Business-specific agents', description: 'Agents and knowledge assistants built for defined business processes.' },
      { title: 'AI-powered workflows', description: 'Document processing, CRM service assistants and AI steps in automation.' },
      { title: 'MCP integration', description: 'Connect AI tools to business systems via Model Context Protocol where appropriate.' },
      { title: 'Safety and oversight', description: 'Permissions, human approvals, evaluation and monitoring for AI solutions.' },
    ],
    faqs: [
      { question: 'Where should we start with AI?', answer: 'Usually with a short assessment of candidate use cases, the data they need and the risks involved, followed by a focused pilot with measurable acceptance criteria.' },
      { question: 'How do you keep AI solutions safe?', answer: 'By limiting data access to approved sources, applying least-privilege permissions, keeping people in the loop for consequential actions, and evaluating responses before and after release.' },
    ],
    evidence: ['copilot-agents'],
    ctaLabel: 'Discuss your AI use case',
    menuItems: [
      { label: 'Copilot adoption' },
      { label: 'AI agents' },
      { label: 'Knowledge assistants' },
      { label: 'AI automation' },
      { label: 'Integration' },
    ],
  },
  {
    slug: 'replit',
    href: '/services/replit',
    name: 'Replit Enablement',
    icon: 'replit',
    cardHeadline: 'Build with Replit. Own what you build.',
    headline: 'Build with Replit. Own what you build.',
    summary: 'Turn AI-built Replit applications into maintainable, production-ready software you own.',
    intro:
      'We help customers use Replit effectively and turn AI-built applications into maintainable, production-ready software, so you can keep developing and supporting the solution after handover.',
    audience: ['Founders and product owners', 'Teams with an AI-built prototype', 'Organisations reviewing Replit costs or hosting'],
    challenges: [
      'A working prototype that is hard to extend or trust',
      'No source control, tests or repeatable deployment',
      'Rising AI-generation or hosting costs',
      'Dependence on a single person or tool to make changes',
    ],
    outcomes: [
      'A reviewed, stabilised codebase in a repository you own',
      'Automated build, test and deployment to suitable infrastructure',
      'Evidence-based recommendations on cost and hosting',
      'Documentation and training for a maintainable handover',
    ],
    capabilities: [
      { title: 'Development support', description: 'Prompting guidance, requirements, feature implementation, debugging and application recovery.' },
      { title: 'Architecture and quality', description: 'Review code, data model, dependencies, authentication, testing, security and technical debt.' },
      { title: 'CI/CD and cloud', description: 'Customer-owned Git repository; automated build, test and deploy; staging and production on Azure or a suitable alternative.' },
      { title: 'Integration', description: 'REST APIs, databases, Microsoft services, CRM and third-party systems.' },
      { title: 'Cost optimisation', description: 'Assess AI usage, repeated generation, hosting and workload, then recommend evidence-based savings.' },
      { title: 'Knowledge transfer', description: 'Documentation, training, deployment runbook and maintainable handover.' },
    ],
    journey: {
      title: 'Recommended customer journey',
      steps: [
        'Assess the current Replit application',
        'Agree the improvement scope',
        'Stabilise the code',
        'Establish source control and CI/CD',
        'Deploy to suitable infrastructure',
        'Validate integrations',
        'Train and hand over',
      ],
    },
    checklist: {
      title: 'Handover acceptance',
      intro: 'Before we consider a handover complete, we agree that:',
      items: [
        'You have agreed access to the repository, cloud environment and relevant documentation, and secrets are not committed to code.',
        'Build and deployment can be repeated by your team, and environment configuration and rollback are documented.',
        'Known limitations, recurring costs, dependencies and security concerns are recorded.',
        'Your team receives training or a recorded walkthrough where agreed.',
      ],
    },
    note: 'Migration away from Replit or reduced costs are not always possible. We assess platform dependencies and workload before recommending changes.',
    faqs: [
      { question: 'Do we have to leave Replit?', answer: 'No. Many customers continue to use Replit for development. We help you decide what should stay, what should move, and why, based on your workload and costs.' },
      { question: 'Who owns the code?', answer: 'You do. We work in a repository you control, and source-code rights are agreed in the engagement terms.' },
    ],
    evidence: [],
    ctaLabel: 'Get Replit expert support',
    menuItems: [
      { label: 'Development support' },
      { label: 'CI/CD and cloud' },
      { label: 'Integration' },
      { label: 'Cost optimisation' },
      { label: 'Handover' },
    ],
  },
  {
    slug: 'integration-cloud',
    href: '/services/integration-cloud',
    name: 'Integration & Cloud',
    icon: 'cloud',
    cardHeadline: 'Connect your systems. Simplify your operations.',
    headline: 'Connect your systems. Simplify your operations.',
    summary: 'Azure, Microsoft 365, APIs, DevOps and ALM connecting CRM, apps and data.',
    intro:
      'A supporting capability across Dynamics 365, Power Platform, Replit and AI work: we connect systems, automate deployments and secure access so your solutions work together.',
    audience: ['IT and integration teams', 'Organisations running CRM alongside ERP or finance systems', 'Teams without repeatable deployments'],
    challenges: [
      'Duplicate data entry between CRM, ERP and other systems',
      'Integrations that fail silently',
      'Manual, risky deployments',
    ],
    outcomes: [
      'Reliable, monitored integrations between key systems',
      'Repeatable deployments across environments',
      'Identity and secrets managed with least privilege',
    ],
    capabilities: [
      { title: 'Azure and Microsoft 365', description: 'Cloud applications, Azure Functions and App Service, SharePoint, Teams and Microsoft Graph.' },
      { title: 'Integration', description: 'REST APIs, webhooks, connectors, CRM/ERP synchronisation and migrations.' },
      { title: 'DevOps and ALM', description: 'GitHub Actions, Azure DevOps, environment strategy, solution pipelines and deployment.' },
      { title: 'Identity and security', description: 'Entra ID, least-privilege access, authentication, secrets and governance.' },
    ],
    faqs: [
      { question: 'Which systems can you integrate with Dynamics 365?', answer: 'Our team has integrated CRM with systems including SAP, Oracle, Dynamics AX and event streams. We confirm the approach after reviewing the interfaces available.' },
    ],
    evidence: ['crm-cloud-migration'],
    ctaLabel: 'Discuss your integration',
    menuItems: [{ label: 'Azure' }, { label: 'Microsoft 365' }, { label: 'APIs' }, { label: 'DevOps and ALM' }],
  },
  {
    slug: 'managed-services',
    href: '/services/managed-services',
    name: 'Managed Services',
    icon: 'support',
    cardHeadline: 'Reliable support. Continuous improvement.',
    headline: 'Reliable support. Continuous improvement.',
    summary: 'Maintenance, enhancements, health checks and governance for existing business applications.',
    intro:
      'We support existing business applications, integrations and agreed cloud components, combining issue resolution with a managed backlog of improvements.',
    audience: ['Organisations without in-house Power Platform or CRM capacity', 'Teams inheriting solutions from previous partners'],
    challenges: [
      'No clear owner for production issues',
      'Enhancement requests piling up',
      'Solutions drifting from good practice over time',
    ],
    outcomes: [
      'Clear triage and resolution of incidents',
      'A prioritised, visible enhancement backlog',
      'Regular health reviews and controlled releases',
    ],
    capabilities: [
      { title: 'Incident triage and fixes', description: 'Investigate and resolve issues according to agreed priorities.' },
      { title: 'Maintenance', description: 'Platform updates, dependency changes and housekeeping.' },
      { title: 'Health reviews', description: 'Periodic reviews of performance, security, licensing and maintainability.' },
      { title: 'Enhancement backlog', description: 'Plan, estimate and deliver improvements through controlled releases.' },
      { title: 'Governance', description: 'Documentation, change approval and reporting cadence.' },
    ],
    note: 'Coverage, support hours, priorities, response targets, escalation and exclusions are defined in each service agreement.',
    faqs: [
      { question: 'What support hours do you offer?', answer: 'Support coverage and response targets are agreed per engagement, based on your needs and our confirmed capacity.' },
      { question: 'Can you support solutions we did not build?', answer: 'Yes, usually after an initial health review so we both understand the solution and its risks.' },
    ],
    evidence: ['platform-governance'],
    ctaLabel: 'Discuss ongoing support',
    menuItems: [{ label: 'Maintenance' }, { label: 'Enhancements' }, { label: 'Health checks' }, { label: 'Governance' }],
  },
]

/* ───────────────────────── Helpers ───────────────────────── */

export function getService(slug: string): ServiceCategory | undefined {
  return services.find((s) => s.slug === slug)
}

export function getPowerPlatformCapability(slug: string): ServicePage | undefined {
  return powerPlatformChildren.find((c) => c.slug === slug)
}

export const powerPlatformCapabilities = powerPlatformChildren

/** All service pages (categories + Power Platform capabilities). */
export const allServicePages: ServicePage[] = services.flatMap((s) => [s, ...(s.children ?? [])])

/** Options for the inquiry form's "service of interest" field. */
export const serviceInterestOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.name })),
  { value: 'mai', label: 'MAI (product early access)' },
  { value: 'not-sure', label: 'Not sure yet' },
] as const
