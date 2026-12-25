// Project 01: accepted v2.1 narrative from the Implementation Packet, transcribed verbatim.
// Do not edit wording without owner approval. No metrics, outcomes or deployment claims are added here.

import type { CaseStudy } from './types';

export const p01Path = '/projects/crm-workflow-management-improvement/';
export const p01DemonstrationPath = `${p01Path}demonstration/`;

export const p01: CaseStudy = {
  variant: 'detailed',
  projectId: 1,
  path: p01Path,
  meta: {
    title: 'CRM Workflow Management & Improvement | Mark Anthony Nene',
    description:
      'Improving lead organization, follow-up processes, and data quality through structured CRM administration.',
  },
  eyebrow: 'Professional work / Project 01',
  /** Rendered as: before / line break / accent after (matches the accepted composition). */
  title: { before: 'CRM Workflow', accent: 'Management', after: ' & Improvement' },
  titleText: 'CRM Workflow Management & Improvement',
  subtitle:
    'Improving lead organization, follow-up processes, and data quality through structured CRM administration.',
  status: 'Operational — Continuous Improvement',
  summary: {
    problem: 'Lead handling needed clearer steps: repeat contacts, overlapping queues, inconsistent records and unresolved tasks.',
    did: 'Worked with management and the calling team to set up clearer CRM workflows and filters, and investigated issues.',
    stands: 'In daily use and still improving. Some lead-retention work still awaits full testing.',
  },
  illustration: {
    label: 'Conceptual workflow illustration',
    nodes: [
      'Lead qualification',
      'Organization and follow-up',
      'Review and coordination',
      'Data quality and troubleshooting',
    ],
    caption:
      "Illustrative concepts from the approved narrative; not the employer's actual workflow sequence, rules, or results.",
  },
  indexTitle: 'In this case study',
  sections: [
    {
      id: 'overview',
      kind: 'prose',
      kicker: '01 / CONTEXT',
      heading: 'Overview',
      paragraphs: [
        'As a Data Manager for a real estate company, I manage day-to-day CRM operations and improve workflows that support lead management and calling activities.',
        'My responsibilities include maintaining organized records, configuring workflow rules, reviewing system changes, and investigating operational issues.',
      ],
    },
    {
      id: 'problem',
      kind: 'prose',
      kicker: '02 / CHALLENGE',
      heading: 'The Business Problem',
      paragraphs: [
        'Effective lead management requires more than maintaining a property database. Records must be classified, qualified, assigned, and reviewed throughout the calling process.',
        'Several areas required clearer procedures, including the handling of previously contacted leads, overlapping calling queues, inconsistent record information, and unresolved task assignments.',
      ],
    },
    {
      id: 'role',
      kind: 'contributions',
      kicker: '03 / CONTRIBUTION',
      heading: 'My Role & Contribution',
      intro:
        'I work with management and the calling team to translate business requirements into practical CRM configurations. I also identify operational problems and propose improvements based on my day-to-day responsibilities.',
      items: [
        {
          label: 'Workflow development',
          text: 'Collaborated with the caller to identify gaps in post-call handling, proposed an organized holding structure, and configured the workflow according to established business requirements.',
        },
        {
          label: 'Lead qualification',
          text: 'Configured and reviewed calling filters and record classifications to support established eligibility criteria.',
        },
        {
          label: 'Process improvement',
          text: 'Defined requirements, directed implementation, and reviewed configurations for additional lead-retention and follow-up workflows.',
        },
        {
          label: 'Conflict resolution',
          text: 'Identified overlapping lead eligibility and contributed to safeguards intended to reduce unnecessary repeat outreach.',
        },
        {
          label: 'CRM administration and data quality',
          text: 'Maintained workflow configurations, investigated conflicting task assignments and record discrepancies, and supported the team with troubleshooting and public-record verification.',
        },
      ],
    },
    {
      id: 'workflow',
      kind: 'workflow',
      kicker: '04 / APPROACH',
      heading: 'How the Workflows Support Operations',
      cards: [
        {
          title: 'Lead qualification and organization',
          text: 'Saved filters, statuses, and tags help organize property records according to their eligibility and stage in the calling process.',
        },
        {
          title: 'Follow-up and review',
          text: 'Holding stages and scheduled review tasks provide a structured process for managing records that require further attention after calling.',
        },
        {
          title: 'Lead retention and workflow coordination',
          text: 'Additional configurations support the review of previously contacted leads and are designed to reduce conflicts between calling workflows.',
        },
        {
          title: 'Data quality and troubleshooting',
          text: 'Manual record checks and investigations help identify inconsistent information, conflicting assignments, and workflow issues that require correction or further review.',
        },
      ],
      tools: {
        label: 'Tools and methods',
        text: 'DataSift CRM, spreadsheet-based record comparison, public-record research, workflow configuration, and process documentation.',
      },
    },
    {
      id: 'value',
      kind: 'prose',
      kicker: '05 / BUSINESS VALUE',
      heading: 'Business Value',
      paragraphs: [
        'These configurations provide a more structured approach to organizing leads, scheduling reviews, and managing follow-up activities.',
        'They also help the calling team identify records requiring attention and provide a framework for investigating conflicting workflow conditions.',
        'My responsibilities have developed from guided CRM administration into broader day-to-day system management, configuration review, and operational problem-solving.',
      ],
    },
    {
      id: 'limitations',
      kind: 'status',
      kicker: '06 / STATUS',
      heading: 'Status & Limitations',
      status: 'Operational — Continuous Improvement',
      paragraphs: [
        'Routine CRM administration and established calling workflows support ongoing operations. Selected lead-retention configurations have been completed within their defined scope, while caller release and end-to-end operational validation remain pending.',
        'Overlap safeguards cover the reviewed workflows but have not been demonstrated to eliminate all duplicate outreach. No quantified improvements in calling performance, revenue, or operational costs are claimed.',
      ],
    },
  ],
  demonstration: {
    href: p01DemonstrationPath,
    label: 'View Demonstration',
    eyebrow: 'Supporting demonstration · Synthetic examples',
    heading: 'Explore the workflow concepts',
    text: 'The separately accepted demonstration explains the selected workflow concepts using fictional examples, not actual employer records or performance results.',
    items: ['Lead-lifecycle diagram', 'Eligibility comparison'],
    placement: 'workflow',
  },
  back: { href: '/#projects', label: 'Back to Featured Projects' },
};
