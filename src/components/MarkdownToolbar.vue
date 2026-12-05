<script setup lang="ts">
import type { Editor } from '@tiptap/vue-3';
import { computed, ref } from 'vue';
import { defaultLabels, type EditorLabels } from '../labels';
import { resolveToolbar, type ToolbarButtonItem, type ToolbarItem, type ToolbarPosition } from '../toolbar';
import AlignToolbarButton from './AlignToolbarButton.vue';
import ColorToolbarButton from './ColorToolbarButton.vue';
import HeadingToolbarButton from './HeadingToolbarButton.vue';
import LinkToolbarButton from './LinkToolbarButton.vue';
import ToolbarButton from './ToolbarButton.vue';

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
const props = withDefaults(
    defineProps<{
        editor: Editor;
        items?: ToolbarItem[];
        headingLevels?: number[];
        labels?: Partial<EditorLabels>;
        position?: ToolbarPosition;
    }>(),
    {
        items: undefined,
        headingLevels: () => [1, 2, 3],
        labels: undefined,
        position: 'top',
    },
);

defineSlots<{
    /** Items before the toolbar's own — supply `<li>` elements. */
    start?: (props: { editor: Editor }) => unknown;
    /** Items after the toolbar's own — supply `<li>` elements. */
    end?: (props: { editor: Editor }) => unknown;
}>();

const labels = computed((): EditorLabels => ({ ...defaultLabels, ...props.labels }));

const items = computed(() => resolveToolbar(props.items));

const heading = ref<InstanceType<typeof HeadingToolbarButton>[] | null>(null);
const link = ref<InstanceType<typeof LinkToolbarButton>[] | null>(null);
const align = ref<InstanceType<typeof AlignToolbarButton>[] | null>(null);
const color = ref<InstanceType<typeof ColorToolbarButton>[] | null>(null);

function isCustom(item: ToolbarItem): item is ToolbarButtonItem {
    return typeof item === 'object';
}

function itemKey(item: ToolbarItem, index: number): string {
    return `${isCustom(item) ? item.name : item}-${index}`;
}

/** The accessible name of a built-in button. */
function labelOf(action: string): string | undefined {
    return (labels.value as unknown as Record<string, unknown>)[action] as string | undefined;
}

/** Closes an open menu; true when one was open. */
function closeMenus(): boolean {
    return [...(heading.value ?? []), ...(link.value ?? []), ...(align.value ?? []), ...(color.value ?? [])].map((menu) => menu.close()).some(Boolean);
}

/** Escape inside the toolbar closes its menu, and goes no further when it did. */
function onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && closeMenus()) {
        event.preventDefault();
        event.stopPropagation();
    }
}

defineExpose({ closeMenus });
</script>

<template>
    <menu
        class="vme-toolbar"
        :class="`vme-toolbar--${position}`"
        role="toolbar"
        :aria-label="labels.toolbar"
        @keydown="onKeydown"
    >
        <slot name="start" :editor="editor" />
        <template v-for="(item, index) in items" :key="itemKey(item, index)">
            <li v-if="item === '|'" class="vme-toolbar-separator" aria-hidden="true"></li>
            <li v-else-if="item === 'link'">
                <LinkToolbarButton ref="link" :editor="editor" :labels="labels" />
            </li>
            <li v-else-if="item === 'heading'">
                <HeadingToolbarButton ref="heading" :editor="editor" :levels="headingLevels" :labels="labels" />
            </li>
            <li v-else-if="item === 'align'">
                <AlignToolbarButton ref="align" :editor="editor" :labels="labels" />
            </li>
            <li v-else-if="item === 'color'">
                <ColorToolbarButton ref="color" :editor="editor" :labels="labels" />
            </li>
            <li v-else-if="isCustom(item)">
                <button
                    type="button"
                    class="vme-toolbar-btn"
                    :class="[item.class, { 'is-active': item.isActive?.(editor), 'vme-toolbar-btn--text': item.text }]"
                    :disabled="item.isDisabled?.(editor) ?? false"
                    :aria-label="item.label"
                    :aria-pressed="item.isActive ? item.isActive(editor) : undefined"
                    :data-toolbar-item="item.name"
                    @pointerdown.prevent
                    @click="item.run(editor)"
                >
                    <i v-if="typeof item.icon === 'string'" :class="item.icon" aria-hidden="true"></i>
                    <component :is="item.icon" v-else-if="item.icon" class="vme-toolbar-icon" aria-hidden="true" />
                    <span v-if="item.text" class="vme-toolbar-btn-text">{{ item.text }}</span>
                    <span v-else-if="!item.icon" class="vme-toolbar-btn-text">{{ item.label }}</span>
                </button>
            </li>
            <li v-else>
                <ToolbarButton :editor="editor" :action="item" :label="labelOf(item)" />
            </li>
        </template>
        <slot name="end" :editor="editor" />
    </menu>
</template>
