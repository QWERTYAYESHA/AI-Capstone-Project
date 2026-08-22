import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import SettingsForm from "./SettingsForm.jsx";
import { DEFAULT_SETTINGS } from "../constants/settings.js";

const savedSettings = {
  displayName: "Ada",
  email: "ada@example.com",
  theme: "light",
  language: "en",
  emailNotifications: true,
};

function renderForm(overrides = {}) {
  const onSave = overrides.onSave ?? vi.fn();
  const settings = overrides.savedSettings ?? savedSettings;
  render(<SettingsForm savedSettings={settings} onSave={onSave} />);
  return { onSave };
}

describe("SettingsForm", () => {
  beforeEach(() => {
    document.documentElement.dataset.theme = "light";
  });

  it("shows inline errors and does not save an empty form", async () => {
    const user = userEvent.setup();
    const { onSave } = renderForm({ savedSettings: DEFAULT_SETTINGS });

    await user.click(screen.getByRole("button", { name: /save settings/i }));

    expect(screen.getByText(/display name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/email is required/i)).toBeInTheDocument();
    expect(
      screen.getByText(/settings were not saved/i)
    ).toBeInTheDocument();
    expect(onSave).not.toHaveBeenCalled();
  });

  it("rejects a display name that contains only spaces", async () => {
    const user = userEvent.setup();
    const { onSave } = renderForm({ savedSettings: DEFAULT_SETTINGS });

    await user.type(screen.getByLabelText(/display name/i), "   ");
    await user.type(screen.getByRole("textbox", { name: /email/i }), "ada@example.com");
    await user.click(screen.getByRole("button", { name: /save settings/i }));

    expect(screen.getByText(/at least 2 non-whitespace/i)).toBeInTheDocument();
    expect(onSave).not.toHaveBeenCalled();
  });

  it("rejects an invalid email", async () => {
    const user = userEvent.setup();
    const { onSave } = renderForm({ savedSettings: DEFAULT_SETTINGS });

    await user.type(screen.getByLabelText(/display name/i), "Ada");
    await user.type(screen.getByRole("textbox", { name: /email/i }), "not-an-email");
    await user.click(screen.getByRole("button", { name: /save settings/i }));

    expect(screen.getByText(/valid email address/i)).toBeInTheDocument();
    expect(onSave).not.toHaveBeenCalled();
  });

  it("trims leading and trailing spaces when saving valid data", async () => {
    const user = userEvent.setup();
    const { onSave } = renderForm({ savedSettings: DEFAULT_SETTINGS });

    await user.type(screen.getByLabelText(/display name/i), "  Ada Lovelace  ");
    await user.type(screen.getByRole("textbox", { name: /email/i }), "  ada@example.com  ");
    await user.click(screen.getByRole("button", { name: /save settings/i }));

    expect(onSave).toHaveBeenCalledWith({
      displayName: "Ada Lovelace",
      email: "ada@example.com",
      theme: "light",
      language: "en",
      emailNotifications: true,
    });
    expect(screen.getByText(/settings saved successfully/i)).toBeInTheDocument();
  });

  it("clears a field error after the value is corrected", async () => {
    const user = userEvent.setup();
    renderForm({ savedSettings: DEFAULT_SETTINGS });

    await user.type(screen.getByLabelText(/display name/i), "Ada");
    await user.type(screen.getByRole("textbox", { name: /email/i }), "bad");
    await user.click(screen.getByRole("button", { name: /save settings/i }));
    expect(screen.getByText(/valid email address/i)).toBeInTheDocument();

    await user.clear(screen.getByRole("textbox", { name: /email/i }));
    await user.type(screen.getByRole("textbox", { name: /email/i }), "ada@example.com");

    expect(screen.queryByText(/valid email address/i)).not.toBeInTheDocument();
  });

  it("restores last saved settings when Reset is clicked", async () => {
    const user = userEvent.setup();
    renderForm();

    await user.clear(screen.getByLabelText(/display name/i));
    await user.type(screen.getByLabelText(/display name/i), "Grace");
    await user.selectOptions(screen.getByLabelText(/language/i), "fr");
    await user.click(screen.getByRole("radio", { name: /dark/i }));
    await user.click(screen.getByRole("checkbox", { name: /email notifications/i }));

    await user.click(
      screen.getByRole("button", { name: /reset to last saved settings/i })
    );

    expect(screen.getByLabelText(/display name/i)).toHaveValue("Ada");
    expect(screen.getByRole("textbox", { name: /email/i })).toHaveValue("ada@example.com");
    expect(screen.getByLabelText(/language/i)).toHaveValue("en");
    expect(screen.getByRole("radio", { name: /light/i })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: /email notifications/i })).toBeChecked();
    expect(document.documentElement.dataset.theme).toBe("light");
  });

  it("applies the selected theme immediately", async () => {
    const user = userEvent.setup();
    renderForm();

    await user.click(screen.getByRole("radio", { name: /dark/i }));
    expect(document.documentElement.dataset.theme).toBe("dark");

    await user.click(screen.getByRole("radio", { name: /light/i }));
    expect(document.documentElement.dataset.theme).toBe("light");
  });
});
