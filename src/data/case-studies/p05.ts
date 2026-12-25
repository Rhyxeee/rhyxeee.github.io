import type { CaseStudy } from './types';

export const p05Path = '/projects/personal-daily-workflow-tracker/';
export const p05DemonstrationPath = `${p05Path}demonstration/`;

export const p05: CaseStudy = {
  variant: 'compact',
  projectId: 5,
  path: p05Path,
  meta: {
    title: 'Personal Daily Workflow Tracker | Mark Anthony Nene',
    description: 'Organizing recurring work responsibilities through a reusable Google Sheets checklist.',
  },
  eyebrow: 'Professional work / Project 05',
  title: { before: 'Personal ', accent: 'Daily Workflow', after: ' Tracker' },
  titleText: 'Personal Daily Workflow Tracker',
  subtitle: 'Organizing recurring work responsibilities through a reusable Google Sheets checklist.',
  status: 'Operational — Personal Use',
  summary: {
    problem: 'Daily tasks, procedures and links needed one organized place.',
    did: 'Built a Google Sheets checklist with grouped tasks, checkboxes and notes, and defined an AI-assisted reset function.',
    stands: 'In my daily use.',
  },
  illustration: {
    label: 'Conceptual workflow illustration',
    nodes: ['Task organization', 'Completion tracking', 'Checklist reset'],
    caption: 'Conceptual overview of a reusable personal checklist. The supporting demonstration uses fictional tasks and procedure references.',
  },
  sections: [
    {
      id: 'overview',
      kind: 'prose',
      kicker: '01 / CONTEXT',
      heading: 'Overview',
      paragraphs: [
        'I created a Google Sheets tracker to organize my daily work responsibilities, monitor task completion, and keep relevant procedures and resources accessible in one place.',
        'I designed the tracker around my own working routine, providing a structured checklist for recurring tasks throughout each work shift.',
      ],
    },
    {
      id: 'role',
      kind: 'contributions',
      kicker: '02 / CONTRIBUTION',
      heading: 'My Role & Contribution',
      intro: 'My contributions include:',
      items: [
        { text: 'Organizing recurring tasks into structured workflow groups.' },
        { text: 'Adding checkboxes and visual indicators to monitor task completion.' },
        { text: 'Incorporating procedural references, resource links, and task-specific notes.' },
        { text: 'Defining the requirements for a reusable checklist reset function developed with AI assistance.' },
      ],
    },
    {
      id: 'workflow',
      kind: 'workflow',
      kicker: '03 / APPROACH',
      heading: 'How the Tracker Works',
      cards: [
        {
          title: 'Task organization',
          text: 'Recurring responsibilities are arranged into workflow groups, with relevant references and notes accessible alongside the tasks.',
        },
        {
          title: 'Completion tracking',
          text: 'Checkboxes allow tasks to be marked as completed, while highlighted rows make completed and outstanding activities easy to distinguish.',
        },
        {
          title: 'Checklist reset',
          text: 'A manually activated Google Apps Script reset function is designed to clear completion checkboxes and prepare the checklist for reuse during the next work shift.',
        },
      ],
      tools: {
        label: 'Tools and methods',
        text: 'Google Sheets, checklist design, workflow organization, task tracking, and AI-assisted Google Apps Script development.',
      },
    },
    {
      id: 'value',
      kind: 'prose',
      kicker: '04 / BUSINESS VALUE',
      heading: 'Business Value',
      paragraphs: [
        'The tracker provides a centralized workspace for organizing recurring responsibilities, accessing procedural information, and monitoring daily progress.',
        'Its reusable structure supports a consistent and organized working routine.',
      ],
    },
    {
      id: 'status',
      kind: 'status',
      kicker: '05 / STATUS',
      heading: 'Project Status',
      status: 'Operational — Personal Use',
      paragraphs: [
        'The tracker is used in my daily work to organize recurring responsibilities and monitor task completion.',
      ],
    },
  ],
  demonstration: {
    href: p05DemonstrationPath,
    label: 'View Demonstration',
    eyebrow: 'Supporting demonstration · Synthetic example',
    heading: 'Explore the interactive checklist',
    text: 'Mark fictional tasks as complete, view progress, and manually reset the checklist for reuse.',
    items: ['Grouped daily checklist', 'Completion tracking and manual reset'],
    placement: 'workflow',
    ariaLabel: 'Interactive checklist demonstration',
  },
  back: { href: '/#projects', label: 'Back to Featured Projects' },
};
