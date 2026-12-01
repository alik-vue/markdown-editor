import { type AnyExtension, generateHTML } from '@tiptap/core';
import { Markdown, MarkdownManager } from '@tiptap/markdown';
import StarterKit from '@tiptap/starter-kit';

/** The editor's own extensions: what it reads Markdown with and draws it as. */
export function editorExtensions(extra: AnyExtension[] = []): AnyExtension[] {
    return [StarterKit, Markdown, ...extra];
}

/**
 * Markdown as the editor would draw it: parsed and rendered by the same
 * Tiptap schema, so a text read in `MarkdownView` carries exactly the
 * elements it had while it was written. Only what the schema knows comes
 * out — raw HTML in the source is not passed through.
 */
export function markdownToHtml(markdown: string, extensions: AnyExtension[] = []): string {
    const all = editorExtensions(extensions);
    const manager = new MarkdownManager({ extensions: all });

    return generateHTML(manager.parse(markdown ?? ''), all);
}
