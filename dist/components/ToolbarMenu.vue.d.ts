/**
 * A toolbar button with a menu by it: the paragraph style, the alignment,
 * the colour.
 * The button and the rows keep the editor's focus — the button ignores the
 * pointer's press, and rows choose on pointerdown (see `ToolbarMenuItem`).
 * A press anywhere else closes the menu; Escape closes it through `close`.
 */
type __VLS_Props = {
    /** The menu's name: the `vme-{name}-*` classes beside the generic ones. */
    name: string;
    /** The button's accessible name. */
    label: string;
    /** The button's tooltip. */
    title?: string;
    /** The menu's own accessible name. */
    menuLabel?: string;
    /** The menu's least width, to tell whether it fits to the right of the button. */
    menuWidth?: number;
};
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        /** What the button shows; a chevron follows it. */
        button: () => unknown;
        /** The rows; `close` shuts the menu. */
        default: (props: {
            close: () => boolean;
        }) => unknown;
    }> & {
        /** What the button shows; a chevron follows it. */
        button: () => unknown;
        /** The rows; `close` shuts the menu. */
        default: (props: {
            close: () => boolean;
        }) => unknown;
    };
    refs: {
        wrapperRef: HTMLDivElement;
        menuRef: HTMLDivElement;
    };
    rootEl: HTMLDivElement;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<__VLS_Props, {
    close: () => boolean;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    title: string;
    menuLabel: string;
    menuWidth: number;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    wrapperRef: HTMLDivElement;
    menuRef: HTMLDivElement;
}, HTMLDivElement>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=ToolbarMenu.vue.d.ts.map