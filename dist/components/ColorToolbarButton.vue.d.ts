import { Editor } from '@tiptap/vue-3';
import { EditorLabels } from '../labels';
/**
 * The colour of the text under the caret and its highlight, in one menu:
 * the text's palette under one heading, the highlighter's under another,
 * each led by the choice that takes the colour off.
 */
type __VLS_Props = {
    editor: Editor;
    labels: EditorLabels;
};
declare const _default: import('vue').DefineComponent<__VLS_Props, {
    close: () => boolean;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    menu: ({
        $: import('vue').ComponentInternalInstance;
        $data: {};
        $props: {
            readonly name: string;
            readonly label: string;
            readonly title?: string | undefined;
            readonly menuLabel?: string | undefined;
            readonly menuWidth?: number | undefined;
        } & import('vue').VNodeProps & import('vue').AllowedComponentProps & import('vue').ComponentCustomProps;
        $attrs: {
            [x: string]: unknown;
        };
        $refs: {
            [x: string]: unknown;
        } & {
            wrapperRef: HTMLDivElement;
            menuRef: HTMLDivElement;
        };
        $slots: Readonly<{
            [name: string]: import('vue').Slot<any> | undefined;
        }>;
        $root: import('vue').ComponentPublicInstance | null;
        $parent: import('vue').ComponentPublicInstance | null;
        $host: Element | null;
        $emit: (event: string, ...args: any[]) => void;
        $el: HTMLDivElement;
        $options: import('vue').ComponentOptionsBase<Readonly<{
            name: string;
            label: string;
            title?: string;
            menuLabel?: string;
            menuWidth?: number;
        }> & Readonly<{}>, {
            close: () => boolean;
        }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, {
            title: string;
            menuLabel: string;
            menuWidth: number;
        }, {}, string, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, import('vue').ComponentProvideOptions> & {
            beforeCreate?: (() => void) | (() => void)[];
            created?: (() => void) | (() => void)[];
            beforeMount?: (() => void) | (() => void)[];
            mounted?: (() => void) | (() => void)[];
            beforeUpdate?: (() => void) | (() => void)[];
            updated?: (() => void) | (() => void)[];
            activated?: (() => void) | (() => void)[];
            deactivated?: (() => void) | (() => void)[];
            beforeDestroy?: (() => void) | (() => void)[];
            beforeUnmount?: (() => void) | (() => void)[];
            destroyed?: (() => void) | (() => void)[];
            unmounted?: (() => void) | (() => void)[];
            renderTracked?: ((e: import('vue').DebuggerEvent) => void) | ((e: import('vue').DebuggerEvent) => void)[];
            renderTriggered?: ((e: import('vue').DebuggerEvent) => void) | ((e: import('vue').DebuggerEvent) => void)[];
            errorCaptured?: ((err: unknown, instance: import('vue').ComponentPublicInstance | null, info: string) => boolean | void) | ((err: unknown, instance: import('vue').ComponentPublicInstance | null, info: string) => boolean | void)[];
        };
        $forceUpdate: () => void;
        $nextTick: typeof import('vue').nextTick;
        $watch<T extends string | ((...args: any) => any)>(source: T, cb: T extends (...args: any) => infer R ? (...args: [R, R, import('@vue/reactivity').OnCleanup]) => any : (...args: [any, any, import('@vue/reactivity').OnCleanup]) => any, options?: import('vue').WatchOptions): import('vue').WatchStopHandle;
    } & Readonly<{
        title: string;
        menuLabel: string;
        menuWidth: number;
    }> & Omit<Readonly<{
        name: string;
        label: string;
        title?: string;
        menuLabel?: string;
        menuWidth?: number;
    }> & Readonly<{}>, "close" | ("title" | "menuLabel" | "menuWidth")> & import('vue').ShallowUnwrapRef<{
        close: () => boolean;
    }> & {} & import('vue').ComponentCustomProperties & {} & {
        $slots: Readonly<{
            button: () => unknown;
            default: (props: {
                close: () => boolean;
            }) => unknown;
        }> & {
            button: () => unknown;
            default: (props: {
                close: () => boolean;
            }) => unknown;
        };
    }) | null;
}, HTMLDivElement>;
export default _default;
//# sourceMappingURL=ColorToolbarButton.vue.d.ts.map