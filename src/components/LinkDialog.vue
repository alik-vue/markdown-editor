<script setup lang="ts">
import { getMarkRange } from '@tiptap/core';
import type { Editor } from '@tiptap/vue-3';
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue';
import type { EditorLabels } from '../labels';
import { isSafeLinkAddress } from '../link';
import { type Anchor, floatBy } from '../position';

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
const props = defineProps<{
    editor: Editor;
    labels: EditorLabels;
}>();

/** Whether the dialog is open. */
const visible = defineModel<boolean>('open', { default: false });
/** Whether the dialog edits a link that is there, not a new one. */
const editing = ref(false);
const text = ref('');
const href = ref('');
const boxRef = ref<HTMLElement | null>(null);
const hrefInput = ref<HTMLInputElement | null>(null);
const position = ref<{ left: number; top: number } | null>(null);

/** What the dialog edits: the range, its words as they were, whether it was a link. */
let target = { from: 0, to: 0, text: '', linked: false };

/** An address that may be linked, or none at all on a link (which takes it off). */
const canSave = computed(() =>
    href.value.trim() === '' ? editing.value : isSafeLinkAddress(href.value),
);

const open = async () => {
    const { state } = props.editor;
    const linkType = state.schema.marks.link;
    const { from, to } = state.selection;
    const range = linkType ? getMarkRange(state.doc.resolve(from), linkType) : undefined;
    const linked = range !== undefined && props.editor.isActive('link');
    const span = linked ? range : { from, to };

    target = {
        from: span.from,
        to: span.to,
        text: state.doc.textBetween(span.from, span.to, ' '),
        linked,
    };
    editing.value = linked;
    text.value = target.text;
    href.value = linked ? (props.editor.getAttributes('link').href ?? '') : '';
    position.value = null;
    visible.value = true;

    await nextTick();
    place();
    // A hidden field takes no focus: it is shown once placed, a render later.
    await nextTick();
    hrefInput.value?.focus();
    hrefInput.value?.select();
};

/** The selection's box on the screen, from its two ends. */
const selectionAnchor = (): Anchor => {
    const start = props.editor.view.coordsAtPos(target.from);
    const end = props.editor.view.coordsAtPos(target.to);

    return {
        left: Math.min(start.left, end.left),
        right: Math.max(start.right, end.right),
        top: Math.min(start.top, end.top),
        bottom: Math.max(start.bottom, end.bottom),
    };
};

const place = () => {
    if (boxRef.value === null) {
        return;
    }

    const placed = floatBy(boxRef.value, selectionAnchor(), { gap: 8, width: 320 });
    position.value = { left: placed.left, top: placed.top };
};

const close = (): boolean => {
    const wasOpen = visible.value;
    visible.value = false;

    return wasOpen;
};

const cancel = () => {
    close();
    props.editor.chain().focus().setTextSelection({ from: target.from, to: target.to }).run();
};

const save = () => {
    if (!canSave.value) {
        return;
    }

    const address = href.value.trim();
    const words = text.value;
    const range = { from: target.from, to: target.to };
    const chain = props.editor.chain().focus();

    close();

    if (address === '') {
        chain.setTextSelection(range).extendMarkRange('link').unsetLink().run();

        return;
    }

    const rewritten = words !== target.text || range.from === range.to;

    if (rewritten) {
        const content = words === '' ? address : words;

        chain
            .insertContentAt(range, { type: 'text', text: content, marks: [{ type: 'link', attrs: { href: address } }] })
            .setTextSelection(range.from + content.length)
            .unsetMark('link')
            .run();

        return;
    }

    chain.setTextSelection(range).setLink({ href: address }).setTextSelection(range.to).run();
};

/** Enter saves, Escape cancels — and goes no further, a dialog around the editor stays. */
const onKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        save();
    } else if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        cancel();
    }
};

const onPointerdownOutside = (event: PointerEvent) => {
    if (visible.value && boxRef.value && !boxRef.value.contains(event.target as Node)) {
        close();
    }
};

onMounted(() => {
    props.editor.storage.linkDialog.open = () => void open();
    document.addEventListener('pointerdown', onPointerdownOutside, true);
});

onUnmounted(() => {
    if (props.editor.storage.linkDialog?.open) {
        props.editor.storage.linkDialog.open = null;
    }

    document.removeEventListener('pointerdown', onPointerdownOutside, true);
});

/** Escape from the editor around: cancels the dialog; true when it was open. */
const dismiss = (): boolean => {
    if (!visible.value) {
        return false;
    }

    cancel();

    return true;
};

defineExpose({ open, dismiss });
</script>

<template>
    <div
        v-if="visible"
        ref="boxRef"
        class="vme-link-dialog"
        role="dialog"
        :aria-label="editing ? labels.editLink : labels.addLink"
        :style="{
            left: `${position?.left ?? 0}px`,
            top: `${position?.top ?? 0}px`,
            visibility: position === null ? 'hidden' : undefined,
        }"
        @keydown="onKeydown"
    >
        <label class="vme-link-dialog-field">
            <span class="vme-link-dialog-label">{{ labels.linkText }}</span>
            <input v-model="text" type="text" class="vme-link-dialog-input" data-link-text />
        </label>
        <label class="vme-link-dialog-field">
            <span class="vme-link-dialog-label">{{ labels.linkUrl }}</span>
            <input
                ref="hrefInput"
                v-model="href"
                type="url"
                class="vme-link-dialog-input"
                :placeholder="labels.linkPlaceholder"
                data-link-href
            />
        </label>
        <div class="vme-link-dialog-actions">
            <button type="button" class="vme-link-dialog-btn" data-link-cancel @click="cancel">
                {{ labels.cancel }}
            </button>
            <button
                type="button"
                class="vme-link-dialog-btn vme-link-dialog-btn--save"
                :disabled="!canSave"
                data-link-save
                @click="save"
            >
                {{ labels.save }}
            </button>
        </div>
    </div>
</template>
