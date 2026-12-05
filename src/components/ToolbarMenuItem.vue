<script setup lang="ts">
/**
 * A row of a toolbar menu: something at its start (an icon, a swatch), its
 * name, and at its end a check while it is the current choice — or a
 * shortcut, for a row that is an action. It chooses
 * on pointerdown, so the editor keeps its focus; a click with no pointer
 * behind it is the keyboard's.
 */
withDefaults(
    defineProps<{
        /** The current choice of a set; left out, the row is an action, with no check. */
        checked?: boolean;
    }>(),
    { checked: undefined },
);

const emit = defineEmits<{
    choose: [];
}>();

defineSlots<{
    start?: () => unknown;
    default: () => unknown;
    /** Something at the row's end in place of the check — a shortcut. */
    end?: () => unknown;
}>();

const onClick = (event: MouseEvent) => {
    if (event.detail === 0) {
        emit('choose');
    }
};
</script>

<template>
    <button
        type="button"
        :role="checked === undefined ? 'menuitem' : 'menuitemradio'"
        class="vme-menu-item"
        :class="{ 'is-active': checked }"
        :aria-checked="checked"
        @pointerdown.prevent="emit('choose')"
        @click="onClick"
    >
        <span v-if="$slots.start" class="vme-menu-item-start" aria-hidden="true"><slot name="start" /></span>
        <span class="vme-menu-item-label"><slot /></span>
        <span v-if="$slots.end" class="vme-menu-item-end"><slot name="end" /></span>
        <i v-else-if="checked !== undefined" class="ri-check-line vme-menu-item-check" aria-hidden="true"></i>
    </button>
</template>
