// Shape of the generated legal content modules (privacyPolicyContent.ts,
// termsContent.ts), produced from the Word originals by scripts/docx-to-legal.py.

/** A run of text; `b` marks bold. A "\n" in `t` is a line break. */
export interface LegalRun {
  t: string;
  b?: boolean;
}

export type LegalBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; runs: LegalRun[] }
  | { type: 'callout'; runs: LegalRun[] }
  | { type: 'list'; items: LegalRun[][] }
  | { type: 'table'; header: string[]; rows: LegalRun[][][] };
