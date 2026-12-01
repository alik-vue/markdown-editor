<script setup lang="ts">
import type { AnyExtension } from '@tiptap/core';
import { computed } from 'vue';
import { markdownToHtml } from '../markdown';

/**
 * Markdown read rather than written: the same elements the editor draws
 * (`markdownToHtml`), under the same `.vme-prose` type, so a text looks the
 * same in the editor and out of it. Theme it with the same `--vme-*`
 * properties.
 *
 * A press on a link emits `link` with its address first; call
 * `event.preventDefault()` to handle it yourself (open it in place, say).
 */
const props = withDefaults(
    defineProps<{
        content?: string;
        /** Extra Tiptap extensions, as given to the editor. */
        extensions?: AnyExtension[];
        /** The element the text is drawn in. */
        tag?: string;
    }>(),
    { content: '', extensions: undefined, tag: 'div' },
);

const emit = defineEmits<{
    link: [href: string, event: MouseEvent];
}>();

const html = computed(() => markdownToHtml(props.content, props.extensions));

function onClick(event: MouseEvent): void {
    const anchor = (event.target as HTMLElement | null)?.closest?.('a');

    if (anchor) {
        emit('link', anchor.getAttribute('href') ?? '', event);
    }
}
</script>

<template>
    <component :is="tag" class="vme-view vme-prose" @click="onClick" v-html="html" />
</template>
