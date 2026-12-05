<script setup lang="ts">
import type { Editor } from '@tiptap/vue-3';
import { computed, ref } from 'vue';
import { colorMarkName, highlightColors, textColors, type ColorKind } from '../colors';
import type { EditorLabels } from '../labels';
import ToolbarMenu from './ToolbarMenu.vue';
import ToolbarMenuItem from './ToolbarMenuItem.vue';

/**
 * The colour of the text under the caret and its highlight, in one menu:
 * the text's palette under one heading, the highlighter's under another,
 * each led by the choice that takes the colour off.
 */
const props = defineProps<{
    editor: Editor;
    labels: EditorLabels;
}>();

const menu = ref<InstanceType<typeof ToolbarMenu> | null>(null);

const palettes = { text: textColors, highlight: highlightColors } as const;

/** The colour of a kind at the caret, null for none. Read on every transaction. */
const currentOf = (kind: ColorKind): string | null =>
    palettes[kind].find((color) => props.editor.isActive(colorMarkName(kind, color))) ?? null;

const currentText = computed(() => currentOf('text'));
const currentHighlight = computed(() => currentOf('highlight'));

/** Sets a colour of a kind on the selection, or takes the kind off (null). */
const choose = (kind: ColorKind, color: string | null) => {
    menu.value?.close();

    const chain = props.editor.chain().focus();

    if (color === null) {
        palettes[kind].forEach((each) => chain.unsetMark(colorMarkName(kind, each)));
    } else {
        // The colours of a kind exclude one another: this one replaces any other.
        chain.setMark(colorMarkName(kind, color));
    }

    chain.run();
};

/** Escape closes the menu; the editor asks before it handles the key itself. */
const close = (): boolean => menu.value?.close() ?? false;

defineExpose({ close });
</script>

<template>
    <ToolbarMenu ref="menu" name="color" :label="labels.color" :menu-width="220">
        <template #button>
            <i class="ri-palette-line" aria-hidden="true"></i>
        </template>

        <div class="vme-menu-section" role="group" :aria-label="labels.textColor">
            <div class="vme-menu-heading" aria-hidden="true">{{ labels.textColor }}</div>
            <ToolbarMenuItem :checked="currentText === null" data-text-color="" @choose="choose('text', null)">
                <template #start><span class="vme-swatch vme-swatch--text-default"></span></template>
                {{ labels.defaultColor }}
            </ToolbarMenuItem>
            <ToolbarMenuItem
                v-for="color in textColors"
                :key="color"
                :checked="currentText === color"
                :data-text-color="color"
                @choose="choose('text', color)"
            >
                <template #start><span class="vme-swatch" :style="{ background: `var(--vme-text-${color})` }"></span></template>
                {{ labels.colorName(color) }}
            </ToolbarMenuItem>
        </div>

        <div class="vme-menu-separator" role="separator"></div>

        <div class="vme-menu-section" role="group" :aria-label="labels.highlight">
            <div class="vme-menu-heading" aria-hidden="true">{{ labels.highlight }}</div>
            <ToolbarMenuItem
                :checked="currentHighlight === null"
                data-highlight-color=""
                @choose="choose('highlight', null)"
            >
                <template #start><span class="vme-swatch vme-swatch--none"></span></template>
                {{ labels.noHighlight }}
            </ToolbarMenuItem>
            <ToolbarMenuItem
                v-for="color in highlightColors"
                :key="color"
                :checked="currentHighlight === color"
                :data-highlight-color="color"
                @choose="choose('highlight', color)"
            >
                <template #start>
                    <span class="vme-swatch vme-swatch--highlight" :style="{ background: `var(--vme-highlight-${color})` }"></span>
                </template>
                {{ labels.colorName(color) }}
            </ToolbarMenuItem>
        </div>
    </ToolbarMenu>
</template>
