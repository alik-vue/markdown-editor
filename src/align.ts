import { Extension, type AnyExtension, type JSONContent, type NodeConfig } from '@tiptap/core';
import { Heading } from '@tiptap/extension-heading';
import { Paragraph } from '@tiptap/extension-paragraph';

/** How a paragraph or a heading may stand; `left` is the default and is never stored. */
export const textAligns = ['left', 'center', 'right', 'justify'] as const;

export type TextAlign = (typeof textAligns)[number];

/** The blocks alignment applies to. */
const ALIGNABLE = ['paragraph', 'heading'];

declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        textAlign: {
            /** Aligns the paragraphs and headings in the selection; `left` takes the alignment off. */
            setTextAlign: (align: TextAlign) => ReturnType;
        };
    }
}

function storedAlign(value: unknown): Exclude<TextAlign, 'left'> | null {
    return value === 'center' || value === 'right' || value === 'justify' ? value : null;
}

/** The opening and closing lines an aligned block is wrapped in, in Markdown. */
const opening = (align: string) => `<div align="${align}">`;
const CLOSING = '</div>';

/**
 * Wraps an aligned block's Markdown in a `<div align>` with blank lines
 * around its content, so the content stays Markdown — CommonMark reads it,
 * and GitHub honours the alignment.
 */
function wrapAligned(node: JSONContent, markdown: string): string {
    const align = storedAlign(node.attrs?.textAlign);

    return align === null ? markdown : `${opening(align)}\n\n${markdown}\n\n${CLOSING}`;
}

/** Paragraphs and headings that carry their alignment into Markdown. */
type RenderMarkdown = NonNullable<NodeConfig['renderMarkdown']>;

/**
 * The parent's `renderMarkdown`, wrapped. Tiptap binds `parent` into a
 * field's `this` at runtime, but does not type it for `renderMarkdown`.
 */
function alignedRenderMarkdown(): RenderMarkdown {
    return function (this: { parent?: RenderMarkdown | null }, node, helpers, context) {
        return wrapAligned(node, this.parent?.(node, helpers, context) ?? '');
    } as RenderMarkdown;
}

const AlignedParagraph = Paragraph.extend({ renderMarkdown: alignedRenderMarkdown() });

const AlignedHeading = Heading.extend({ renderMarkdown: alignedRenderMarkdown() });

const BLOCK = /^<div align="(center|right|justify)">\n\n([\s\S]*?)\n\n<\/div>[ \t]*(?:\n+|$)/;

/**
 * Text alignment of paragraphs and headings: an attribute drawn as
 * `text-align`, the `setTextAlign` command with its shortcuts
 * (Mod-Shift-L/E/R/J), and the `<div align>` blocks it is kept in.
 */
const TextAlignExtension = Extension.create({
    name: 'textAlign',

    addGlobalAttributes() {
        return [
            {
                types: ALIGNABLE,
                attributes: {
                    textAlign: {
                        default: null,
                        parseHTML: (element) =>
                            storedAlign(element.style.textAlign || element.getAttribute('align')),
                        renderHTML: (attributes) => {
                            const align = storedAlign(attributes.textAlign);

                            return align === null ? {} : { style: `text-align: ${align}` };
                        },
                    },
                },
            },
        ];
    },

    addCommands() {
        return {
            setTextAlign:
                (align) =>
                ({ commands }) =>
                    ALIGNABLE.map((type) =>
                        commands.updateAttributes(type, { textAlign: storedAlign(align) }),
                    ).some(Boolean),
        };
    },

    addKeyboardShortcuts() {
        return {
            'Mod-Shift-l': () => this.editor.commands.setTextAlign('left'),
            'Mod-Shift-e': () => this.editor.commands.setTextAlign('center'),
            'Mod-Shift-r': () => this.editor.commands.setTextAlign('right'),
            'Mod-Shift-j': () => this.editor.commands.setTextAlign('justify'),
        };
    },

    markdownTokenName: 'alignedBlock',

    markdownTokenizer: {
        name: 'alignedBlock',
        level: 'block',
        start: (src: string) => src.search(/<div align="(?:center|right|justify)">/),
        tokenize(src, _tokens, lexer) {
            const match = BLOCK.exec(src);

            if (match === null) {
                return undefined;
            }

            return {
                type: 'alignedBlock',
                raw: match[0],
                align: match[1],
                tokens: lexer.blockTokens(match[2]),
            };
        },
    },

    parseMarkdown(token, helpers) {
        const align = storedAlign(token.align);
        const blocks = helpers.parseChildren(token.tokens ?? []);

        return blocks.map((block) =>
            ALIGNABLE.includes(block.type ?? '') ? { ...block, attrs: { ...block.attrs, textAlign: align } } : block,
        );
    },
});

/**
 * The alignment extensions. The paragraph and the heading here replace
 * StarterKit's own, which the editor then leaves out.
 */
export function alignExtensions(): AnyExtension[] {
    return [AlignedParagraph, AlignedHeading, TextAlignExtension];
}
