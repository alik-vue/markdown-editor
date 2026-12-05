<script setup lang="ts">
import type { AnyExtension } from '@tiptap/core';
import { Editor, EditorContent } from '@tiptap/vue-3';
import { computed, onUnmounted, ref, watch } from 'vue';
import { defaultLabels, type EditorLabels } from '../labels';
import { editorExtensions } from '../markdown';
import type { ToolbarItem, ToolbarPosition } from '../toolbar';
import LinkBubble from './LinkBubble.vue';
import LinkDialog from './LinkDialog.vue';
import MarkdownToolbar from './MarkdownToolbar.vue';

export type { ToolbarAction, ToolbarButtonItem, ToolbarItem, ToolbarPosition } from '../toolbar';

const props = withDefaults(
    defineProps<{
        modelValue?: string;
        /** The toolbar's items in order: built-in actions, `'|'`, or buttons of your own. */
        toolbar?: ToolbarItem[];
        placeholder?: string;
        /**
         * Extra Tiptap extensions appended after the built-in set (StarterKit, Markdown, the colours).
         * Build them with the constructors exported by this package so they share its
         * bundled Tiptap/ProseMirror copy. Read once when the editor is created.
         */
        extensions?: AnyExtension[];
        /** The heading levels the paragraph style menu offers. */
        headingLevels?: number[];
        /** Offer a button that spreads the editor over the whole window. */
        fullscreenable?: boolean;
        /** Any of the texts the editor draws, translated. */
        labels?: Partial<EditorLabels>;
        /** Draw the toolbar at all. Off, a `MarkdownToolbar` elsewhere may drive the editor. */
        showToolbar?: boolean;
        /** Which edge of the text the toolbar stands at; its menus open away from it. */
        toolbarPosition?: ToolbarPosition;
        /**
         * Move the toolbar out of the editor, to this element or selector (a Vue
         * `Teleport`, deferred, so the target may come later in the same render).
         * The fullscreen button is not offered then.
         */
        toolbarTarget?: string | HTMLElement | null;
        /** `boxed`: a framed field. `bare`: the text alone — no border, background or padding. */
        appearance?: 'boxed' | 'bare';
        /** Fill the parent's height: the toolbar stays put and the text scrolls inside. */
        fill?: boolean;
    }>(),
    {
        modelValue: '',
        toolbar: undefined,
        placeholder: undefined,
        extensions: undefined,
        headingLevels: () => [1, 2, 3],
        fullscreenable: false,
        labels: undefined,
        showToolbar: true,
        toolbarPosition: 'top',
        toolbarTarget: null,
        appearance: 'boxed',
        fill: false,
    },
);

const emit = defineEmits<{
    'update:modelValue': [value: string];
}>();

/** Whether the editor covers the window. Escape brings it back. */
const fullscreen = defineModel<boolean>('fullscreen', { default: false });

defineSlots<{
    /**
     * Extra toolbar items after the toolbar's own. Rendered inside the toolbar's
     * `<menu>`, so supply `<li>` elements; the editor is passed in for commands.
     */
    toolbar?: (props: { editor: Editor }) => unknown;
    /** Extra toolbar items before the toolbar's own — supply `<li>` elements. */
    'toolbar-start'?: (props: { editor: Editor }) => unknown;
}>();

const labels = computed((): EditorLabels => ({ ...defaultLabels, ...props.labels }));

/**
 * Tiptap keeps an empty paragraph after a document's last block when that
 * block is not a paragraph, and the Markdown serializer writes it out as
 * `&nbsp;` — a line the document gains every time it is opened and edited.
 * Only that artefact goes; a paragraph with text in it is never touched.
 */
function withoutTrailingParagraph(markdown: string): string {
    return markdown.replace(/\n\n&nbsp;$/u, '');
}

const editor = new Editor({
    editorProps: {
        attributes: {
            class: 'vme-prosemirror vme-prose',
            ...(props.placeholder ? { 'data-placeholder': props.placeholder } : {}),
        },
        handleClick: (_view, _pos, event) => {
            const target = event.target as HTMLElement;
            if (target.tagName === 'A' || target.closest('a')) {
                event.preventDefault();
                return true;
            }
            return false;
        },
    },
    extensions: editorExtensions(props.extensions ?? []),
    content: props.modelValue ?? '',
    contentType: 'markdown',
    /*
     * Content given at creation skips the transaction pipeline, so a
     * document ending in a list or a quote still owes its trailing
     * paragraph and would gain it on whatever transaction comes first.
     * When that is the focus transaction desktop Safari dispatches in the
     * middle of `chain().focus()…run()`, the command's transaction no
     * longer matches the document and ProseMirror throws "Applying a
     * mismatched transaction". Settling it here, unrecorded and unreported,
     * leaves nothing for the focus to change.
     */
    onCreate({ editor }) {
        editor.view.dispatch(editor.state.tr.setMeta('addToHistory', false).setMeta('preventUpdate', true));
    },
    onUpdate({ editor }) {
        emit('update:modelValue', withoutTrailingParagraph(editor.getMarkdown()));
    },
});

watch(
    () => props.modelValue,
    (value) => {
        const currentContent = withoutTrailingParagraph(editor.getMarkdown());
        if (value !== currentContent) {
            editor.commands.setContent(value ?? '', { contentType: 'markdown', emitUpdate: false });
        }
    },
);

/*
 * ---------------------------------------------------------------------
 * Fullscreen. The editor stays where it is in the page — fixed, not
 * teleported — so a dialog it lives in keeps counting it as its own. An
 * ancestor with a transform, filter, backdrop-filter, contain or
 * will-change would become the box a fixed element is placed in, so those
 * are lifted off the ancestors for as long as the editor covers them.
 * ---------------------------------------------------------------------
 */

const root = ref<HTMLElement | null>(null);
const toolbarRef = ref<InstanceType<typeof MarkdownToolbar> | null>(null);
const linkDialog = ref<InstanceType<typeof LinkDialog> | null>(null);

/** Whether the link dialog is open, for the bubble over a link to step aside. */
const linkDialogOpen = ref(false);

const CONTAINING_BLOCK_STYLES: Record<string, string> = {
    transform: 'none',
    translate: 'none',
    scale: 'none',
    rotate: 'none',
    perspective: 'none',
    filter: 'none',
    'backdrop-filter': 'none',
    contain: 'none',
    'will-change': 'auto',
};

let lifted: { element: HTMLElement; property: string; value: string; priority: string }[] = [];

function liftContainingBlocks(): void {
    for (
        let element = root.value?.parentElement ?? null;
        element !== null && element !== document.body;
        element = element.parentElement
    ) {
        const computedStyle = getComputedStyle(element);

        for (const [property, neutral] of Object.entries(CONTAINING_BLOCK_STYLES)) {
            const current = computedStyle.getPropertyValue(property);

            if (current === '' || current === neutral) {
                continue;
            }

            lifted.push({
                element,
                property,
                value: element.style.getPropertyValue(property),
                priority: element.style.getPropertyPriority(property),
            });
            element.style.setProperty(property, neutral, 'important');
        }
    }
}

function restoreContainingBlocks(): void {
    for (const { element, property, value, priority } of lifted) {
        if (value === '') {
            element.style.removeProperty(property);
        } else {
            element.style.setProperty(property, value, priority);
        }
    }

    lifted = [];
}

/** An open menu or the link dialog closes first; only then does Escape leave fullscreen. */
function closeMenus(): boolean {
    return (linkDialog.value?.dismiss() ?? false) || (toolbarRef.value?.closeMenus() ?? false);
}

/**
 * Escape inside the editor, in the capture phase: anything wrapping the
 * editor sees the key first and may keep it (an autocomplete of its own);
 * whatever it lets through closes a menu or leaves fullscreen, and goes no
 * further — a dialog around the editor would close on the same key.
 */
function onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Escape') {
        return;
    }

    if (closeMenus()) {
        event.preventDefault();
        event.stopPropagation();

        return;
    }

    if (fullscreen.value) {
        fullscreen.value = false;
        event.preventDefault();
        event.stopPropagation();
    }
}

/**
 * Escape from outside the editor — the fullscreen button does not take
 * the focus — still leaves fullscreen, ahead of every other listener. A
 * key pressed inside the editor is left to `onKeydown`.
 */
function onWindowKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Escape' || root.value?.contains(event.target as Node)) {
        return;
    }

    closeMenus();
    fullscreen.value = false;
    event.preventDefault();
    event.stopPropagation();
}

watch(fullscreen, (on) => {
    if (on) {
        liftContainingBlocks();
        window.addEventListener('keydown', onWindowKeydown, true);
    } else {
        restoreContainingBlocks();
        window.removeEventListener('keydown', onWindowKeydown, true);
    }
});

onUnmounted(() => {
    restoreContainingBlocks();
    window.removeEventListener('keydown', onWindowKeydown, true);
    editor.destroy();
});

defineExpose({ editor });
</script>

<template>
    <div
        v-if="editor"
        ref="root"
        class="vme-editor"
        :class="{
            'is-fullscreen': fullscreen,
            'vme-editor--bare': appearance === 'bare',
            'vme-editor--fill': fill,
            'vme-editor--toolbar-bottom': toolbarPosition === 'bottom',
        }"
        @keydown.capture="onKeydown"
    >
        <Teleport v-if="showToolbar" :to="toolbarTarget ?? 'body'" :disabled="!toolbarTarget" defer>
            <MarkdownToolbar
                ref="toolbarRef"
                :editor="editor"
                :items="toolbar"
                :heading-levels="headingLevels"
                :labels="labels"
                :position="toolbarPosition"
            >
                <template v-if="$slots['toolbar-start']" #start>
                    <slot name="toolbar-start" :editor="editor" />
                </template>
                <template #end>
                    <slot name="toolbar" :editor="editor" />
                    <li v-if="fullscreenable && !toolbarTarget" class="vme-toolbar-end">
                        <button
                            type="button"
                            class="vme-toolbar-btn vme-fullscreen-btn"
                            :aria-pressed="fullscreen"
                            :aria-label="fullscreen ? labels.exitFullscreen : labels.fullscreen"
                            :title="fullscreen ? labels.exitFullscreen : labels.fullscreen"
                            @pointerdown.prevent
                            @click="fullscreen = !fullscreen"
                        >
                            <i :class="fullscreen ? 'ri-fullscreen-exit-line' : 'ri-fullscreen-line'"></i>
                        </button>
                    </li>
                </template>
            </MarkdownToolbar>
        </Teleport>
        <div class="vme-content">
            <EditorContent :editor></EditorContent>
        </div>
        <LinkDialog
            ref="linkDialog"
            :editor="editor"
            :labels="labels"
            v-model:open="linkDialogOpen"
        />
        <LinkBubble
            :editor="editor"
            :labels="labels"
            :suppressed="linkDialogOpen"
            @edit="editor.storage.linkDialog.open?.()"
        />
    </div>
</template>
