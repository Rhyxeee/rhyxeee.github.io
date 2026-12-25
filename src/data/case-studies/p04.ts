// Project 04: accepted v2.1 narrative from the Implementation Packet, transcribed verbatim.
// Do not edit wording without owner approval. No metrics, outcomes, automation or verification claims are added here.
// The approved narrative has FIVE sections (there is no "The Business Problem" section) and its contribution bullets carry no
// bold labels, so none are invented. Section kickers follow the P01-P03 convention (presentation labels, not narrative).
//
// Presentation additions (not narrative): the compact variant (owner-approved Option A), the three hero nodes, the hero caption and
// the demonstration preview are the owner-approved wording from the P04 implementation brief of 2026-12-18.

import type { CaseStudy } from './types';

export const p04Path = '/projects/kpi-tracking-reporting-improvements/';
export const p04DemonstrationPath = `${p04Path}demonstration/`;

export const p04: CaseStudy = {
  variant: 'compact',
  projectId: 4,
  path: p04Path,
  meta: {
    title: 'KPI Tracking & Reporting Improvements | Mark Anthony Nene',
    description:
      'Refining a Google Sheets KPI tracker to simplify data entry, organize reporting summaries, and support routine performance monitoring.',
  },
  eyebrow: 'Professional work / Project 04',
  /** Rendered as: copper accent, then the rest of the title on the same line flow. The copper accent phrase is "KPI Tracking" (owner-approved). */
  title: { before: '', accent: 'KPI Tracking', after: ' & Reporting Improvements' },
  titleText: 'KPI Tracking & Reporting Improvements',
  subtitle:
    'Refining a Google Sheets KPI tracker to simplify data entry, organize reporting summaries, and support routine performance monitoring.',
  status: 'Operational — Ongoing Use',
  summary: {
    problem: 'Daily KPI entries needed a simpler layout and clearer summaries.',
    did: 'Worked with management to simplify the sheet, improve formulas and organize summaries.',
    stands: 'In ongoing use. Friday checks confirm entries are submitted, not that they are accurate.',
  },
  illustration: {
    label: 'Conceptual workflow illustration',
    nodes: ['Manual data entry', 'Formula-driven reporting', 'Weekly KPI monitoring'],
    caption:
      "Conceptual overview of the KPI reporting workflow. This illustration does not represent the employer's actual tracker, formulas, or results.",
  },
  sections: [
    {
      id: 'overview',
      kind: 'prose',
      kicker: '01 / CONTEXT',
      heading: 'Overview',
      paragraphs: [
        'As a Data Manager for a real estate company, I use a Google Sheets KPI tracker to record and monitor data collection and calling activities.',
        'I collaborated with management to refine the existing tracker, focusing on simpler spreadsheet layouts, improved formulas, and clearer reporting summaries based on operational requirements.',
      ],
    },
    {
      id: 'role',
      kind: 'contributions',
      kicker: '02 / CONTRIBUTION',
      heading: 'My Role & Contribution',
      intro: 'My contributions include:',
      items: [
        { text: 'Simplifying spreadsheet layouts and data-entry areas.' },
        { text: 'Improving formulas and reducing manual input requirements through linked calculations.' },
        { text: 'Organizing daily, weekly, and monthly reporting summaries.' },
        { text: 'Supporting county-level reporting for probate and foreclosure collection.' },
        { text: 'Recording daily collection counts and reviewing KPI submission completeness every Friday.' },
      ],
    },
    {
      id: 'workflow',
      kind: 'workflow',
      kicker: '03 / APPROACH',
      heading: 'How the Tracker Works',
      cards: [
        {
          title: 'Manual data entry',
          text: 'I enter daily probate and foreclosure collection counts by county, while the caller records their own calling activity.',
        },
        {
          title: 'Formula-driven reporting',
          text: 'Linked formulas organize recorded information into county-level totals and weekly, monthly, and year-to-date summaries. Separate reporting views support data collection and caller activity monitoring.',
        },
        {
          title: 'Weekly KPI monitoring',
          text: "Every Friday, I review my own and the caller's KPI submissions to check that the required entries have been recorded.",
        },
      ],
      tools: {
        label: 'Tools and methods',
        text: 'Google Sheets, spreadsheet formulas, data aggregation, spreadsheet organization, and KPI monitoring.',
      },
    },
    {
      id: 'value',
      kind: 'prose',
      kicker: '04 / BUSINESS VALUE',
      heading: 'Business Value',
      paragraphs: [
        'The refinements provide a more organized approach to recording and reviewing operational information. Formula-driven summaries simplify the aggregation of daily entries and make reporting information easier to review across different periods.',
      ],
    },
    {
      id: 'limitations',
      kind: 'status',
      kicker: '05 / STATUS',
      heading: 'Status & Limitations',
      status: 'Operational — Ongoing Use',
      paragraphs: [
        'The tracker continues to support daily data entry, reporting summaries, and weekly KPI monitoring.',
        'Weekly KPI checks focus on submission completeness rather than independent verification of reported calling activity.',
      ],
    },
  ],
  demonstration: {
    href: p04DemonstrationPath,
    label: 'View Demonstration',
    eyebrow: 'Supporting demonstration · Synthetic example',
    heading: 'Explore the sample KPI tracker',
    text: 'Explore a static snapshot of a fictional workbook showing manual data entry, formula-driven reporting, and submission completeness.',
    items: ['Sample data-entry grid', 'Reporting summaries and completeness checks'],
    placement: 'workflow',
    ariaLabel: 'Sample KPI tracker demonstration',
  },
  back: { href: '/#projects', label: 'Back to Featured Projects' },
};
