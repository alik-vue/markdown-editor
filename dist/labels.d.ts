/**
 * Every piece of text the editor draws itself. English by default; pass
 * `labels` to the editor to translate any of them.
 */
export interface EditorLabels {
    /** The paragraph style menu's name, read out with the current style. */
    textStyle: string;
    /** Plain text in the paragraph style menu. */
    paragraph: string;
    /** A heading in the paragraph style menu. */
    heading: (level: number) => string;
    fullscreen: string;
    exitFullscreen: string;
    /** The link dialog's address field. */
    linkUrl: string;
    /** The link dialog's text field. */
    linkText: string;
    linkPlaceholder: string;
    /** The link menu's rows and the dialog's name. */
    addLink: string;
    editLink: string;
    removeLink: string;
    /** The bubble over a link. */
    copyLink: string;
    copied: string;
    /** The link dialog's buttons. */
    cancel: string;
    save: string;
    /** The toolbar's own name, read out by assistive technology. */
    toolbar: string;
    /** The built-in buttons' accessible names. */
    bold: string;
    italic: string;
    strike: string;
    bulletList: string;
    orderedList: string;
    blockquote: string;
    code: string;
    codeBlock: string;
    horizontalRule: string;
    undo: string;
    redo: string;
    link: string;
    /** The colour menu's button. */
    color: string;
    /** The colour menu's text section. */
    textColor: string;
    /** The text's own colour, in the colour menu. */
    defaultColor: string;
    /** The colour menu's highlight section. */
    highlight: string;
    /** No highlight, in the colour menu. */
    noHighlight: string;
    /** The alignment menu and its rows. */
    align: string;
    alignLeft: string;
    alignCenter: string;
    alignRight: string;
    alignJustify: string;
    /** A colour of the palette by its name (`red`, `teal`…). */
    colorName: (color: string) => string;
}
export declare const defaultLabels: EditorLabels;
//# sourceMappingURL=labels.d.ts.map