<script setup lang="ts">
import type { Editor } from '@tiptap/vue-3';
import { computed, ref } from 'vue';
import type { TextAlign } from '../align';
import type { EditorLabels } from '../labels';
import ToolbarMenu from './ToolbarMenu.vue';
import ToolbarMenuItem from './ToolbarMenuItem.vue';

/**
 * The alignment of the block under the caret, as its icon on the toolbar,
 * with a menu of the four to switch to and the shortcut of each.
 */
const props = defineProps<{
    editor: Editor;
    labels: EditorLabels;
}>();

const menu = ref<InstanceType<typeof ToolbarMenu> | null>(null);

const isApple = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/** The shortcut as the keyboard's own symbols: ⇧⌘L on a Mac, Ctrl+Shift+L elsewhere. */
const shortcut = (key: string): string => (isApple ? `⇧⌘${key}` : `Ctrl+Shift+${key}`);

const aligns = computed(() => [
    { align: 'left' as TextAlign, label: props.labels.alignLeft, icon: 'ri-align-left', key: 'L' },
    { align: 'center' as TextAlign, label: props.labels.alignCenter, icon: 'ri-align-center', key: 'E' },
    { align: 'right' as TextAlign, label: props.labels.alignRight, icon: 'ri-align-right', key: 'R' },
    { align: 'justify' as TextAlign, label: props.labels.alignJustify, icon: 'ri-align-justify', key: 'J' },
]);

/** Read on every render, which each transaction causes. */
const current = computed(() => {
    const stored = props.editor.getAttributes('heading').textAlign ?? props.editor.getAttributes('paragraph').textAlign;

    return aligns.value.find((each) => each.align === stored) ?? aligns.value[0];
});

const choose = (align: TextAlign) => {
    menu.value?.close();
    props.editor.chain().focus().setTextAlign(align).run();
};

/** Escape closes the menu; the editor asks before it handles the key itself. */
const close = (): boolean => menu.value?.close() ?? false;

defineExpose({ close });
</script>

<template>
    <ToolbarMenu
        ref="menu"
        name="align"
        :label="`${labels.align}: ${current.label}`"
        :title="labels.align"
        :menu-label="labels.align"
        :menu-width="230"
    >
        <template #button>
            <i :class="current.icon" aria-hidden="true"></i>
        </template>

        <ToolbarMenuItem
            v-for="each in aligns"
            :key="each.align"
            :checked="each.align === current.align"
            :data-align="each.align"
            @choose="choose(each.align)"
        >
            <template #start><i :class="each.icon"></i></template>
            {{ each.label }}
            <template #end><kbd class="vme-menu-item-shortcut">{{ shortcut(each.key) }}</kbd></template>
        </ToolbarMenuItem>
    </ToolbarMenu>
</template>
