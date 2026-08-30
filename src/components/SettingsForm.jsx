import { useId, useState } from "react";
import { LANGUAGES } from "../constants/settings.js";
import { applyTheme } from "../utils/settingsStorage.js";
import {
  getTrimmedSettings,
  validateSettingsForm,
} from "../utils/validateSettings.js";
import TextField from "./TextField.jsx";

export default function SettingsForm({ savedSettings, onSave }) {
  const [formData, setFormData] = useState(savedSettings);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState("status");
  const lightThemeId = useId();
  const darkThemeId = useId();
  const notificationsId = useId();

  function updateField(event) {
    const { name, type, checked, value } = event.target;
    const nextValue = type === "checkbox" ? checked : value;

    setFormData((current) => ({
      ...current,
      [name]: nextValue,
    }));

    if (name === "theme") {
      applyTheme(nextValue);
    }

    setErrors((current) => {
      if (!current[name]) {
        return current;
      }
      const nextErrors = { ...current };
      delete nextErrors[name];
      return nextErrors;
    });
    setStatusMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateSettingsForm(formData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatusType("alert");
      setStatusMessage("Settings were not saved. Fix the errors below and try again.");
      const firstInvalid = event.target.querySelector("[aria-invalid='true']");
      firstInvalid?.focus();
      return;
    }

    const nextSettings = getTrimmedSettings(formData);
    onSave(nextSettings);
    setFormData(nextSettings);
    setStatusType("status");
    setStatusMessage("Settings saved successfully.");
  }

  function handleReset() {
    setFormData(savedSettings);
    applyTheme(savedSettings.theme);
    setErrors({});
    setStatusType("status");
    setStatusMessage("Unsaved changes were discarded. Last saved settings restored.");
  }

  return (
    <form className="settings-form" onSubmit={handleSubmit} noValidate>
      <fieldset>
        <legend>Profile</legend>
        <TextField
          id="displayName"
          label="Display name"
          value={formData.displayName}
          onChange={updateField}
          error={errors.displayName}
          autoComplete="name"
          required
        />
        <TextField
          id="email"
          label="Email"
          type="email"
          value={formData.email}
          onChange={updateField}
          error={errors.email}
          hint="Used for account notices."
          autoComplete="email"
          required
        />
      </fieldset>

      <fieldset>
        <legend>Preferences</legend>

        <fieldset className="choice-group">
          <legend>Theme</legend>
          <div className="choice-options">
            <label className="inline" htmlFor={lightThemeId}>
              <input
                id={lightThemeId}
                type="radio"
                name="theme"
                value="light"
                checked={formData.theme === "light"}
                onChange={updateField}
              />
              Light
            </label>
            <label className="inline" htmlFor={darkThemeId}>
              <input
                id={darkThemeId}
                type="radio"
                name="theme"
                value="dark"
                checked={formData.theme === "dark"}
                onChange={updateField}
              />
              Dark
            </label>
          </div>
        </fieldset>

        <div className="field">
          <label htmlFor="language">Language</label>
          <select
            id="language"
            name="language"
            value={formData.language}
            onChange={updateField}
            autoComplete="language"
          >
            {LANGUAGES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <label className="inline checkbox-row" htmlFor={notificationsId}>
          <input
            id={notificationsId}
            type="checkbox"
            name="emailNotifications"
            checked={formData.emailNotifications}
            onChange={updateField}
          />
          Email notifications
        </label>
      </fieldset>

      <div className="actions">
        <button type="submit">Save settings</button>
        <button
          type="button"
          className="secondary"
          onClick={handleReset}
          aria-label="Reset to last saved settings"
        >
          Reset
        </button>
      </div>

      {statusMessage ? (
        <p
          className={statusType === "alert" ? "status status-error" : "status"}
          role={statusType}
        >
          {statusMessage}
        </p>
      ) : null}
    </form>
  );
}
