// Approved content for the Data Processor detailed experience page.
// Source: the owner-accepted Data Processor detailed page preview. Wording is reproduced as approved;
// nothing here adds experience claims, metrics, employer assets or proprietary workflow detail.

export const dataProcessorPath = '/experience/data-processor/';

export type ProcessorIconName = 'wave' | 'segment' | 'annotate' | 'align' | 'check';

interface IconEntry {
  icon: ProcessorIconName;
  title: string;
  detail: string;
}

export const overview = {
  status: 'Previous role',
  title: 'Data Processor',
  company: 'Lifewood Data Technology',
  period: 'November 2021 – November 2022',
  summary:
    'Processed and segmented audio using Praat, labeled speech and sound intervals, aligned transcriptions with audio timestamps, and reviewed annotations for quality.',
};

export const glance: IconEntry[] = [
  { icon: 'segment', title: 'Segment audio', detail: 'Audio processing in Praat' },
  { icon: 'annotate', title: 'Annotate & align', detail: 'Speech labels and timestamps' },
  { icon: 'check', title: 'Review quality', detail: 'Annotation review and validation' },
];

export const responsibilities: IconEntry[] = [
  { icon: 'segment', title: 'Audio segmentation', detail: 'Segmented audio using Praat.' },
  { icon: 'annotate', title: 'Annotation', detail: 'Labeled speech and sound intervals.' },
  { icon: 'align', title: 'Transcription alignment', detail: 'Aligned transcriptions with audio timestamps.' },
  { icon: 'check', title: 'Quality review', detail: 'Reviewed annotations and validated data.' },
];

const stages: IconEntry[] = [
  { icon: 'segment', title: 'Segment audio', detail: 'Process audio into segments using Praat.' },
  { icon: 'align', title: 'Annotate & align', detail: 'Label speech and sound intervals; align transcripts with timestamps.' },
  { icon: 'check', title: 'Review quality', detail: 'Review and correct annotations and validate data.' },
];

export const workflow = {
  label: 'Conceptual audio processing workflow',
  stages,
  caption:
    "Conceptual illustration of my responsibilities, not a reproduction of the employer's actual workflow or procedures.",
};

export const tool: IconEntry = {
  icon: 'wave',
  title: 'Praat',
  detail: 'Primary tool used for audio processing and segmentation.',
};

export const capabilities = {
  title: 'Applied capabilities',
  tags: ['Audio processing', 'Data annotation', 'Transcription alignment', 'Quality review', 'Data validation'],
};
