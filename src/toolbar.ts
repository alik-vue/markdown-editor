import type { Component } from 'vue';
import type { Editor } from '@tiptap/vue-3';

export type ToolbarAction =
    | 'bold'
    | 'italic'
    | 'strike'
    | 'bulletList'
    | 'orderedList'
    | 'blockquote'
    | 'code'
    | 'codeBlock'
    | 'horizontalRule'
    | 'undo'
    | 'redo'
    /** The paragraph style menu: plain text or a heading of `headingLevels`. */
    | 'heading'
    /** The alignment menu: left, centre, right, justified. */
    | 'align'
    /** The colour menu: the text's colour and its highlight. */
    | 'color'
    /** The link button. Appended after the rest when the toolbar leaves it out. */
    | 'link'
    /** A thin rule between groups of buttons. */
    | '|';

/**
 * A button of the consumer's own, placed in the toolbar wherever it stands
 * in the `toolbar` array and drawn like the built-in ones.
 */
export interface ToolbarButtonItem {
    /** A stable key, also written to `data-toolbar-item`. */
    name: string;
    /** The button's accessible name (and its text when there is no icon). */
    label: string;
    /** An icon class (`'ri-at-line'`) or a component rendered inside the button. */
    icon?: string | Component;
    /** Text drawn after the icon — a button that reads as a word. */
    text?: string;
    run: (editor: Editor) => void;
    /** Pressed state, read on every transaction. */
    isActive?: (editor: Editor) => boolean;
    /** Disabled state, read on every transaction. */
    isDisabled?: (editor: Editor) => boolean;
    /** Extra classes for the button. */
    class?: string;
}

export type ToolbarItem = ToolbarAction | ToolbarButtonItem;

/** Where the toolbar stands against the text; menus open away from the edge. */
export type ToolbarPosition = 'top' | 'bottom';

export const defaultToolbar: ToolbarAction[] = ['bold', 'italic', 'strike', 'bulletList', 'orderedList'];

/**
 * The toolbar as drawn: the default when none is given, the link button
 * appended unless the toolbar names it — as `'link'`, or as a button of its
 * own named `link`, which takes the built-in one's place.
 */
export function resolveToolbar(items: ToolbarItem[] | undefined): ToolbarItem[] {
    const actions = items ?? defaultToolbar;
    const named = actions.some((item) => item === 'link' || (typeof item === 'object' && item.name === 'link'));

    return named ? actions : [...actions, 'link'];
}
