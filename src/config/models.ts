// Scene assets. Files live in /public.

/* ------------------------------------------------------------------ */
/* Hero figures: ONE transparent PNG containing both figures, split    */
/* into left/right halves at `splitX` (pixel column of the gap between */
/* the fingertips). Each half floats as its own layer.                 */
/* ------------------------------------------------------------------ */
export const FIGURES = {
  src: "/figures/figures.png",
  pixelWidth: 1672,
  pixelHeight: 941,
  splitX: 828,
  // Where the fingertips meet, as a fraction of image height (for the sparkle burst)
  touchY: 0.28,
  // Width of the whole artwork in scene units (camera sees ~10 units across)
  sceneWidth: 9.2,
};

/* ------------------------------------------------------------------ */
/* Night section: one transparent PNG (character at a desk) that       */
/* slides in over a starry sky.                                        */
/* ------------------------------------------------------------------ */
export const NIGHT = {
  src: "/figures/scene-2.png",
  pixelWidth: 1672,
  pixelHeight: 941,
  sceneWidth: 9.5,
  // Oil-lamp flame position as fractions of the image (for its sparkle glow)
  glow: { x: 0.133, y: 0.47 },
};

/* ------------------------------------------------------------------ */
/* Floating props (3D models). Set url to null for a placeholder blob. */
/* `height` = size in scene units the model is auto-scaled to.         */
/* Current: CC0 models from Poly Haven.                                */
/* ------------------------------------------------------------------ */
export type ModelSlot = { url: string | null; height: number; mirror?: boolean };

// Empty = no floating props. (The old vase and marble bust were removed for the Strakly rebrand.)
export const PROPS: ModelSlot[] = [];

// Image-based lighting for the 3D props (CC0, Poly Haven "studio_small_09").
export const ENV_MAP = "/hdri/studio_small_09_1k.hdr";
