import { test } from "node:test";
import assert from "node:assert/strict";
import { Preference } from "./preferences.js";
import { applyFillScreen, fillScreen } from "./screen.js";

const memory = () => { const m = new Map(); return { m, getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };

test("fill screen starts off and is kept", () => {
  const storage = memory();
  const setting = new Preference("fill-screen", false, storage);
  assert.equal(setting.value, false);
  setting.set(true);
  assert.equal(new Preference("fill-screen", false, storage).value, true);
});

test("the root attribute follows the setting", () => {
  const attributes = new Set(), heard = [];
  const root = {
    documentElement: { toggleAttribute: (name, on) => on ? attributes.add(name) : attributes.delete(name) },
    dispatchEvent: () => heard.push("fill-screen"),
  };
  applyFillScreen(root, true);
  assert.ok(attributes.has("data-fill-screen"));
  applyFillScreen(root, false);
  assert.equal(attributes.has("data-fill-screen"), false);
  assert.deepEqual(heard, ["fill-screen", "fill-screen"]);
});

test("the setting is a preference", () => {
  assert.equal(fillScreen.value, false);
});
