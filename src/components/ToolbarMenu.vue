<script setup lang="ts">
import { nextTick, onUnmounted, ref, watch } from 'vue';
import { floatBy } from '../position';

/**
 * A toolbar button with a menu by it: the paragraph style, the alignment,
 * the colour.
 * The button and the rows keep the editor's focus — the button ignores the
 * pointer's press, and rows choose on pointerdown (see `ToolbarMenuItem`).
 * A press anywhere else closes the menu; Escape closes it through `close`.
 */
const props = withDefaults(
    defineProps<{
        /** The menu's name: the `vme-{name}-*` classes beside the generic ones. */
        name: string;
        /** The button's accessible name. */
        label: string;
        /** The button's tooltip. */
        title?: string;
        /** The menu's own accessible name. */
        menuLabel?: string;
        /** The menu's least width, to tell whether it fits to the right of the button. */
        menuWidth?: number;
    }>(),
    { title: undefined, menuLabel: undefined, menuWidth: 200 },
);

defineSlots<{
    /** What the button shows; a chevron follows it. */
    button: () => unknown;
    /** The rows; `close` shuts the menu. */
    default: (props: { close: () => boolean }) => unknown;
}>();

const open = ref(false);
const wrapperRef = ref<HTMLElement | null>(null);
const menuRef = ref<HTMLElement | null>(null);

/** The menu's place, set once it is drawn and measured. */
const position = ref<{ left: number; top: number } | null>(null);

/**
 * Near the window's right edge — a toolbar in a sidebar — the menu opens
 * leftwards, under the button's right edge, rather than off the screen.
 */
const alignEnd = ref(false);

/**
 * Places the menu by the button. The menu is fixed, so a toolbar that
 * scrolls sideways (a strip over a phone's keyboard) does not cut it off;
 * it opens downwards unless the room is above — always above from a
 * toolbar at the foot of the text.
 */
const place = () => {
    const wrapper = wrapperRef.value;
    const menu = menuRef.value;

    if (wrapper === null || menu === null) {
        return;
    }

    const placed = floatBy(menu, wrapper.getBoundingClientRect(), {
        preferUp: wrapper.closest('.vme-toolbar--bottom') !== null,
        width: props.menuWidth,
    });

    alignEnd.value = placed.alignEnd;
    position.value = { left: placed.left, top: placed.top };
};

const onPointerdownOutside = (event: PointerEvent) => {
    if (wrapperRef.value && !wrapperRef.value.contains(event.target as Node)) {
        open.value = false;
    }
};

/** The toolbar or the page moved under the menu: it closes rather than float apart. */
const onScrollOutside = (event: Event) => {
    if (!(event.target instanceof Node) || !menuRef.value?.contains(event.target)) {
        open.value = false;
    }
};

const onResize = () => {
    open.value = false;
};

const listen = (on: boolean) => {
    const method = on ? 'addEventListener' : 'removeEventListener';

    document[method]('pointerdown', onPointerdownOutside as EventListener, true);
    document[method]('scroll', onScrollOutside, true);
    window[method]('resize', onResize);
};

watch(open, async (isOpen) => {
    listen(isOpen);
    position.value = null;

    if (isOpen) {
        // Drawn hidden at the origin first, then measured and placed.
        await nextTick();
        place();
    }
});

onUnmounted(() => listen(false));

/** Closes the menu; true when it was open. */
const close = (): boolean => {
    const wasOpen = open.value;
    open.value = false;

    return wasOpen;
};

defineExpose({ close });
</script>

<template>
    <div ref="wrapperRef" class="vme-menu-wrapper" :class="`vme-${name}-wrapper`">
        <button
            type="button"
            class="vme-toolbar-btn vme-menu-btn"
            :class="[`vme-${name}-btn`, { 'is-active': open }]"
            aria-haspopup="menu"
            :aria-expanded="open"
            :aria-label="label"
            :title="title ?? label"
            :data-toolbar-item="name"
            @pointerdown.prevent
            @click="open = !open"
        >
            <slot name="button" />
            <i class="ri-arrow-down-s-line vme-menu-chevron" aria-hidden="true"></i>
        </button>

        <div
            v-if="open"
            ref="menuRef"
            class="vme-menu"
            :class="[`vme-${name}-menu`, { 'vme-menu--end': alignEnd, [`vme-${name}-menu--end`]: alignEnd }]"
            :style="{
                minWidth: `${menuWidth}px`,
                left: `${position?.left ?? 0}px`,
                top: `${position?.top ?? 0}px`,
                visibility: position === null ? 'hidden' : undefined,
            }"
            role="menu"
            :aria-label="menuLabel ?? label"
        >
            <slot :close="close" />
        </div>
    </div>
</template>
