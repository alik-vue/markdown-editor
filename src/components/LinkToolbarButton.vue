<script setup lang="ts">
import type { Editor } from '@tiptap/vue-3';
import { computed, ref } from 'vue';
import { defaultLabels, type EditorLabels } from '../labels';
import ToolbarMenu from './ToolbarMenu.vue';
import ToolbarMenuItem from './ToolbarMenuItem.vue';

/**
 * The link menu: add or edit a link through the editor's link dialog
 * (Mod-K does the same), or take the link under the caret off.
 */
const props = withDefaults(
    defineProps<{
        editor: Editor;
        labels?: EditorLabels;
    }>(),
    { labels: () => defaultLabels },
);

const menu = ref<InstanceType<typeof ToolbarMenu> | null>(null);

const isActive = computed(() => props.editor.isActive('link'));

const isApple = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

const shortcut = isApple ? '⌘K' : 'Ctrl+K';

const addLink = () => {
    menu.value?.close();
    props.editor.storage.linkDialog?.open?.();
};

const removeLink = () => {
    menu.value?.close();
    props.editor.chain().focus().extendMarkRange('link').unsetLink().run();
};

/** Escape closes the menu; the editor asks before it handles the key itself. */
const close = (): boolean => menu.value?.close() ?? false;

defineExpose({ close });
</script>

<template>
    <ToolbarMenu ref="menu" name="link" :label="labels.link" :menu-width="220" :class="{ 'is-active': isActive }">
        <template #button>
            <i class="ri-link" aria-hidden="true"></i>
        </template>

        <ToolbarMenuItem data-link-add @choose="addLink">
            {{ isActive ? labels.editLink : labels.addLink }}
            <template #end><kbd class="vme-menu-item-shortcut">{{ shortcut }}</kbd></template>
        </ToolbarMenuItem>
        <ToolbarMenuItem v-if="isActive" data-link-remove @choose="removeLink">
            {{ labels.removeLink }}
        </ToolbarMenuItem>
    </ToolbarMenu>
</template>
