import { Extension } from '@tiptap/core';

export interface LinkDialogStorage {
    /** Opens the link dialog over the selection; set by the editor while it is drawn. */
    open: (() => void) | null;
}

declare module '@tiptap/core' {
    interface Storage {
        linkDialog: LinkDialogStorage;
    }
}

/**
 * The way to the link dialog from wherever it is asked for: the toolbar's
 * link menu, which may stand anywhere on the page, and Mod-K in the text.
 * The editor that draws the dialog puts its `open` here.
 */
export const LinkDialogShortcut = Extension.create<Record<string, never>, LinkDialogStorage>({
    name: 'linkDialog',

    addStorage() {
        return { open: null };
    },

    addKeyboardShortcuts() {
        return {
            'Mod-k': () => {
                const open = this.storage.open;

                if (open === null) {
                    return false;
                }

                open();

                return true;
            },
        };
    },
});
