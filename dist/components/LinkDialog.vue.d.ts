import { Editor } from '@tiptap/vue-3';
import { EditorLabels } from '../labels';
/**
 * A link's text and address, asked for by the selection: a box under it
 * (over it, when the room is there) with both fields, Cancel and Save.
 * Opened from the toolbar's link menu, from Mod-K and from the bubble over
 * a link (`open`). On a link the whole link is taken; elsewhere the
 * selection, its words prefilled as the text.
 *
 * Saving with no address takes the link off. Changed text replaces the
 * words it covers; an empty selection gets the text, or the address when
 * no text is given.
 */
type __VLS_Props = {
    editor: Editor;
    labels: EditorLabels;
};
type __VLS_PublicProps = {
    'open'?: boolean;
} & __VLS_Props;
declare const _default: import('vue').DefineComponent<__VLS_PublicProps, {
    open: () => Promise<void>;
    dismiss: () => boolean;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    boxRef: HTMLDivElement;
    hrefInput: HTMLInputElement;
}, any>;
export default _default;
//# sourceMappingURL=LinkDialog.vue.d.ts.map