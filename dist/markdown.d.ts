import { AnyExtension } from '@tiptap/core';
/** The editor's own extensions: what it reads Markdown with and draws it as. */
export declare function editorExtensions(extra?: AnyExtension[]): AnyExtension[];
/**
 * Markdown as the editor would draw it: parsed and rendered by the same
 * Tiptap schema, so a text read in `MarkdownView` carries exactly the
 * elements it had while it was written. Only what the schema knows comes
 * out — raw HTML in the source is not passed through.
 */
export declare function markdownToHtml(markdown: string, extensions?: AnyExtension[]): string;
//# sourceMappingURL=markdown.d.ts.map