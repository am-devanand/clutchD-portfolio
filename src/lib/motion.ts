// Shared motion constants (WU-3.8: single source of truth for the EASE curve).
// DESIGN.md §6: Primary easing = cubic-bezier(0.16, 1, 0.3, 1) — the only easing
// for interactive motion. Import this instead of redeclaring a local constant.

export const EASE = [0.16, 1, 0.3, 1] as const;
