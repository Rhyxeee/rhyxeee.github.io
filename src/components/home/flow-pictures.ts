// Data for the animated project-card pictures (FlowVisual.astro), keyed by project id. Made-up sample records;
// illustrative only, not the employer's actual sequence. Projects 01-05.
export type FlowTone = 'ok' | 'warn';
export interface FlowChange { row: string; value: string; tone?: FlowTone }
export interface FlowStep {
  name: string;
  sentence: string;
  changes?: FlowChange[]; // card rows this step changes (spotlighted while it shows)
  stamp?: boolean; // the stamp appears at this step
}
export interface FlowPicture {
  key: string;
  intro: { title: string; text: string };
  cardTitle: string;
  rows: { key: string; label: string }[];
  stamp: string;
  steps: FlowStep[];
}

const crm: FlowPicture = {
  key: 'crm',
  intro: { title: 'How a lead moves through the CRM', text: 'Seven steps, one after another.' },
  cardTitle: 'Sample lead (made up)',
  rows: [
    { key: 'lead', label: 'Lead' },
    { key: 'property', label: 'Property' },
    { key: 'details', label: 'Details' },
    { key: 'call', label: 'Call status' },
    { key: 'next', label: 'Next action' },
  ],
  stamp: 'FOLLOW-UP SET',
  steps: [
    {
      name: 'Lead intake', sentence: 'A new lead enters the CRM.',
      changes: [
        { row: 'lead', value: 'SAMPLE LEAD, A' }, { row: 'property', value: '24  SAMPLE AVE.' },
        { row: 'details', value: '—' }, { row: 'call', value: 'New' }, { row: 'next', value: '—' },
      ],
    },
    {
      name: 'Data verification', sentence: 'Are the details complete?',
      changes: [
        { row: 'lead', value: 'Sample Lead A' }, { row: 'property', value: '24 Sample Avenue' },
        { row: 'details', value: 'Missing!', tone: 'warn' },
      ],
    },
    { name: 'Research and fix', sentence: 'Missing details get researched.', changes: [{ row: 'details', value: 'Complete ✓', tone: 'ok' }] },
    { name: 'Eligible to call?', sentence: 'Can this lead be called?', changes: [{ row: 'call', value: 'In review' }] },
    { name: 'Hold for review', sentence: 'Not ready yet, so it waits.', changes: [{ row: 'call', value: 'On hold', tone: 'warn' }] },
    { name: 'Caller handoff', sentence: 'Eligible leads go to callers.', changes: [{ row: 'call', value: 'Eligible ✓', tone: 'ok' }] },
    { name: 'Follow-up', sentence: 'Record what happened.', changes: [{ row: 'next', value: 'Follow-up set ✓', tone: 'ok' }], stamp: true },
  ],
};

const probate: FlowPicture = {
  key: 'probate',
  intro: { title: 'How a probate record is checked', text: 'Seven steps, one after another.' },
  cardTitle: 'Sample case file (made up)',
  rows: [
    { key: 'estate', label: 'Estate' },
    { key: 'property', label: 'Property' },
    { key: 'person', label: 'Person in charge' },
    { key: 'city', label: 'Mailing city' },
  ],
  stamp: 'READY FOR CRM',
  steps: [
    {
      name: 'Collect records', sentence: 'Pulled from court sources.',
      changes: [
        { row: 'estate', value: 'SAMPLE ESTATE A' }, { row: 'property', value: '12  SAMPLE ST.' },
        { row: 'person', value: 'SAMPLE, J' }, { row: 'city', value: '—' },
      ],
    },
    {
      name: 'Clean the data', sentence: 'Organized and readable.',
      changes: [
        { row: 'estate', value: 'Sample Estate A' }, { row: 'property', value: '12 Sample Street' },
        { row: 'person', value: 'J. Sample' },
      ],
    },
    { name: 'Check the property', sentence: 'Is it part of the estate?', changes: [{ row: 'property', value: '12 Sample Street ✓', tone: 'ok' }] },
    {
      name: 'Check the person', sentence: 'Are the details right?',
      changes: [{ row: 'person', value: 'J. Sample ✓', tone: 'ok' }, { row: 'city', value: 'Missing!', tone: 'warn' }],
    },
    { name: 'Research deeper', sentence: 'Something is missing.', changes: [{ row: 'city', value: 'Searching…', tone: 'warn' }] },
    { name: 'Wait, check again', sentence: 'A court date may answer it.', changes: [{ row: 'city', value: 'Sampleville ✓', tone: 'ok' }] },
    { name: 'Decide', sentence: 'Confirmed goes to the CRM.', stamp: true },
  ],
};

const foreclosure: FlowPicture = {
  key: 'foreclosure',
  intro: { title: 'How a foreclosure case is checked', text: 'Seven steps, one after another.' },
  cardTitle: 'Sample foreclosure case (made up)',
  rows: [
    { key: 'case', label: 'Case' },
    { key: 'filing', label: 'Property in filing' },
    { key: 'results', label: 'Search results' },
    { key: 'parcel', label: 'Parcel' },
    { key: 'owner', label: 'Recorded owner' },
  ],
  stamp: 'PROPERTY CONFIRMED',
  steps: [
    {
      name: 'Collect cases', sentence: 'Pulled from court sources.',
      changes: [
        { row: 'case', value: 'SAMPLE F-01' }, { row: 'filing', value: '—' },
        { row: 'results', value: '—' }, { row: 'parcel', value: '—' }, { row: 'owner', value: '—' },
      ],
    },
    { name: 'Read the filing', sentence: 'Find the property in the case.', changes: [{ row: 'filing', value: '12 Sample Street' }] },
    { name: 'Search county records', sentence: 'One search, several results.', changes: [{ row: 'results', value: '3 matches?', tone: 'warn' }] },
    {
      name: 'Match the parcel', sentence: 'Which one belongs to this case?',
      changes: [{ row: 'results', value: '1 match ✓', tone: 'ok' }, { row: 'parcel', value: 'PARCEL-0001 ✓', tone: 'ok' }],
    },
    { name: 'Check the owner', sentence: 'Who is the recorded owner?', changes: [{ row: 'owner', value: 'Unconfirmed', tone: 'warn' }] },
    { name: 'Investigate', sentence: 'Look for supporting proof.', changes: [{ row: 'owner', value: 'J. Sample ✓', tone: 'ok' }] },
    { name: 'Decide', sentence: 'Proven cases go to the CRM.', stamp: true },
  ],
};

const kpi: FlowPicture = {
  key: 'kpi',
  intro: { title: 'How the weekly KPIs are tracked', text: 'Seven steps, one after another.' },
  cardTitle: 'Sample KPI week (made up)',
  rows: [
    { key: 'collections', label: 'Collections' },
    { key: 'calls', label: 'Caller entries' },
    { key: 'week', label: 'Weekly total' },
    { key: 'month', label: 'Month · year' },
    { key: 'check', label: 'Friday check' },
  ],
  stamp: 'SUBMISSIONS COMPLETE',
  steps: [
    {
      name: 'Record collections', sentence: 'Daily counts by county.',
      changes: [
        { row: 'collections', value: '12 records' }, { row: 'calls', value: '—' },
        { row: 'week', value: '—' }, { row: 'month', value: '—' }, { row: 'check', value: '—' },
      ],
    },
    { name: 'Record calls', sentence: 'The caller logs their activity.', changes: [{ row: 'calls', value: '4 of 5 days' }] },
    { name: 'Formulas add up', sentence: 'Totals build themselves.', changes: [{ row: 'week', value: '58' }] },
    { name: 'Summaries', sentence: 'Weekly, monthly, year-to-date.', changes: [{ row: 'month', value: '230 · 1,140' }] },
    { name: 'Friday check', sentence: 'Are all entries in?', changes: [{ row: 'check', value: '1 missing!', tone: 'warn' }] },
    { name: 'Remind the caller', sentence: 'A message in our group chat.', changes: [{ row: 'check', value: 'Reminder sent' }] },
    {
      name: 'Week complete', sentence: 'Every required entry is recorded.',
      changes: [{ row: 'calls', value: '5 of 5 days ✓', tone: 'ok' }, { row: 'check', value: 'All in ✓', tone: 'ok' }], stamp: true,
    },
  ],
};

const tracker: FlowPicture = {
  key: 'tracker',
  intro: { title: 'How my shift checklist works', text: 'Seven steps, one after another.' },
  cardTitle: 'Sample daily checklist (made up)',
  rows: [
    { key: 'data', label: 'Data tasks' },
    { key: 'team', label: 'Team tasks' },
    { key: 'report', label: 'Report tasks' },
    { key: 'notes', label: 'Notes and links' },
    { key: 'progress', label: 'Progress' },
  ],
  stamp: 'READY FOR NEXT SHIFT',
  steps: [
    {
      name: 'Start the shift', sentence: 'A fresh checklist is ready.',
      changes: [
        { row: 'data', value: '☐' }, { row: 'team', value: '☐' }, { row: 'report', value: '☐' },
        { row: 'notes', value: '—' }, { row: 'progress', value: '0 of 3 done' },
      ],
    },
    {
      name: 'Group the tasks', sentence: 'Recurring work, sorted.',
      changes: [{ row: 'data', value: '☐ 3 tasks' }, { row: 'team', value: '☐ 2 tasks' }, { row: 'report', value: '☐ 2 tasks' }],
    },
    { name: 'Open the guide', sentence: 'Notes sit beside the tasks.', changes: [{ row: 'notes', value: 'Guide at hand' }] },
    {
      name: 'Tick off work', sentence: 'Check each task when done.',
      changes: [{ row: 'data', value: 'Done ✓', tone: 'ok' }, { row: 'team', value: 'Done ✓', tone: 'ok' }, { row: 'progress', value: '2 of 3 done' }],
    },
    { name: 'See what’s left', sentence: 'Highlights show unfinished tasks.', changes: [{ row: 'report', value: '☐ 1 left', tone: 'warn' }] },
    {
      name: 'Finish the list', sentence: 'Complete the last task.',
      changes: [{ row: 'report', value: 'Done ✓', tone: 'ok' }, { row: 'progress', value: 'All done ✓', tone: 'ok' }],
    },
    {
      name: 'Reset', sentence: 'One button clears it for next shift.',
      changes: [
        { row: 'data', value: '☐ 3 tasks' }, { row: 'team', value: '☐ 2 tasks' }, { row: 'report', value: '☐ 2 tasks' },
        { row: 'progress', value: '0 of 3 done' },
      ],
      stamp: true,
    },
  ],
};

export const flowPictures: Readonly<Record<number, FlowPicture>> = { 1: crm, 2: probate, 3: foreclosure, 4: kpi, 5: tracker };
