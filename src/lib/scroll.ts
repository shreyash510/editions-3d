// Shared, mutable scroll state. Written by Lenis every frame, read by the
// 3D scene inside useFrame — no React re-renders involved.
export const scrollState = {
  progress: 0, // 0 at top of page, 1 at bottom
  hero: 0, // 0 at top, 1 once the first screen has scrolled away
  vh: 0, // scroll distance measured in viewport heights (0, 1, 2, ...)
  night: 0, // 0..1 — how much the #night section fills the screen
};
