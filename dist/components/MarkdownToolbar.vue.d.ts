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
 * menus (paragraph style, colour, link) open upwards.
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
    rootEl: HTMLMenuElement;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<__VLS_Props, {
    closeMenus: typeof closeMenus;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    labels: Partial<EditorLabels>;
    position: ToolbarPosition;
    items: ToolbarItem[];
    headingLevels: number[];
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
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
}, HTMLMenuElement>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=MarkdownToolbar.vue.d.ts.map