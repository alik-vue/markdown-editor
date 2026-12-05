<script setup lang="ts">
import { getMarkRange } from '@tiptap/core';
import type { Editor } from '@tiptap/vue-3';
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import type { EditorLabels } from '../labels';
import { isSafeLinkAddress } from '../link';
import { floatBy } from '../position';

/**
 * The address of the link the caret stands in, in a bubble under it: the
 * address itself (opened in a new tab), a button that copies it, one that
 * edits the link and one that takes it off. Shown while the editor has the
 * focus and the selection lies within one link; the buttons keep the
 * focus, so pressing them does not hide it.
 */
const props = defineProps<{
    editor: Editor;
    labels: EditorLabels;
    /** Whether the link dialog is open; the bubble steps aside for it. */
    suppressed: boolean;
}>();

const emit = defineEmits<{
    edit: [];
}>();

const href = ref<string | null>(null);
const copied = ref(false);
const boxRef = ref<HTMLElement | null>(null);
const position = ref<{ left: number; top: number } | null>(null);

/** The link under the selection, or null. */
const currentLink = (): { from: number; to: number; href: string } | null => {
    const { state } = props.editor;
    const linkType = state.schema.marks.link;

    if (!linkType || !props.editor.isFocused || !props.editor.isActive('link')) {
        return null;
    }

    const range = getMarkRange(state.selection.$from, linkType);

    if (range === undefined || state.selection.to > range.to) {
        return null;
    }

    return { ...range, href: props.editor.getAttributes('link').href ?? '' };
};

let shownRange: { from: number; to: number } | null = null;

const update = async () => {
    const link = currentLink();

    if (link === null) {
        href.value = null;
        shownRange = null;

        return;
    }

    const moved = shownRange?.from !== link.from || shownRange?.to !== link.to;

    href.value = link.href;
    shownRange = { from: link.from, to: link.to };

    if (moved) {
        copied.value = false;
        position.value = null;
        await nextTick();

        if (boxRef.value === null) {
            return;
        }

        const start = props.editor.view.coordsAtPos(link.from);
        const placed = floatBy(boxRef.value, { left: start.left, right: start.left, top: start.top, bottom: start.bottom }, {
            preferUp: true,
            gap: 8,
            width: 320,
        });
        position.value = { left: placed.left, top: placed.top };
    }
};

/** A blur waits a moment: the focus may only be passing through the bubble. */
const onBlur = () => {
    setTimeout(() => void update(), 0);
};

const copy = async () => {
    if (href.value === null) {
        return;
    }

    try {
        await navigator.clipboard.writeText(href.value);
        copied.value = true;
    } catch {
        copied.value = false;
    }
};

const unlink = () => {
    props.editor.chain().focus().extendMarkRange('link').unsetLink().run();
};

const onUpdate = () => void update();

onMounted(() => {
    props.editor.on('selectionUpdate', onUpdate);
    props.editor.on('transaction', onUpdate);
    props.editor.on('focus', onUpdate);
    props.editor.on('blur', onBlur);
});

onUnmounted(() => {
    props.editor.off('selectionUpdate', onUpdate);
    props.editor.off('transaction', onUpdate);
    props.editor.off('focus', onUpdate);
    props.editor.off('blur', onBlur);
});
</script>

<template>
    <div
        v-if="href !== null && !suppressed"
        ref="boxRef"
        class="vme-link-bubble"
        role="toolbar"
        :aria-label="labels.link"
        :style="{
            left: `${position?.left ?? 0}px`,
            top: `${position?.top ?? 0}px`,
            visibility: position === null ? 'hidden' : undefined,
        }"
        @pointerdown.prevent
    >
        <!-- An address with an unsafe protocol (`javascript:`) is shown, never opened. -->
        <a
            v-if="isSafeLinkAddress(href)"
            class="vme-link-bubble-href"
            :href="href"
            target="_blank"
            rel="noopener noreferrer"
            :title="href"
            >{{ href }}</a
        >
        <span v-else class="vme-link-bubble-href" :title="href">{{ href }}</span>
        <button
            type="button"
            class="vme-toolbar-btn"
            :aria-label="copied ? labels.copied : labels.copyLink"
            :title="copied ? labels.copied : labels.copyLink"
            data-link-copy
            @click="copy"
        >
            <i :class="copied ? 'ri-check-line' : 'ri-file-copy-line'" aria-hidden="true"></i>
        </button>
        <button
            type="button"
            class="vme-toolbar-btn"
            :aria-label="labels.editLink"
            :title="labels.editLink"
            data-link-edit
            @click="emit('edit')"
        >
            <i class="ri-pencil-line" aria-hidden="true"></i>
        </button>
        <button
            type="button"
            class="vme-toolbar-btn"
            :aria-label="labels.removeLink"
            :title="labels.removeLink"
            data-link-remove
            @click="unlink"
        >
            <i class="ri-link-unlink" aria-hidden="true"></i>
        </button>
    </div>
</template>
