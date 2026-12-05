<script setup lang="ts">
import type { Editor } from '@tiptap/vue-3';
import { computed, ref } from 'vue';
import type { EditorLabels } from '../labels';
import ToolbarMenu from './ToolbarMenu.vue';
import ToolbarMenuItem from './ToolbarMenuItem.vue';

/**
 * The paragraph style of the block under the caret — plain text or a
 * heading — behind a text-size icon on the toolbar, with a menu of the
 * styles to switch to, the current one checked.
 */
const props = defineProps<{
    editor: Editor;
    levels: number[];
    labels: EditorLabels;
}>();

const menu = ref<InstanceType<typeof ToolbarMenu> | null>(null);

type Level = 1 | 2 | 3 | 4 | 5 | 6;

const styles = computed(() => [
    { level: 0, label: props.labels.paragraph, icon: 'ri-text' },
    ...props.levels.map((level) => ({
        level,
        label: props.labels.heading(level),
        icon: `ri-h-${level}`,
    })),
]);

/** 0 is plain text. Read on every render, which each transaction causes. */
const current = computed(
    () =>
        styles.value.find(
            (style) => style.level !== 0 && props.editor.isActive('heading', { level: style.level }),
        ) ?? styles.value[0],
);

const choose = (level: number) => {
    menu.value?.close();

    if (level === 0) {
        props.editor.chain().focus().setParagraph().run();
    } else {
        props.editor.chain().focus().setHeading({ level: level as Level }).run();
    }
};

/** Escape closes the menu; the editor asks before it handles the key itself. */
const close = (): boolean => menu.value?.close() ?? false;

defineExpose({ close });
</script>

<template>
    <ToolbarMenu
        ref="menu"
        name="heading"
        :label="`${labels.textStyle}: ${current.label}`"
        :title="labels.textStyle"
        :menu-label="labels.textStyle"
        :menu-width="200"
        :data-heading-current="current.level"
    >
        <template #button>
            <i class="ri-font-size" aria-hidden="true"></i>
        </template>

        <ToolbarMenuItem
            v-for="style in styles"
            :key="style.level"
            :checked="style.level === current.level"
            :data-heading-level="style.level"
            @choose="choose(style.level)"
        >
            <template #start><i :class="style.icon"></i></template>
            {{ style.label }}
        </ToolbarMenuItem>
    </ToolbarMenu>
</template>
