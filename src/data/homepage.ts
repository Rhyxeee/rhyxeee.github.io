// Approved homepage content. Wording is owner-approved; do not edit it without owner approval.

import { p01Path } from './case-studies/p01';
import { p02Path } from './case-studies/p02';
import { p03Path } from './case-studies/p03';
import { p04Path } from './case-studies/p04';
import { p05Path } from './case-studies/p05';

export const person = {
  name: 'Mark Anthony Nene',
  email: 'markanthony.nene18@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mark-anthony-nene',
  github: 'https://github.com/Rhyxeee',
} as const;

export const meta = {
  title: 'Mark Anthony Nene | CRM Operations & Data Management Specialist',
  description:
    'I help businesses maintain reliable data, streamline CRM workflows, and simplify repetitive processes through practical automation.',
  canonical: 'https://rhyxeee.github.io/',
} as const;

/** Section ids double as in-page navigation targets. */
export const sectionIds = {
  top: 'top',
  main: 'main',
  projects: 'projects',
  experience: 'experience',
  about: 'about',
  contact: 'contact',
} as const;

export const nav = [
  { label: 'Home', href: `#${sectionIds.top}`, section: sectionIds.top },
  { label: 'Projects', href: `#${sectionIds.projects}`, section: sectionIds.projects },
  { label: 'Experience', href: `#${sectionIds.experience}`, section: sectionIds.experience },
  { label: 'About', href: `#${sectionIds.about}`, section: sectionIds.about },
] as const;

export const hero = {
  eyebrow: 'DATA OPERATIONS · WORKFLOW IMPROVEMENT · CRM',
  headline: ['CRM Operations &', 'Data Management', 'Specialist'] as const, // middle line is copper
  description:
    'I help businesses maintain reliable data, streamline CRM workflows, and simplify repetitive processes through practical automation.',
  primaryCta: { label: 'Explore My Work', href: `#${sectionIds.projects}` },
  secondaryCta: { label: 'Contact Me', href: `#${sectionIds.contact}` },
  resumeCta: { label: 'Download résumé', href: '/Mark_Anthony_Nene_Resume.pdf' },
  portraitAlt: 'Mark Anthony Nene seated and smiling in a dark business suit',
} as const;

export interface Project {
  id: number;
  /** Title split so the approved copper phrase can be highlighted; joined text is the full title. */
  title: { before: string; accent: string; after: string };
  status: string;
  description: string;
  diagram: [string, string, string];
  contribution: string;
  workflow: string;
  /** Optional case-study destination. Set only for projects whose case-study page exists; no placeholder links. */
  caseStudy?: { href: string };
}

export const projects: Project[] = [
  {
    id: 1,
    title: { before: '', accent: 'CRM Workflow', after: ' Management & Improvement' },
    status: 'Operational — Continuous Improvement',
    description:
      'Managing and improving real estate CRM workflows through lead qualification, structured follow-up, record verification, and operational troubleshooting.',
    diagram: ['Lead qualification', 'Follow-up & review', 'Record verification'],
    contribution:
      'Configured and reviewed calling filters, workflow rules, and record classifications; investigated conflicting assignments and record discrepancies.',
    workflow:
      'Saved filters, statuses, and tags support lead qualification. Holding stages and scheduled reviews organize follow-up activities.',
    caseStudy: { href: p01Path },
  },
  {
    id: 2,
    title: { before: '', accent: 'Probate Record', after: ' Collection & Automation' },
    status: 'Operational — Continuous Improvement',
    description:
      'An AI-assisted Python application I initiated to simplify probate-record collection, organize extracted data, and support manual verification before CRM entry.',
    diagram: ['Court records', 'Original / Cleaned CSV', 'Manual verification'],
    contribution:
      'Defined collection requirements and output formats, directed AI-assisted development, and reviewed extracted information against source records.',
    workflow:
      'Retrieve relevant probate information, produce Original and Cleaned CSV files, consolidate outputs, and manually verify records before CRM entry.',
    caseStudy: { href: p02Path },
  },
  {
    id: 3,
    title: { before: '', accent: 'Foreclosure Record', after: ' Collection & Automation' },
    status: 'Operational — Continuous Improvement',
    description:
      'An AI-assisted application I initiated to simplify foreclosure-record collection, support case-to-property cross-checking, and prepare structured data for manual verification before CRM entry.',
    diagram: ['Court cases', 'Property cross-check', 'Cleaned CSV & review'],
    contribution:
      'Defined collection and verification requirements, directed AI-assisted development, and reviewed extracted property information against supporting records.',
    workflow:
      'Collect foreclosure cases, cross-check property details, generate Cleaned CSV outputs, and manually verify before CRM entry.',
    caseStudy: { href: p03Path },
  },
  {
    id: 4,
    title: { before: '', accent: 'KPI Tracking', after: ' & Reporting Improvements' },
    status: 'Operational — Ongoing Use',
    description:
      'Collaborative improvements to an existing Google Sheets KPI tracker through simplified layouts, formula-driven summaries, and routine submission monitoring.',
    diagram: ['Daily entries', 'Formula-driven summaries', 'Weekly review'],
    contribution:
      'Collaborated with management to simplify spreadsheet layouts, improve formulas, and organize reporting summaries.',
    workflow:
      'Daily entries feed formula-driven summaries; weekly reviews check whether required KPI submissions have been recorded.',
    caseStudy: { href: p04Path },
  },
  {
    id: 5,
    title: { before: 'Personal ', accent: 'Daily Workflow', after: ' Tracker' },
    status: 'Operational — Personal Use',
    description:
      'A Google Sheets checklist I created to organize recurring work responsibilities, track task completion, and centralize procedural references within a reusable workflow.',
    diagram: ['Task groups', 'Completion tracking', 'Checklist reset'],
    contribution:
      'Organized recurring tasks, checkboxes, procedural references, and requirements for a reusable reset function.',
    workflow:
      'Group daily tasks, mark completion, and manually activate the checklist reset to prepare for the next shift.',
    caseStudy: { href: p05Path },
  },
];

export const projectTitle = (p: Project) => `${p.title.before}${p.title.accent}${p.title.after}`;

export type GlanceIcon = 'collect' | 'crm' | 'monitor' | 'audio' | 'annotate' | 'review';

export interface Role {
  key: 'manager' | 'processor';
  period: string;
  company: string;
  dates: string;
  title: string;
  description: string;
  glance: { icon: GlanceIcon; label: string }[];
  duties: { title: string; detail: string }[];
}

export const roles: Role[] = [
  {
    key: 'manager',
    period: 'Current role',
    company: 'GSH Property Group',
    dates: 'February 2026 – Present',
    title: 'Data Manager',
    description:
      'I manage CRM operations and real estate data workflows, supporting the business through data collection, quality control, workflow management, investigative research, and operational reporting.',
    glance: [
      { icon: 'collect', label: 'Collect & verify' },
      { icon: 'crm', label: 'Manage CRM workflows' },
      { icon: 'monitor', label: 'Monitor & improve' },
    ],
    duties: [
      { title: 'CRM operations', detail: 'Manage lead qualification, follow-up workflows, and CRM configurations.' },
      { title: 'Data collection & automation', detail: 'Collect probate and foreclosure records using automated and manual workflows.' },
      { title: 'Data quality & validation', detail: 'Clean records, verify source information, and investigate discrepancies.' },
      { title: 'Investigative research', detail: 'Conduct deep prospecting and public-record research.' },
      { title: 'KPI tracking & reporting', detail: 'Maintain operational trackers and review reporting completeness.' },
      { title: 'Process improvement', detail: 'Identify workflow issues, refine procedures, and document processes.' },
    ],
  },
  {
    key: 'processor',
    period: 'Previous role',
    company: 'Lifewood Data Technology',
    dates: 'November 2021 – November 2022',
    title: 'Data Processor',
    description:
      'Processed and segmented audio using Praat, labeled speech and sound intervals, aligned transcriptions with audio timestamps, and reviewed annotations for quality.',
    glance: [
      { icon: 'audio', label: 'Segment audio' },
      { icon: 'annotate', label: 'Annotate & align' },
      { icon: 'review', label: 'Review quality' },
    ],
    duties: [
      { title: 'Audio segmentation', detail: 'Segmented audio using Praat.' },
      { title: 'Annotation', detail: 'Labeled speech and sound intervals.' },
      { title: 'Transcription alignment', detail: 'Aligned transcriptions with audio timestamps.' },
      { title: 'Quality review', detail: 'Reviewed annotations and validated data.' },
    ],
  },
];

export const about = {
  portraitAlt: 'Mark Anthony Nene smiling and pointing toward himself with both index fingers',
  paragraphs: [
    'With a background in Applied Mathematics and hands-on experience in data management, I enjoy understanding how systems work, identifying inefficiencies, and finding practical ways to improve them.',
    'My professional experience in real estate data operations has strengthened my interest in CRM management, workflow automation, data quality, and process improvement.',
    'I value accuracy, continuous learning, and practical solutions. Rather than simply completing repetitive tasks, I look for opportunities to make processes more reliable, organized, and efficient.',
    'I continue to develop my skills in data analytics, automation, and business operations, with the goal of helping businesses make better use of their data and systems.',
  ],
  education: {
    heading: 'Education',
    degree: 'Bachelor of Science in Applied Mathematics',
    school: 'Cavite State University',
    date: 'July 2026',
    dateTime: '2026-07',
  },
  capabilities: [
    { title: 'CRM Operations', detail: 'Workflow management, configuration, record management.' },
    { title: 'Data Management', detail: 'Data collection, cleaning, validation, quality control.' },
    { title: 'Workflow Automation & Improvement', detail: 'Requirements definition, AI-assisted implementation, output validation.' },
    { title: 'Investigative Research', detail: 'Deep prospecting, public-record research, information verification.' },
    { title: 'Operational Reporting & KPI Tracking', detail: 'KPI tracking, spreadsheet reporting, operational monitoring.' },
    { title: 'Process Improvement', detail: 'Workflow optimization, troubleshooting, SOP documentation.' },
  ],
} as const;

export const contact = {
  summary:
    'For opportunities in data management, CRM operations, and workflow improvement, feel free to get in touch.',
  links: [
    { kind: 'email', label: 'Send me an email', detail: person.email, href: `mailto:${person.email}` },
    { kind: 'external', label: 'LinkedIn', detail: 'Professional profile', href: person.linkedin },
    { kind: 'external', label: 'GitHub', detail: 'Technical projects', href: person.github },
  ],
} as const;
