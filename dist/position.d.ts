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
export declare function floatBy(box: HTMLElement, anchor: Anchor, { preferUp, gap, width: fallbackWidth }?: FloatOptions): {
    left: number;
    top: number;
    alignEnd: boolean;
};
//# sourceMappingURL=position.d.ts.map