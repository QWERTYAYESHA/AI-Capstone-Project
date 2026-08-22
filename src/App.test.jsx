import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App.jsx";
import { STORAGE_KEY } from "./constants/settings.js";

describe("App persistence", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.dataset.theme = "light";
  });

  it("persists saved settings across remounts", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);

    await user.type(screen.getByLabelText(/display name/i), "Ada");
    await user.type(screen.getByRole("textbox", { name: /email/i }), "ada@example.com");
    await user.click(screen.getByRole("radio", { name: /dark/i }));
    await user.selectOptions(screen.getByLabelText(/language/i), "es");
    await user.click(screen.getByRole("checkbox", { name: /email notifications/i }));
    await user.click(screen.getByRole("button", { name: /save settings/i }));

    expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toMatchObject({
      displayName: "Ada",
      email: "ada@example.com",
      theme: "dark",
      language: "es",
      emailNotifications: false,
    });

    unmount();
    render(<App />);

    expect(screen.getByLabelText(/display name/i)).toHaveValue("Ada");
    expect(screen.getByRole("textbox", { name: /email/i })).toHaveValue("ada@example.com");
    expect(screen.getByRole("radio", { name: /dark/i })).toBeChecked();
    expect(screen.getByLabelText(/language/i)).toHaveValue("es");
    expect(screen.getByRole("checkbox", { name: /email notifications/i })).not.toBeChecked();
    expect(document.documentElement.dataset.theme).toBe("dark");
  });

  it("recovers from malformed stored data on load", () => {
    localStorage.setItem(STORAGE_KEY, "{broken");
    render(<App />);

    expect(screen.getByLabelText(/display name/i)).toHaveValue("");
    expect(screen.getByRole("radio", { name: /light/i })).toBeChecked();
    expect(document.documentElement.dataset.theme).toBe("light");
  });
});
