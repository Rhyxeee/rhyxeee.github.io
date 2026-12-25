// Project 02: accepted v2.1 narrative from the Implementation Packet, transcribed verbatim.
// Do not edit wording without owner approval. No metrics, outcomes or deployment claims are added here.
// Unlike Project 01, the six contribution bullets carry no bold labels in the approved narrative, so none are invented.

import type { CaseStudy } from './types';

export const p02Path = '/projects/probate-record-collection-automation/';
export const p02DemonstrationPath = `${p02Path}demonstration/`;

export const p02: CaseStudy = {
  variant: 'detailed',
  projectId: 2,
  path: p02Path,
  meta: {
    title: 'Probate Record Collection & Automation | Mark Anthony Nene',
    description:
      'Simplifying probate-record collection and data preparation through automation and manual verification.',
  },
  eyebrow: 'Professional work / Project 02',
  /** Rendered as: before / line break / accent after. The accent word is "Collection" (approved P02-D4). */
  title: { before: 'Probate Record', accent: 'Collection', after: ' & Automation' },
  titleText: 'Probate Record Collection & Automation',
  subtitle:
    'Simplifying probate-record collection and data preparation through automation and manual verification.',
  status: 'Operational — Continuous Improvement',
  summary: {
    problem: 'Collecting probate records by hand was slow, and county systems and documents differ.',
    did: 'Started and directed an AI-assisted Python app for supported counties, and check its results against public records.',
    stands: 'In regular use. Address extraction improvements are still being tested.',
  },
  illustration: {
    label: 'Conceptual workflow illustration',
    nodes: ['Public-record collection', 'Data preparation', 'Manual quality review', 'CRM preparation'],
    caption:
      "Conceptual overview of the probate collection process. Collection across multiple counties combines automation-assisted and manual methods. This illustration does not represent the employer's actual workflow, rules, or results.",
  },
  indexTitle: 'In this case study',
  sections: [
    {
      id: 'overview',
      kind: 'prose',
      kicker: '01 / CONTEXT',
      heading: 'Overview',
      paragraphs: [
        'As a Data Manager for a real estate company, I collect and prepare probate records to support lead operations.',
        'I initiated the development of a Python-based application with AI assistance to reduce repetitive collection and data-preparation work. The application retrieves probate information from supported public court systems and organizes it into structured files for review and CRM preparation. Across multiple counties, I combine this automation-assisted collection with manual collection methods.',
      ],
    },
    {
      id: 'problem',
      kind: 'prose',
      kicker: '02 / CHALLENGE',
      heading: 'The Business Problem',
      paragraphs: [
        'Manual probate collection involves searching for cases, reviewing court documents, extracting relevant information, and preparing records in a consistent format.',
        'Differences between county systems and document structures make the process time-consuming, while incomplete or uncertain information requires additional verification before records can be used.',
      ],
    },
    {
      id: 'role',
      kind: 'contributions',
      kicker: '03 / CONTRIBUTION',
      heading: 'My Role & Contribution',
      intro: [
        'I initiated the project after identifying opportunities to automate repetitive tasks within my daily responsibilities while retaining manual quality control.',
        'My contributions include:',
      ],
      items: [
        { text: 'Defining collection requirements, data fields, and output formats.' },
        { text: 'Directing AI-assisted application development and maintenance.' },
        { text: 'Operating the application during recurring collection activities.' },
        { text: 'Reviewing extracted information against original public records.' },
        {
          text: 'Investigating discrepancies and identifying information that requires further verification or correction.',
        },
        { text: 'Evaluating and approving focused improvements when collection issues arise.' },
      ],
    },
    {
      id: 'workflow',
      kind: 'workflow',
      kicker: '04 / APPROACH',
      heading: 'How the Application Supports Operations',
      cards: [
        {
          title: 'Public-record collection',
          text: 'The application assists with case searches and retrieval of relevant probate information from supported county systems.',
        },
        {
          title: 'Data preparation',
          text: 'The application generates separate Original and Cleaned CSV files and supports consolidation of county outputs for subsequent processing.',
        },
        {
          title: 'Manual quality review',
          text: 'I compare extracted information with source records, investigate discrepancies, and identify records requiring further attention.',
        },
        {
          title: 'CRM preparation',
          text: 'After reviewing the outputs, I prepare and manually upload the records into the CRM.',
        },
      ],
      tools: {
        label: 'Tools and methods',
        text: 'Python, AI-assisted development, Google Apps Script, CSV data processing, Google Sheets, public-record verification, and DataSift CRM.',
      },
    },
    {
      id: 'value',
      kind: 'prose',
      kicker: '05 / BUSINESS VALUE',
      heading: 'Business Value',
      paragraphs: [
        'The application reduces repetitive manual collection and data-preparation work while providing a structured process for reviewing and preparing probate records.',
        'I previously initiated a Google Apps Script-based workflow to simplify recurring data preparation. The Original-to-Cleaned approach carried forward into this application, replacing the need for that standalone cleaning workflow in my daily work.',
      ],
    },
    {
      id: 'limitations',
      kind: 'status',
      kicker: '06 / STATUS',
      heading: 'Status & Limitations',
      status: 'Operational — Continuous Improvement',
      paragraphs: [
        'The application is used in my recurring probate collection responsibilities while maintenance and improvements continue.',
        'Changes to county websites can interrupt collection. I resolved a previous interruption through a repair and recovery process. Some improvements to how addresses are extracted are still being developed and tested.',
        'Manual source verification remains an essential part of the workflow, particularly when extracted information is incomplete or uncertain.',
      ],
    },
  ],
  demonstration: {
    href: p02DemonstrationPath,
    label: 'View Demonstration',
    eyebrow: 'Supporting demonstration · Synthetic examples',
    heading: 'Explore the workflow concepts',
    text: 'Explore the collection workflow and Original-to-Cleaned data preparation through fictional sources and synthetic sample data. These examples illustrate workflow concepts rather than actual employer records or performance results.',
    items: ['Collection workflow', 'Original-to-Cleaned comparison'],
    placement: 'workflow',
  },
  back: { href: '/#projects', label: 'Back to Featured Projects' },
};
