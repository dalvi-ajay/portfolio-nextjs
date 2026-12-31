/**
 * Inspect modes for the "Design → Code" layer:
 *  - site:   the normal portfolio
 *  - design: Figma-style frame labels, outlines and a layout grid
 *  - dev:    markup labels and guides, like reading the DOM
 * The active mode lives on <html data-inspect="…"> so CSS can do the drawing.
 */
export const INSPECT_MODES = ["site", "design", "dev"] as const;
export type InspectMode = (typeof INSPECT_MODES)[number];

export const INSPECT_EVENT = "inspect-mode-change";
export const INSPECT_STORAGE_KEY = "inspect-mode";

const SERVER_MODE: InspectMode = "site";

export function isInspectMode(value: unknown): value is InspectMode {
  return (
    typeof value === "string" &&
    (INSPECT_MODES as readonly string[]).includes(value)
  );
}

export function getInspectMode(): InspectMode {
  if (typeof document === "undefined") return SERVER_MODE;
  const value = document.documentElement.dataset.inspect;
  return isInspectMode(value) ? value : "site";
}

/** Stable snapshot for server rendering and hydration (always the plain site). */
export function getServerInspectMode(): InspectMode {
  return SERVER_MODE;
}

export function setInspectMode(mode: InspectMode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (mode === "site") {
    delete root.dataset.inspect;
  } else {
    root.dataset.inspect = mode;
  }
  try {
    window.localStorage.setItem(INSPECT_STORAGE_KEY, mode);
  } catch {
    // Storage can be blocked in private mode — the mode still applies for this visit.
  }
  window.dispatchEvent(
    new CustomEvent<InspectMode>(INSPECT_EVENT, { detail: mode })
  );
}

export function cycleInspectMode(): InspectMode {
  const order: InspectMode[] = ["site", "design", "dev"];
  const current = getInspectMode();
  const next = order[(order.indexOf(current) + 1) % order.length];
  setInspectMode(next);
  return next;
}

/** Subscribe to inspect-mode changes (used with useSyncExternalStore). */
export function subscribeInspectMode(onChange: () => void): () => void {
  window.addEventListener(INSPECT_EVENT, onChange);
  return () => window.removeEventListener(INSPECT_EVENT, onChange);
}
