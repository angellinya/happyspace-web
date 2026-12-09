const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Minimal inline formatting for CMS-authored headlines:
 *   newline → <br>
 *   stray *asterisks* are removed (italics are not used on this site)
 * Everything else is escaped.
 */
export function rich(input?: string | null): string {
  if (!input) return '';
  return escape(input.trim())
    .replace(/\*(.+?)\*/g, '$1')
    .replace(/\n/g, '<br>');
}

/** Paragraph splitter for multi-paragraph YAML strings. */
export function paragraphs(input?: string | null): string[] {
  if (!input) return [];
  return input.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}
