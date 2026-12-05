import { type AnyExtension, generateHTML } from '@tiptap/core';
import { Markdown, MarkdownManager } from '@tiptap/markdown';
import StarterKit from '@tiptap/starter-kit';
import { alignExtensions } from './align';
import { colorMarks } from './colors';
import { LinkDialogShortcut } from './link';

/** The editor's own extensions: what it reads Markdown with and draws it as. */
export function editorExtensions(extra: AnyExtension[] = []): AnyExtension[] {
    return [
        // The paragraph and the heading come from `alignExtensions`, aware of their alignment.
        StarterKit.configure({ paragraph: false, heading: false }),
        Markdown,
        ...alignExtensions(),
        ...colorMarks(),
        LinkDialogShortcut,
        ...extra,
    ];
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
