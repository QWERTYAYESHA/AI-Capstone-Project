import { beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_SETTINGS, STORAGE_KEY } from "../constants/settings.js";
import {
  applyTheme,
  loadSettings,
  persistSettings,
  sanitizeSettings,
} from "./settingsStorage.js";

describe("sanitizeSettings", () => {
  it("returns defaults for missing or non-object data", () => {
    expect(sanitizeSettings(null)).toEqual(DEFAULT_SETTINGS);
    expect(sanitizeSettings("oops")).toEqual(DEFAULT_SETTINGS);
    expect(sanitizeSettings([])).toEqual(DEFAULT_SETTINGS);
  });

  it("fills invalid fields while keeping valid ones", () => {
    expect(
      sanitizeSettings({
        displayName: "Ada",
        email: 42,
        theme: "neon",
        language: "de",
        emailNotifications: "yes",
      })
    ).toEqual({
      displayName: "Ada",
      email: "",
      theme: "light",
      language: "en",
      emailNotifications: true,
    });
  });
});

describe("loadSettings and persistSettings", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("returns defaults when storage is empty", () => {
    expect(loadSettings()).toEqual(DEFAULT_SETTINGS);
  });

  it("returns defaults for malformed JSON", () => {
    localStorage.setItem(STORAGE_KEY, "{not-json");
    expect(loadSettings()).toEqual(DEFAULT_SETTINGS);
  });

  it("restores previously saved settings", () => {
    const saved = persistSettings({
      displayName: "Ada",
      email: "ada@example.com",
      theme: "dark",
      language: "es",
      emailNotifications: false,
    });

    expect(saved.theme).toBe("dark");
    expect(loadSettings()).toEqual(saved);
  });
});

describe("applyTheme", () => {
  it("sets the document theme and falls back for invalid values", () => {
    applyTheme("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
    applyTheme("light");
    expect(document.documentElement.dataset.theme).toBe("light");
    applyTheme("purple");
    expect(document.documentElement.dataset.theme).toBe("light");
  });
});
