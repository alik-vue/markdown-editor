import { Mark, type AnyExtension } from '@tiptap/core';

/** The colours text may be written in, besides its own. */
export const textColors = ['red', 'yellow', 'green', 'teal', 'purple'] as const;

/** The colours text may be marked with, as with a highlighter. */
export const highlightColors = ['green', 'blue', 'pink', 'purple', 'yellow'] as const;

export type TextColor = (typeof textColors)[number];
export type HighlightColor = (typeof highlightColors)[number];
export type ColorKind = 'text' | 'highlight';

const TAGS: Record<ColorKind, string> = { text: 'span', highlight: 'mark' };

/** The mark a colour is kept as: `textColorRed`, `highlightColorYellow`. */
export function colorMarkName(kind: ColorKind, color: string): string {
    return `${kind}Color${color.charAt(0).toUpperCase()}${color.slice(1)}`;
}

/**
 * One colour of one kind, as a mark of its own.
 *
 * Each colour is a separate mark type rather than one mark with a colour
 * attribute: the Markdown serializer tells marks apart by type alone, so
 * red text running straight into blue would come out as one red span. The
 * colours of a kind share a group that excludes itself, so text carries at
 * most one of them, and setting one replaces the other.
 *
 * Written to Markdown as inline HTML — `<span data-color="red">…</span>`,
 * `<mark data-color="yellow">…</mark>` — which any CommonMark reader keeps,
 * with the Markdown inside it still read as Markdown. Only the palette's
 * names are ever written: the look of each lives in CSS (`--vme-text-*`,
 * `--vme-highlight-*`), so a theme may redraw it, dark mode included.
 */
function colorMark(kind: ColorKind, color: string): AnyExtension {
    const name = colorMarkName(kind, color);
    const tag = TAGS[kind];
    const open = `<${tag} data-color="${color}">`;
    const close = `</${tag}>`;
    const group = `${kind}Color`;

    return Mark.create({
        name,
        group,
        excludes: group,
        /*
         * Ahead of every other mark, so it is the innermost in Markdown:
         * `**<span data-color="red">bold red</span>**`.
         */
        priority: 1100,

        parseHTML() {
            return [{ tag: `${tag}[data-color="${color}"]` }];
        },

        renderHTML() {
            return [tag, { 'data-color': color }, 0];
        },

        markdownTokenName: name,

        markdownTokenizer: {
            name,
            level: 'inline',
            start: (src: string) => src.indexOf(open),
            tokenize(src, _tokens, lexer) {
                if (!src.startsWith(open)) {
                    return undefined;
                }

                const end = src.indexOf(close, open.length);

                if (end === -1) {
                    return undefined;
                }

                const text = src.slice(open.length, end);

                return {
                    type: name,
                    raw: src.slice(0, end + close.length),
                    text,
                    tokens: lexer.inlineTokens(text),
                };
            },
        },

        parseMarkdown(token, helpers) {
            return helpers.applyMark(name, helpers.parseInline(token.tokens ?? []));
        },

        renderMarkdown(node, helpers) {
            return `${open}${helpers.renderChildren(node)}${close}`;
        },
    });
}

/** Every colour of both kinds, the marks the editor and the view read them with. */
export function colorMarks(): AnyExtension[] {
    return [
        ...textColors.map((color) => colorMark('text', color)),
        ...highlightColors.map((color) => colorMark('highlight', color)),
    ];
}
