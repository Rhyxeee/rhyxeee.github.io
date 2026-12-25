// Project 03: accepted v2.1 narrative from the Implementation Packet, transcribed verbatim.
// Do not edit wording without owner approval. No metrics, outcomes or deployment claims are added here.
// As in Project 02, the contribution bullets carry no bold labels in the approved narrative, so none are invented.
//
// Presentation additions (not narrative): the five workflow cards are shown as the owner-approved connected vertical workflow (DP-3).
// Its role labels, the manual-collection note and the illustrative review decision are conceptual presentation only; they add
// no production rule, no automated upload and no claim about legal title or ownership.

import type { CaseStudy } from './types';

export const p03Path = '/projects/foreclosure-record-collection-automation/';
export const p03DemonstrationPath = `${p03Path}demonstration/`;

export const p03: CaseStudy = {
  variant: 'detailed',
  projectId: 3,
  path: p03Path,
  meta: {
    title: 'Foreclosure Record Collection & Automation | Mark Anthony Nene',
    description:
      'Simplifying foreclosure-record collection through automation, property cross-checking, and manual verification.',
  },
  eyebrow: 'Professional work / Project 03',
  /** Rendered as: before / line break / accent after. The copper accent word is "Collection" (approved DP-1). */
  title: { before: 'Foreclosure Record', accent: 'Collection', after: ' & Automation' },
  titleText: 'Foreclosure Record Collection & Automation',
  subtitle:
    'Simplifying foreclosure-record collection through automation, property cross-checking, and manual verification.',
  status: 'Operational — Continuous Improvement',
  summary: {
    problem: 'Each court case has to be matched to the right property, and details can be incomplete or uncertain.',
    did: 'Started and directed an AI-assisted app to collect cases and support property checks, and verify results against county auditor records.',
    stands: 'In regular use, with some matching improvements still to be validated. It supports research and does not prove legal ownership.',
  },
  illustration: {
    label: 'Conceptual workflow illustration',
    nodes: [
      'Foreclosure case collection',
      'Property cross-checking',
      'Structured data preparation',
      'Manual verification',
      'CRM preparation',
    ],
    caption:
      "Conceptual overview of the foreclosure collection process. Collection across multiple counties combines automation-assisted and manual methods. This illustration does not represent the employer's actual workflow, rules, or results.",
    // Manual verification continues to CRM preparation only on the ready path, so no unconditional arrow follows node 4.
    noConnectorAfter: [4],
  },
  indexTitle: 'In this case study',
  sections: [
    {
      id: 'overview',
      kind: 'prose',
      kicker: '01 / CONTEXT',
      heading: 'Overview',
      paragraphs: [
        'As a Data Manager for a real estate company, I collect and prepare foreclosure records to support lead operations.',
        'I initiated the development of an AI-assisted application to reduce repetitive collection work and support verification of the relationship between foreclosure cases and their associated properties.',
        'The application retrieves foreclosure information from supported public court systems and generates structured CSV outputs for review and CRM preparation. Across multiple counties, I combine this automation-assisted collection with manual collection methods.',
      ],
    },
    {
      id: 'problem',
      kind: 'prose',
      kicker: '02 / CHALLENGE',
      heading: 'The Business Problem',
      paragraphs: [
        'Preparing foreclosure records requires more than identifying relevant court cases. Property information must also be checked against supporting documents and county records to help establish that each case corresponds to the intended property.',
        'Differences between county systems, incomplete information, and uncertain property details can make this process time-consuming and require additional investigation.',
      ],
    },
    {
      id: 'role',
      kind: 'contributions',
      kicker: '03 / CONTRIBUTION',
      heading: 'My Role & Contribution',
      intro: [
        'I initiated the project to simplify recurring foreclosure collection while incorporating additional document checks and retaining manual quality control.',
        'My contributions include:',
      ],
      items: [
        { text: 'Defining collection requirements, verification procedures, and output formats.' },
        { text: 'Directing AI-assisted application development and maintenance.' },
        { text: 'Operating the application for individual counties or all supported counties.' },
        {
          text: 'Reviewing extracted property information against county auditor records and available supporting documents.',
        },
        { text: 'Investigating discrepancies and identifying opportunities for further improvement.' },
      ],
    },
    {
      id: 'workflow',
      kind: 'workflow',
      kicker: '04 / APPROACH',
      heading: 'How the Application Supports Operations',
      cards: [
        {
          title: 'Foreclosure case collection',
          text: 'The application retrieves foreclosure information from supported county court systems, reducing repetitive manual searches.',
        },
        {
          title: 'Property cross-checking',
          text: 'The collection workflow incorporates additional document-checking procedures intended to help establish the relationship between foreclosure cases and their associated properties. These checks support further investigation when property information is incomplete or uncertain.',
        },
        {
          title: 'Structured data preparation',
          text: 'Unlike my probate collection workflow, this application directly generates Cleaned CSV outputs for review and CRM preparation.',
        },
        {
          title: 'Manual verification',
          text: "I cross-check collected information against county auditor records before preparing it for CRM entry. When a generated reference link does not work, I search the county auditor's website directly to continue the verification process.",
        },
        {
          title: 'CRM preparation',
          text: 'After reviewing the outputs, I prepare and manually upload the records into the CRM.',
        },
      ],
      tools: {
        label: 'Tools and methods',
        text: 'AI-assisted development, public-record collection, document cross-checking, county auditor research, CSV data processing, and DataSift CRM.',
      },
      connected: {
        disclosure: 'A conceptual overview of the collection and review activities, not a fixed production sequence.',
        steps: [
          {
            actor: 'application',
            tag: 'Application support',
            manualNote: {
              label: 'Manual collection',
              text: 'Some collection is performed manually, outside the application.',
            },
          },
          { actor: 'application', tag: 'Application support' },
          { actor: 'application', tag: 'Application output' },
          { actor: 'manual', tag: 'Human review' },
          { actor: 'manual', tag: 'Reviewed records only · Manual action' },
        ],
        decision: {
          stepIndex: 3,
          heading: 'Illustrative review outcomes',
          note: 'Only the ready path continues to step 05. A held case does not proceed to upload.',
          ready: { title: 'Ready after review', text: 'Continue to step 05: manual CRM preparation.' },
          held: { title: 'Hold for investigation', text: 'Seek supporting evidence and re-evaluate. Do not release.' },
        },
      },
    },
    {
      id: 'value',
      kind: 'prose',
      kicker: '05 / BUSINESS VALUE',
      heading: 'Business Value',
      paragraphs: [
        'The application reduces repetitive foreclosure-record collection and preparation work while supporting additional property-related document checks.',
        'The workflow extends beyond basic record collection by incorporating verification procedures that were not part of my earlier manual process, while retaining human oversight before records enter the CRM.',
      ],
    },
    {
      id: 'limitations',
      kind: 'status',
      kicker: '06 / STATUS',
      heading: 'Status & Limitations',
      status: 'Operational — Continuous Improvement',
      paragraphs: [
        'The application is used in my recurring foreclosure collection responsibilities while maintenance and improvements continue.',
        'Selected property-matching enhancements have been developed and tested separately, with further validation remaining necessary.',
        'Manual verification continues to be an essential part of the workflow, particularly when property details are uncertain or source references require additional investigation. The application supports property research but does not establish legal ownership or title.',
      ],
    },
  ],
  demonstration: {
    href: p03DemonstrationPath,
    label: 'View Demonstration',
    eyebrow: 'Supporting demonstration · Synthetic examples',
    heading: 'Explore the workflow concepts',
    text: 'Explore how foreclosure case evidence is compared with candidate property information through four fictional examples. These examples illustrate verification and review concepts rather than actual employer records or performance results.',
    items: ['Collection and verification workflow', 'Case-to-property matching comparison'],
    placement: 'workflow',
  },
  back: { href: '/#projects', label: 'Back to Featured Projects' },
};
