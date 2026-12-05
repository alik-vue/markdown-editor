/** A box on the screen something floats by: a button, a selection, a link. */
export interface Anchor {
    left: number;
    right: number;
    top: number;
    bottom: number;
}

export interface FloatOptions {
    /** Open upwards whenever it fits above, not only when below is short. */
    preferUp?: boolean;
    /** Gap between the anchor and the box. */
    gap?: number;
    /** The width to assume when the box has none yet (a test's DOM). */
    width?: number;
}

/** Room kept between a floating box and the window's edges. */
const EDGE = 8;

/**
 * Where a `position: fixed` box goes by an anchor: under it, or over it
 * when the room is there and not below; its left edge on the anchor's,
 * or its right edge on the anchor's right when the window ends first
 * (`alignEnd`).
 *
 * The box must already be drawn at `left: 0; top: 0`. An ancestor with a
 * transform, a filter or a backdrop filter is the box a fixed element is
 * placed in, not the window; the box's own place at the origin says where
 * that is, and the answer is corrected by it.
 */
export function floatBy(
    box: HTMLElement,
    anchor: Anchor,
    { preferUp = false, gap = 4, width: fallbackWidth = 0 }: FloatOptions = {},
): { left: number; top: number; alignEnd: boolean } {
    const origin = box.getBoundingClientRect();
    const width = box.offsetWidth || fallbackWidth;
    const height = box.offsetHeight;
    const viewportHeight = window.visualViewport?.height ?? window.innerHeight;

    const alignEnd = anchor.left + width > window.innerWidth - EDGE;
    const left = Math.max(EDGE, alignEnd ? anchor.right - width : anchor.left);

    const needed = height + gap + EDGE;
    const roomBelow = viewportHeight - anchor.bottom;
    const upwards = preferUp
        ? anchor.top >= needed || anchor.top > roomBelow
        : roomBelow < needed && anchor.top > roomBelow;
    const top = upwards ? Math.max(EDGE, anchor.top - gap - height) : anchor.bottom + gap;

    return { left: left - origin.left, top: top - origin.top, alignEnd };
}
