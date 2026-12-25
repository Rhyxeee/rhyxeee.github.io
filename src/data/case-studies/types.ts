// Typed content model for professional case-study pages.
// `detailed` (Projects 01-03) has the sticky section index and long editorial layout; `compact` (Project 04) is the lighter single-column
// template (CompactCaseStudy.astro). Both share the hero, section, contribution, workflow-card, demonstration-preview and status components.

export type CaseStudyVariant = 'detailed' | 'compact';

export interface Contribution {
  /** Optional bold lead-in (rendered as "<label>:"). Omit for approved narratives whose bullets carry no labels. */
  label?: string;
  text: string;
}

export interface WorkflowCard {
  title: string;
  text: string;
}

/** Opt-in "connected" presentation of the workflow cards (Project 03). Cards and their approved wording stay in `cards`;
 *  this only adds presentation: a role label per step, an optional separate manual-path note, and one review decision. */
export interface ConnectedStep {
  /** Who acts at this step. Drives the border style (application: solid blue; manual: dashed copper) and is always also stated in `tag`. */
  actor: 'application' | 'manual';
  /** Visible role label (text, so meaning never depends on colour alone). */
  tag: string;
  /** Separate manual-path note shown inside the step (e.g. collection performed manually, outside the application). */
  manualNote?: { label: string; text: string };
}

export interface ConnectedWorkflow {
  /** Contextual disclosure shown above the steps. */
  disclosure: string;
  /** One entry per card, same order. */
  steps: ConnectedStep[];
  /** The review decision sits inside the step at `stepIndex` (0-based); only the ready branch continues to the next step. */
  decision: {
    stepIndex: number;
    heading: string;
    note: string;
    ready: { title: string; text: string };
    held: { title: string; text: string };
  };
}

interface SectionBase {
  /** Anchor id and key; also used by the section index. */
  id: string;
  /** Short index label (the full approved heading is `heading`). */
  heading: string;
  /** Numbered kicker shown above the heading, e.g. "01 / CONTEXT". */
  kicker: string;
}

export type CaseStudySection =
  | (SectionBase & { kind: 'prose'; paragraphs: string[] })
  | (SectionBase & { kind: 'contributions'; intro: string | string[]; items: Contribution[] })
  | (SectionBase & {
      kind: 'workflow';
      cards: WorkflowCard[];
      tools: { label: string; text: string };
      /** Present only for projects that opt in to the connected vertical presentation; otherwise the card grid is used. */
      connected?: ConnectedWorkflow;
    })
  | (SectionBase & { kind: 'status'; status: string; paragraphs: string[] });

export interface DemonstrationLink {
  /** Root-absolute route of the demonstration page. */
  href: string;
  label: string;
  /** Short heading above the preview, e.g. "Supporting demonstration · Synthetic examples". */
  eyebrow: string;
  heading: string;
  text: string;
  /** Names of the demonstrations contained in the page (shown as static items). */
  items: string[];
  /** Section id that hosts the preview. */
  placement: string;
  /** Accessible name of the preview region. Defaults to "Workflow demonstrations" (Projects 01-03). */
  ariaLabel?: string;
}

export interface CaseStudy {
  variant: CaseStudyVariant;
  /** Homepage project id this case study belongs to. */
  projectId: number;
  /** Root-absolute canonical route (trailing slash). */
  path: string;
  meta: { title: string; description: string };
  eyebrow: string;
  title: { before: string; accent: string; after: string };
  /** Plain-text title (also used for accessible names). */
  titleText: string;
  subtitle: string;
  status: string;
  /** Optional "In short" summary box shown in the hero, directly after the status line. Approved wording only. */
  summary?: { problem: string; did: string; stands: string };
  illustration: {
    label: string;
    nodes: string[];
    caption: string;
    /** 1-based node numbers after which NO downward connector is drawn (the continuation is conditional). Omit to connect every node. */
    noConnectorAfter?: number[];
  };
  /** Title of the sticky section index (detailed variant only; the compact variant has no index). */
  indexTitle?: string;
  sections: CaseStudySection[];
  demonstration?: DemonstrationLink;
  /** Where the visitor returns to from the case study. */
  back: { href: string; label: string };
}
