// Data for the animated project-card pictures (FlowVisual.astro), keyed by project id. Made-up sample records;
// illustrative only, not the employer's actual sequence. Projects 01-03; Projects 04-05 can be added here later.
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

export const flowPictures: Readonly<Record<number, FlowPicture>> = { 1: crm, 2: probate, 3: foreclosure };
