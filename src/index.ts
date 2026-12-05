import MarkdownEditor from './components/MarkdownEditor.vue';
import MarkdownToolbar from './components/MarkdownToolbar.vue';
import MarkdownView from './components/MarkdownView.vue';
import './styles/index.css';

export { MarkdownEditor, MarkdownToolbar, MarkdownView };
export type { ToolbarAction, ToolbarButtonItem, ToolbarItem, ToolbarPosition } from './toolbar';
export { defaultToolbar } from './toolbar';
export { markdownToHtml } from './markdown';
export { colorMarkName, highlightColors, textColors } from './colors';
export type { ColorKind, HighlightColor, TextColor } from './colors';
export { textAligns } from './align';
export type { TextAlign } from './align';
export { defaultLabels } from './labels';
export type { EditorLabels } from './labels';

/**
 * Constructors from the editor's own bundled Tiptap/ProseMirror copy, so consumers can
 * build extensions for the `extensions` prop without installing a second ProseMirror.
 */
export { Extension } from '@tiptap/core';
export { Plugin, PluginKey } from '@tiptap/pm/state';
export { Decoration, DecorationSet } from '@tiptap/pm/view';

export type { AnyExtension, Extensions } from '@tiptap/core';
export type { Editor } from '@tiptap/vue-3';
/*
 * The editor's commands (`setHeading`, `toggleBold`, `setLink`…) are typed by
 * the extensions that bring them, as augmentations of `@tiptap/core`. Naming
 * StarterKit's types here keeps them in the declarations, so a button's
 * `run(editor)` is typed in a consumer too.
 */
export type { StarterKitOptions } from '@tiptap/starter-kit';
export type { EditorState, Transaction } from '@tiptap/pm/state';
export type { EditorView, DecorationAttrs } from '@tiptap/pm/view';
export type { Node as ProseMirrorNode } from '@tiptap/pm/model';
