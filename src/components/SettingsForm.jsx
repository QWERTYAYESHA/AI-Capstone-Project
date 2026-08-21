import { useState } from "react";
import { DEFAULT_SETTINGS, LANGUAGES } from "../constants/settings.js";
import TextField from "./TextField.jsx";

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function SettingsForm({ initialSettings, onSave }) {
  const [formData, setFormData] = useState(initialSettings);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState("");

  function updateField(event) {
    const { name, type, checked, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
    setStatusMessage("");
  }

  function validate() {
    const nextErrors = {};

    if (!formData.displayName.trim()) {
      nextErrors.displayName = "Enter a display name.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Enter an email address.";
    } else if (!isValidEmail(formData.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    return nextErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage("");
      return;
    }

    onSave({
      ...formData,
      displayName: formData.displayName.trim(),
      email: formData.email.trim(),
    });
    setStatusMessage("Settings saved.");
  }

  function handleReset() {
    setFormData(DEFAULT_SETTINGS);
    setErrors({});
    setStatusMessage("Form reset to defaults. Save to apply.");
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
        />
      </fieldset>

      <fieldset>
        <legend>Preferences</legend>

        <fieldset className="choice-group">
          <legend>Theme</legend>
          <label className="inline">
            <input
              type="radio"
              name="theme"
              value="light"
              checked={formData.theme === "light"}
              onChange={updateField}
            />
            Light
          </label>
          <label className="inline">
            <input
              type="radio"
              name="theme"
              value="dark"
              checked={formData.theme === "dark"}
              onChange={updateField}
            />
            Dark
          </label>
        </fieldset>

        <div className="field">
          <label htmlFor="language">Language</label>
          <select
            id="language"
            name="language"
            value={formData.language}
            onChange={updateField}
          >
            {LANGUAGES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <label className="inline checkbox-row">
          <input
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
        <button type="button" className="secondary" onClick={handleReset}>
          Reset
        </button>
      </div>

      {statusMessage ? (
        <p className="status" role="status">
          {statusMessage}
        </p>
      ) : null}
    </form>
  );
}
