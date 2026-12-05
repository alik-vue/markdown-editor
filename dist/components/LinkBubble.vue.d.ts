import { Editor } from '@tiptap/vue-3';
import { EditorLabels } from '../labels';
/**
 * The address of the link the caret stands in, in a bubble under it: the
 * address itself (opened in a new tab), a button that copies it, one that
 * edits the link and one that takes it off. Shown while the editor has the
 * focus and the selection lies within one link; the buttons keep the
 * focus, so pressing them does not hide it.
 */
type __VLS_Props = {
    editor: Editor;
    labels: EditorLabels;
    /** Whether the link dialog is open; the bubble steps aside for it. */
    suppressed: boolean;
};
declare const _default: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    edit: () => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onEdit?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    boxRef: HTMLDivElement;
}, any>;
export default _default;
//# sourceMappingURL=LinkBubble.vue.d.ts.map