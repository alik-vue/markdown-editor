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
export declare const LinkDialogShortcut: Extension<Record<string, never>, LinkDialogStorage>;
/**
 * Whether an address may be linked and opened: a protocol the Link
 * extension allows (http, https, mailto, tel…) or a relative address —
 * never `javascript:` or `data:`. Empty is not an address.
 */
export declare function isSafeLinkAddress(address: string): boolean;
//# sourceMappingURL=link.d.ts.map