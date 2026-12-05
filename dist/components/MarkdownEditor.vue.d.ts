import { AnyExtension } from '@tiptap/core';
import { Editor } from '@tiptap/vue-3';
import { EditorLabels } from '../labels';
import { ToolbarItem, ToolbarPosition } from '../toolbar';
export type { ToolbarAction, ToolbarButtonItem, ToolbarItem, ToolbarPosition } from '../toolbar';
type __VLS_Props = {
    modelValue?: string;
    /** The toolbar's items in order: built-in actions, `'|'`, or buttons of your own. */
    toolbar?: ToolbarItem[];
    placeholder?: string;
    /**
     * Extra Tiptap extensions appended after the built-in set (StarterKit, Markdown, the colours).
     * Build them with the constructors exported by this package so they share its
     * bundled Tiptap/ProseMirror copy. Read once when the editor is created.
     */
    extensions?: AnyExtension[];
    /** The heading levels the paragraph style menu offers. */
    headingLevels?: number[];
    /** Offer a button that spreads the editor over the whole window. */
    fullscreenable?: boolean;
    /** Any of the texts the editor draws, translated. */
    labels?: Partial<EditorLabels>;
    /** Draw the toolbar at all. Off, a `MarkdownToolbar` elsewhere may drive the editor. */
    showToolbar?: boolean;
    /** Which edge of the text the toolbar stands at; its menus open away from it. */
    toolbarPosition?: ToolbarPosition;
    /**
     * Move the toolbar out of the editor, to this element or selector (a Vue
     * `Teleport`, deferred, so the target may come later in the same render).
     * The fullscreen button is not offered then.
     */
    toolbarTarget?: string | HTMLElement | null;
    /** `boxed`: a framed field. `bare`: the text alone — no border, background or padding. */
    appearance?: 'boxed' | 'bare';
    /** Fill the parent's height: the toolbar stays put and the text scrolls inside. */
    fill?: boolean;
};
type __VLS_PublicProps = {
    'fullscreen'?: boolean;
} & __VLS_Props;
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        /**
         * Extra toolbar items after the toolbar's own. Rendered inside the toolbar's
         * `<menu>`, so supply `<li>` elements; the editor is passed in for commands.
         */
        toolbar?: (props: {
            editor: Editor;
        }) => unknown;
        /** Extra toolbar items before the toolbar's own — supply `<li>` elements. */
        'toolbar-start'?: (props: {
            editor: Editor;
        }) => unknown;
    }> & {
        /**
         * Extra toolbar items after the toolbar's own. Rendered inside the toolbar's
         * `<menu>`, so supply `<li>` elements; the editor is passed in for commands.
         */
        toolbar?: (props: {
            editor: Editor;
        }) => unknown;
        /** Extra toolbar items before the toolbar's own — supply `<li>` elements. */
        'toolbar-start'?: (props: {
            editor: Editor;
        }) => unknown;
    };
    refs: {
        root: HTMLDivElement;
        toolbarRef: ({
            $: import('vue').ComponentInternalInstance;
            $data: {};
            $props: {
                readonly editor: Editor;
                readonly items?: ToolbarItem[] | undefined;
                readonly headingLevels?: number[] | undefined;
                readonly labels?: Partial<EditorLabels> | undefined;
                readonly position?: ToolbarPosition | undefined;
            } & import('vue').VNodeProps & import('vue').AllowedComponentProps & import('vue').ComponentCustomProps;
            $attrs: {
                [x: string]: unknown;
            };
            $refs: {
                [x: string]: unknown;
            } & {
                link: (import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
                    editor: Editor;
                    labels?: EditorLabels;
                }> & Readonly<{}>, {
                    close: () => boolean;
                }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, import('vue').PublicProps, {
                    labels: EditorLabels;
                }, false, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {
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
                }, HTMLDivElement, import('vue').ComponentProvideOptions, {
                    P: {};
                    B: {};
                    D: {};
                    C: {};
                    M: {};
                    Defaults: {};
                }, Readonly<{
                    editor: Editor;
                    labels?: EditorLabels;
                }> & Readonly<{}>, {
                    close: () => boolean;
                }, {}, {}, {}, {
                    labels: EditorLabels;
                }> | null)[];
                heading: (import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
                    editor: Editor;
                    levels: number[];
                    labels: EditorLabels;
                }> & Readonly<{}>, {
                    close: () => boolean;
                }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, import('vue').PublicProps, {}, false, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {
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
                align: (import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
                    editor: Editor;
                    labels: EditorLabels;
                }> & Readonly<{}>, {
                    close: () => boolean;
                }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, import('vue').PublicProps, {}, false, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {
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
                }, HTMLDivElement, import('vue').ComponentProvideOptions, {
                    P: {};
                    B: {};
                    D: {};
                    C: {};
                    M: {};
                    Defaults: {};
                }, Readonly<{
                    editor: Editor;
                    labels: EditorLabels;
                }> & Readonly<{}>, {
                    close: () => boolean;
                }, {}, {}, {}, {}> | null)[];
                color: (import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
                    editor: Editor;
                    labels: EditorLabels;
                }> & Readonly<{}>, {
                    close: () => boolean;
                }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, import('vue').PublicProps, {}, false, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {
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
                }, HTMLDivElement, import('vue').ComponentProvideOptions, {
                    P: {};
                    B: {};
                    D: {};
                    C: {};
                    M: {};
                    Defaults: {};
                }, Readonly<{
                    editor: Editor;
                    labels: EditorLabels;
                }> & Readonly<{}>, {
                    close: () => boolean;
                }, {}, {}, {}, {}> | null)[];
            };
            $slots: Readonly<{
                [name: string]: import('vue').Slot<any> | undefined;
            }>;
            $root: import('vue').ComponentPublicInstance | null;
            $parent: import('vue').ComponentPublicInstance | null;
            $host: Element | null;
            $emit: (event: string, ...args: any[]) => void;
            $el: HTMLMenuElement;
            $options: import('vue').ComponentOptionsBase<Readonly<{
                editor: Editor;
                items?: ToolbarItem[];
                headingLevels?: number[];
                labels?: Partial<EditorLabels>;
                position?: ToolbarPosition;
            }> & Readonly<{}>, {
                closeMenus: () => boolean;
            }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, {
                labels: Partial<EditorLabels>;
                position: ToolbarPosition;
                items: ToolbarItem[];
                headingLevels: number[];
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
            labels: Partial<EditorLabels>;
            position: ToolbarPosition;
            items: ToolbarItem[];
            headingLevels: number[];
        }> & Omit<Readonly<{
            editor: Editor;
            items?: ToolbarItem[];
            headingLevels?: number[];
            labels?: Partial<EditorLabels>;
            position?: ToolbarPosition;
        }> & Readonly<{}>, "closeMenus" | ("labels" | "position" | "items" | "headingLevels")> & import('vue').ShallowUnwrapRef<{
            closeMenus: () => boolean;
        }> & {} & import('vue').ComponentCustomProperties & {} & {
            $slots: Readonly<{
                start?: (props: {
                    editor: Editor;
                }) => unknown;
                end?: (props: {
                    editor: Editor;
                }) => unknown;
            }> & {
                start?: (props: {
                    editor: Editor;
                }) => unknown;
                end?: (props: {
                    editor: Editor;
                }) => unknown;
            };
        }) | null;
        linkDialog: import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
            open?: boolean;
        } & {
            editor: Editor;
            labels: EditorLabels;
        }> & Readonly<{
            "onUpdate:open"?: ((value: boolean) => any) | undefined;
        }>, {
            open: () => Promise<void>;
            dismiss: () => boolean;
        }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
            "update:open": (value: boolean) => any;
        }, import('vue').PublicProps, {}, false, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {
            boxRef: HTMLDivElement;
            hrefInput: HTMLInputElement;
        }, any, import('vue').ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<{
            open?: boolean;
        } & {
            editor: Editor;
            labels: EditorLabels;
        }> & Readonly<{
            "onUpdate:open"?: ((value: boolean) => any) | undefined;
        }>, {
            open: () => Promise<void>;
            dismiss: () => boolean;
        }, {}, {}, {}, {}> | null;
    };
    rootEl: any;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<__VLS_PublicProps, {
    editor: Editor;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: string) => any;
    "update:fullscreen": (value: boolean) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
    "onUpdate:fullscreen"?: ((value: boolean) => any) | undefined;
}>, {
    fill: boolean;
    extensions: AnyExtension[];
    labels: Partial<EditorLabels>;
    toolbar: ToolbarItem[];
    placeholder: string;
    headingLevels: number[];
    modelValue: string;
    fullscreenable: boolean;
    showToolbar: boolean;
    toolbarPosition: ToolbarPosition;
    toolbarTarget: string | HTMLElement | null;
    appearance: "boxed" | "bare";
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    root: HTMLDivElement;
    toolbarRef: ({
        $: import('vue').ComponentInternalInstance;
        $data: {};
        $props: {
            readonly editor: Editor;
            readonly items?: ToolbarItem[] | undefined;
            readonly headingLevels?: number[] | undefined;
            readonly labels?: Partial<EditorLabels> | undefined;
            readonly position?: ToolbarPosition | undefined;
        } & import('vue').VNodeProps & import('vue').AllowedComponentProps & import('vue').ComponentCustomProps;
        $attrs: {
            [x: string]: unknown;
        };
        $refs: {
            [x: string]: unknown;
        } & {
            link: (import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
                editor: Editor;
                labels?: EditorLabels;
            }> & Readonly<{}>, {
                close: () => boolean;
            }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, import('vue').PublicProps, {
                labels: EditorLabels;
            }, false, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {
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
            }, HTMLDivElement, import('vue').ComponentProvideOptions, {
                P: {};
                B: {};
                D: {};
                C: {};
                M: {};
                Defaults: {};
            }, Readonly<{
                editor: Editor;
                labels?: EditorLabels;
            }> & Readonly<{}>, {
                close: () => boolean;
            }, {}, {}, {}, {
                labels: EditorLabels;
            }> | null)[];
            heading: (import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
                editor: Editor;
                levels: number[];
                labels: EditorLabels;
            }> & Readonly<{}>, {
                close: () => boolean;
            }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, import('vue').PublicProps, {}, false, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {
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
            align: (import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
                editor: Editor;
                labels: EditorLabels;
            }> & Readonly<{}>, {
                close: () => boolean;
            }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, import('vue').PublicProps, {}, false, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {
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
            }, HTMLDivElement, import('vue').ComponentProvideOptions, {
                P: {};
                B: {};
                D: {};
                C: {};
                M: {};
                Defaults: {};
            }, Readonly<{
                editor: Editor;
                labels: EditorLabels;
            }> & Readonly<{}>, {
                close: () => boolean;
            }, {}, {}, {}, {}> | null)[];
            color: (import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
                editor: Editor;
                labels: EditorLabels;
            }> & Readonly<{}>, {
                close: () => boolean;
            }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, import('vue').PublicProps, {}, false, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {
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
            }, HTMLDivElement, import('vue').ComponentProvideOptions, {
                P: {};
                B: {};
                D: {};
                C: {};
                M: {};
                Defaults: {};
            }, Readonly<{
                editor: Editor;
                labels: EditorLabels;
            }> & Readonly<{}>, {
                close: () => boolean;
            }, {}, {}, {}, {}> | null)[];
        };
        $slots: Readonly<{
            [name: string]: import('vue').Slot<any> | undefined;
        }>;
        $root: import('vue').ComponentPublicInstance | null;
        $parent: import('vue').ComponentPublicInstance | null;
        $host: Element | null;
        $emit: (event: string, ...args: any[]) => void;
        $el: HTMLMenuElement;
        $options: import('vue').ComponentOptionsBase<Readonly<{
            editor: Editor;
            items?: ToolbarItem[];
            headingLevels?: number[];
            labels?: Partial<EditorLabels>;
            position?: ToolbarPosition;
        }> & Readonly<{}>, {
            closeMenus: () => boolean;
        }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, {
            labels: Partial<EditorLabels>;
            position: ToolbarPosition;
            items: ToolbarItem[];
            headingLevels: number[];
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
        labels: Partial<EditorLabels>;
        position: ToolbarPosition;
        items: ToolbarItem[];
        headingLevels: number[];
    }> & Omit<Readonly<{
        editor: Editor;
        items?: ToolbarItem[];
        headingLevels?: number[];
        labels?: Partial<EditorLabels>;
        position?: ToolbarPosition;
    }> & Readonly<{}>, "closeMenus" | ("labels" | "position" | "items" | "headingLevels")> & import('vue').ShallowUnwrapRef<{
        closeMenus: () => boolean;
    }> & {} & import('vue').ComponentCustomProperties & {} & {
        $slots: Readonly<{
            start?: (props: {
                editor: Editor;
            }) => unknown;
            end?: (props: {
                editor: Editor;
            }) => unknown;
        }> & {
            start?: (props: {
                editor: Editor;
            }) => unknown;
            end?: (props: {
                editor: Editor;
            }) => unknown;
        };
    }) | null;
    linkDialog: import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
        open?: boolean;
    } & {
        editor: Editor;
        labels: EditorLabels;
    }> & Readonly<{
        "onUpdate:open"?: ((value: boolean) => any) | undefined;
    }>, {
        open: () => Promise<void>;
        dismiss: () => boolean;
    }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
        "update:open": (value: boolean) => any;
    }, import('vue').PublicProps, {}, false, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {
        boxRef: HTMLDivElement;
        hrefInput: HTMLInputElement;
    }, any, import('vue').ComponentProvideOptions, {
        P: {};
        B: {};
        D: {};
        C: {};
        M: {};
        Defaults: {};
    }, Readonly<{
        open?: boolean;
    } & {
        editor: Editor;
        labels: EditorLabels;
    }> & Readonly<{
        "onUpdate:open"?: ((value: boolean) => any) | undefined;
    }>, {
        open: () => Promise<void>;
        dismiss: () => boolean;
    }, {}, {}, {}, {}> | null;
}, any>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=MarkdownEditor.vue.d.ts.map