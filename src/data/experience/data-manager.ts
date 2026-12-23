import { p01Path } from '../case-studies/p01';
import { p02Path } from '../case-studies/p02';
import { p03Path } from '../case-studies/p03';
import { p04Path } from '../case-studies/p04';
import { p05Path } from '../case-studies/p05';

export const dataManagerPath = '/experience/data-manager/';
export type RoleIconName = 'records' | 'crm' | 'layers' | 'validate' | 'research' | 'report' | 'process' | 'book' | 'clock' | 'arrow' | 'back' | 'plus';

interface IconEntry {
  icon: RoleIconName;
  title: string;
}
interface Disclosure extends IconEntry {
  detail: string;
}
interface Responsibility extends Disclosure {
  summary: string;
}

export const overview = {
  status: 'Current role',
  title: 'Data Manager',
  company: 'GSH Property Group',
  period: 'February 2026 – Present · Remote',
  paragraphs: [
    'I manage CRM operations and real estate data workflows, supporting the business through data collection, quality control, workflow management, investigative research, and operational reporting.',
    'My responsibilities have expanded from routine data management to independently managing core CRM workflows, identifying operational issues, implementing process improvements, and supporting management with practical data solutions.',
  ],
};

export const glance: Disclosure[] = [
  { icon: 'records', title: 'Collect & verify', detail: 'Public records & data quality' },
  { icon: 'crm', title: 'Manage CRM workflows', detail: 'Records, processes & coordination' },
  { icon: 'report', title: 'Monitor & improve', detail: 'Reporting & process refinement' },
];

export const responsibilities: Responsibility[] = [
  {
    icon: 'crm', title: 'CRM operations',
    summary: 'Manage lead qualification, follow-up workflows, and CRM configurations.',
    detail: 'Configure and review saved filters, record classifications, follow-up workflows, and task assignments. Investigate operational issues and coordinate improvements with management and the calling team.',
  },
  {
    icon: 'records', title: 'Data collection & automation',
    summary: 'Collect probate and foreclosure records using automated and manual workflows.',
    detail: 'Collect probate and foreclosure records across multiple counties using automation-assisted and manual collection methods.',
  },
  {
    icon: 'validate', title: 'Data quality & validation',
    summary: 'Clean records, verify source information, and investigate discrepancies.',
    detail: 'Standardize records, cross-check information against source documents and county auditor records, and investigate discrepancies before CRM preparation.',
  },
  {
    icon: 'research', title: 'Investigative research',
    summary: 'Conduct deep prospecting and public-record research.',
    detail: 'Conduct deep prospecting and cross-source research to clarify property ownership, contact information, and unresolved records.',
  },
  {
    icon: 'report', title: 'KPI tracking & reporting',
    summary: 'Maintain operational trackers and review reporting completeness.',
    detail: 'Record collection activity, maintain spreadsheet reporting summaries, and review weekly KPI submission completeness.',
  },
  {
    icon: 'process', title: 'Process improvement',
    summary: 'Identify workflow issues, refine procedures, and document processes.',
    detail: 'Identify recurring operational challenges, refine existing procedures, and develop practical solutions to organize and improve workflows.',
  },
];

export const pipeline: Disclosure[] = [
  { icon: 'records', title: 'Collect', detail: 'Retrieve relevant public records through supported automation and manual collection.' },
  { icon: 'layers', title: 'Prepare', detail: 'Organize extracted information into consistent, CRM-ready formats.' },
  { icon: 'validate', title: 'Validate', detail: 'Cross-check information against source records and identify discrepancies requiring further review.' },
  { icon: 'crm', title: 'Manage', detail: 'Prepare reviewed records for CRM entry, update records and workflows, and coordinate caller handoff.' },
];

export const ongoingResponsibilities: Disclosure[] = [
  { icon: 'research', title: 'Investigate', detail: 'Investigate ownership, contact, and record discrepancies using public records and cross-source checks. Refer uncertain information back for appropriate review.' },
  { icon: 'report', title: 'Monitor & improve', detail: 'Review reporting completeness, identify workflow issues, and refine relevant procedures or configurations.' },
];

interface RelatedProject extends IconEntry {
  capability: string;
  description: string;
  path: string;
}
export const relatedProjects = {
  P01: {
    icon: 'crm', title: 'CRM Workflow Management & Improvement', capability: 'CRM administration',
    description: 'Managing and improving real estate CRM workflows through lead qualification, structured follow-up, record verification, and operational troubleshooting.',
    path: p01Path,
  },
  P02: {
    icon: 'records', title: 'Probate Record Collection & Automation', capability: 'Data collection & automation',
    description: 'An AI-assisted Python application I initiated to simplify probate-record collection, organize extracted data, and support manual verification before CRM entry.',
    path: p02Path,
  },
  P03: {
    icon: 'validate', title: 'Foreclosure Record Collection & Automation', capability: 'Automation & verification',
    description: 'An AI-assisted application I initiated to simplify foreclosure-record collection, support case-to-property cross-checking, and prepare structured data for manual verification before CRM entry.',
    path: p03Path,
  },
  P04: {
    icon: 'report', title: 'KPI Tracking & Reporting Improvements', capability: 'Operational reporting',
    description: 'Collaborative improvements to an existing Google Sheets KPI tracker through simplified layouts, formula-driven summaries, and routine submission monitoring.',
    path: p04Path,
  },
  P05: {
    icon: 'book', title: 'Personal Daily Workflow Tracker', capability: 'Process organization',
    description: 'A Google Sheets checklist I created to organize recurring work responsibilities, track task completion, and centralize procedural references within a reusable workflow.',
    path: p05Path,
  },
} satisfies Record<string, RelatedProject>;

interface Contribution {
  problem: string;
  contribution: string;
  value: string;
  projects: (keyof typeof relatedProjects)[];
}
export const contributions: Contribution[] = [
  {
    problem: 'Complex CRM follow-up and record organization',
    contribution: 'Reviewed and configured workflows according to business requirements.',
    value: 'Supports structured lead management and follow-up.',
    projects: ['P01'],
  },
  {
    problem: 'Repetitive public-record collection',
    contribution: 'Initiated automation projects, defined requirements, and reviewed extracted information against source records.',
    value: 'Reduces repetitive collection and preparation work while retaining manual quality control.',
    projects: ['P02', 'P03'],
  },
  {
    problem: 'Manual KPI reporting requirements',
    contribution: 'Collaborated with management to refine spreadsheet layouts, formulas, and summaries.',
    value: 'Simplifies reporting and supports routine monitoring.',
    projects: ['P04'],
  },
  {
    problem: 'Procedures requiring clarification',
    contribution: 'Revised existing county-specific SOPs, instructions, and field mappings.',
    value: 'Supports more consistent task execution.',
    projects: [],
  },
  {
    problem: 'Organization of recurring responsibilities',
    contribution: 'Created a reusable personal workflow tracker.',
    value: 'Centralizes tasks, procedural references, and completion tracking.',
    projects: ['P05'],
  },
];

export const businessValue: Disclosure[] = [
  { icon: 'clock', title: 'Operational efficiency', detail: 'Reduce repetitive collection and data-preparation work.' },
  { icon: 'validate', title: 'Data quality', detail: 'Support reliable records through validation and cross-source verification.' },
  { icon: 'layers', title: 'Process consistency', detail: 'Support structured workflows and documented procedures.' },
  { icon: 'report', title: 'Operational visibility', detail: 'Organize KPI information for routine monitoring and review.' },
];

interface Capability extends IconEntry {
  tools: string[];
}
export const capabilities: Capability[] = [
  { icon: 'crm', title: 'CRM administration', tools: ['DataSift (REISift)', 'Workflow configuration', 'Record management'] },
  { icon: 'layers', title: 'Data management', tools: ['Google Sheets', 'CSV processing', 'Data cleaning & validation'] },
  { icon: 'process', title: 'Automation & process improvement', tools: ['Requirements definition', 'AI-assisted development', 'Output validation'] },
  { icon: 'research', title: 'Research & verification', tools: ['Public records', 'County court & auditor systems', 'Cross-source verification'] },
  { icon: 'report', title: 'Operational reporting', tools: ['Spreadsheet formulas', 'KPI tracking', 'Reporting summaries'] },
  { icon: 'book', title: 'Process documentation', tools: ['SOP revision', 'Workflow organization', 'Procedural guidance'] },
];
