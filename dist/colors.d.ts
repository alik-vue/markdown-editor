import { AnyExtension } from '@tiptap/core';
/** The colours text may be written in, besides its own. */
export declare const textColors: readonly ["red", "yellow", "green", "teal", "purple"];
/** The colours text may be marked with, as with a highlighter. */
export declare const highlightColors: readonly ["green", "blue", "pink", "purple", "yellow"];
export type TextColor = (typeof textColors)[number];
export type HighlightColor = (typeof highlightColors)[number];
export type ColorKind = 'text' | 'highlight';
/** The mark a colour is kept as: `textColorRed`, `highlightColorYellow`. */
export declare function colorMarkName(kind: ColorKind, color: string): string;
/** Every colour of both kinds, the marks the editor and the view read them with. */
export declare function colorMarks(): AnyExtension[];
//# sourceMappingURL=colors.d.ts.map