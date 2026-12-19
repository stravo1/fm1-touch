// The panel size: keep the instrument's shape, or spread its controls across the whole screen.
import { Preference } from "./preferences.js";

export const fillScreen = new Preference("fill-screen", false);

export function applyFillScreen(root, value) {
  root.documentElement.toggleAttribute("data-fill-screen", value);
  root.dispatchEvent?.(new Event("fill-screen"));
}

if (typeof document !== "undefined") {
  const toggle = document.getElementById("fill-screen");
  fillScreen.onChange((value) => applyFillScreen(document, value));
  applyFillScreen(document, fillScreen.value);
  toggle.checked = fillScreen.value;
  toggle.addEventListener("change", () => fillScreen.set(toggle.checked));
}
