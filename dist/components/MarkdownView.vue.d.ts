import { AnyExtension } from '@tiptap/core';
/**
 * Markdown read rather than written: the same elements the editor draws
 * (`markdownToHtml`), under the same `.vme-prose` type, so a text looks the
 * same in the editor and out of it. Theme it with the same `--vme-*`
 * properties.
 *
 * A press on a link emits `link` with its address first; call
 * `event.preventDefault()` to handle it yourself (open it in place, say).
 */
type __VLS_Props = {
    content?: string;
    /** Extra Tiptap extensions, as given to the editor. */
    extensions?: AnyExtension[];
    /** The element the text is drawn in. */
    tag?: string;
};
declare const _default: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    link: (href: string, event: MouseEvent) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onLink?: ((href: string, event: MouseEvent) => any) | undefined;
}>, {
    content: string;
    extensions: AnyExtension[];
    tag: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
export default _default;
//# sourceMappingURL=MarkdownView.vue.d.ts.map