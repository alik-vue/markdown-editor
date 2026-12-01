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
    linkUrl: string;
    removeLink: string;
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
}

export const defaultLabels: EditorLabels = {
    textStyle: 'Text style',
    paragraph: 'Normal text',
    heading: (level) => `Heading ${level}`,
    fullscreen: 'Fullscreen',
    exitFullscreen: 'Exit fullscreen',
    linkUrl: 'Link URL',
    removeLink: 'Remove link',
    toolbar: 'Formatting',
    bold: 'Bold',
    italic: 'Italic',
    strike: 'Strikethrough',
    bulletList: 'Bullet list',
    orderedList: 'Ordered list',
    blockquote: 'Blockquote',
    code: 'Code',
    codeBlock: 'Code block',
    horizontalRule: 'Horizontal rule',
    undo: 'Undo',
    redo: 'Redo',
    link: 'Link',
};
