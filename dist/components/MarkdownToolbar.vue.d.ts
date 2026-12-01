import { Editor } from '@tiptap/vue-3';
import { EditorLabels } from '../labels';
import { ToolbarItem, ToolbarPosition } from '../toolbar';
/**
 * The formatting toolbar on its own. `MarkdownEditor` draws one above or
 * below its text; this component lets a page put it anywhere else — a
 * strip over a phone's keyboard, the bar of a dialog — given the editor
 * (`editorRef.value.editor`). It follows the editor's state on every
 * transaction, wherever it stands.
 *
 * `position` says which edge of the text it stands at: at the bottom its
 * menus (paragraph style, link) open upwards.
 */
type __VLS_Props = {
    editor: Editor;
    items?: ToolbarItem[];
    headingLevels?: number[];
    labels?: Partial<EditorLabels>;
    position?: ToolbarPosition;
};
/** Closes an open menu; true when one was open. */
declare function closeMenus(): boolean;
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        /** Items before the toolbar's own — supply `<li>` elements. */
        start?: (props: {
            editor: Editor;
        }) => unknown;
        /** Items after the toolbar's own — supply `<li>` elements. */
        end?: (props: {
            editor: Editor;
        }) => unknown;
    }> & {
        /** Items before the toolbar's own — supply `<li>` elements. */
        start?: (props: {
            editor: Editor;
        }) => unknown;
        /** Items after the toolbar's own — supply `<li>` elements. */
        end?: (props: {
            editor: Editor;
        }) => unknown;
    };
    refs: {
        heading: (import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
            editor: Editor;
            levels: number[];
            labels: EditorLabels;
        }> & Readonly<{}>, {
            close: () => boolean;
        }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, import('vue').PublicProps, {}, false, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {
            wrapperRef: HTMLDivElement;
        }, HTMLDivElement, import('vue').ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<{
            editor: Editor;
            levels: number[];
            labels: EditorLabels;
        }> & Readonly<{}>, {
            close: () => boolean;
        }, {}, {}, {}, {}> | null)[];
    };
    rootEl: HTMLMenuElement;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<__VLS_Props, {
    closeMenus: typeof closeMenus;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    labels: Partial<EditorLabels>;
    items: ToolbarItem[];
    headingLevels: number[];
    position: ToolbarPosition;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    heading: (import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
        editor: Editor;
        levels: number[];
        labels: EditorLabels;
    }> & Readonly<{}>, {
        close: () => boolean;
    }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, import('vue').PublicProps, {}, false, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {
        wrapperRef: HTMLDivElement;
    }, HTMLDivElement, import('vue').ComponentProvideOptions, {
        P: {};
        B: {};
        D: {};
        C: {};
        M: {};
        Defaults: {};
    }, Readonly<{
        editor: Editor;
        levels: number[];
        labels: EditorLabels;
    }> & Readonly<{}>, {
        close: () => boolean;
    }, {}, {}, {}, {}> | null)[];
}, HTMLMenuElement>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=MarkdownToolbar.vue.d.ts.map