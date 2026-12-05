import { AnyExtension } from '@tiptap/core';
/** How a paragraph or a heading may stand; `left` is the default and is never stored. */
export declare const textAligns: readonly ["left", "center", "right", "justify"];
export type TextAlign = (typeof textAligns)[number];
declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        textAlign: {
            /** Aligns the paragraphs and headings in the selection; `left` takes the alignment off. */
            setTextAlign: (align: TextAlign) => ReturnType;
        };
    }
}
/**
 * The alignment extensions. The paragraph and the heading here replace
 * StarterKit's own, which the editor then leaves out.
 */
export declare function alignExtensions(): AnyExtension[];
//# sourceMappingURL=align.d.ts.map