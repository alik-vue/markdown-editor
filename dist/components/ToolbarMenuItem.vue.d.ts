/**
 * A row of a toolbar menu: something at its start (an icon, a swatch), its
 * name, and at its end a check while it is the current choice — or a
 * shortcut, for a row that is an action. It chooses
 * on pointerdown, so the editor keeps its focus; a click with no pointer
 * behind it is the keyboard's.
 */
type __VLS_Props = {
    /** The current choice of a set; left out, the row is an action, with no check. */
    checked?: boolean;
};
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        start?: () => unknown;
        default: () => unknown;
        /** Something at the row's end in place of the check — a shortcut. */
        end?: () => unknown;
    }> & {
        start?: () => unknown;
        default: () => unknown;
        /** Something at the row's end in place of the check — a shortcut. */
        end?: () => unknown;
    };
    refs: {};
    rootEl: HTMLButtonElement;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    choose: () => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onChoose?: (() => any) | undefined;
}>, {
    checked: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLButtonElement>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=ToolbarMenuItem.vue.d.ts.map