import { describe, expect, it } from "vitest";
import {
  countNonWhitespace,
  getTrimmedSettings,
  isValidEmail,
  validateSettingsForm,
} from "./validateSettings.js";

describe("validateSettingsForm", () => {
  it("rejects an empty form", () => {
    const errors = validateSettingsForm({ displayName: "", email: "" });
    expect(errors.displayName).toMatch(/at least 2/i);
    expect(errors.email).toMatch(/required/i);
  });

  it("rejects a display name that is only spaces", () => {
    const errors = validateSettingsForm({
      displayName: "   ",
      email: "user@example.com",
    });
    expect(errors.displayName).toBeDefined();
    expect(errors.email).toBeUndefined();
  });

  it("rejects a display name with fewer than 2 non-whitespace characters", () => {
    const errors = validateSettingsForm({
      displayName: " A ",
      email: "user@example.com",
    });
    expect(errors.displayName).toBeDefined();
  });

  it("accepts a display name with 2 non-whitespace characters including an inner space", () => {
    const errors = validateSettingsForm({
      displayName: "A B",
      email: "user@example.com",
    });
    expect(errors).toEqual({});
  });

  it("rejects an invalid email", () => {
    const errors = validateSettingsForm({
      displayName: "Ada",
      email: "not-an-email",
    });
    expect(errors.email).toMatch(/valid email/i);
  });

  it("does not reject leading or trailing whitespace on otherwise valid values", () => {
    const errors = validateSettingsForm({
      displayName: "  Ada Lovelace  ",
      email: "  ada@example.com  ",
    });
    expect(errors).toEqual({});
  });
});

describe("getTrimmedSettings", () => {
  it("trims display name and email before saving", () => {
    expect(
      getTrimmedSettings({
        displayName: "  Ada  ",
        email: "  ada@example.com  ",
        theme: "dark",
        language: "fr",
        emailNotifications: false,
      })
    ).toEqual({
      displayName: "Ada",
      email: "ada@example.com",
      theme: "dark",
      language: "fr",
      emailNotifications: false,
    });
  });
});

describe("helpers", () => {
  it("counts non-whitespace characters", () => {
    expect(countNonWhitespace("  A B  ")).toBe(2);
  });

  it("validates email format", () => {
    expect(isValidEmail("ada@example.com")).toBe(true);
    expect(isValidEmail("ada@example")).toBe(false);
  });
});
