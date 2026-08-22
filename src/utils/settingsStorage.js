import {
  DEFAULT_SETTINGS,
  LANGUAGE_VALUES,
  STORAGE_KEY,
  THEMES,
} from "../constants/settings.js";

export function sanitizeSettings(raw) {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
    return { ...DEFAULT_SETTINGS };
  }

  return {
    displayName:
      typeof raw.displayName === "string"
        ? raw.displayName
        : DEFAULT_SETTINGS.displayName,
    email: typeof raw.email === "string" ? raw.email : DEFAULT_SETTINGS.email,
    theme: THEMES.includes(raw.theme) ? raw.theme : DEFAULT_SETTINGS.theme,
    language: LANGUAGE_VALUES.includes(raw.language)
      ? raw.language
      : DEFAULT_SETTINGS.language,
    emailNotifications:
      typeof raw.emailNotifications === "boolean"
        ? raw.emailNotifications
        : DEFAULT_SETTINGS.emailNotifications,
  };
}

export function loadSettings() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return { ...DEFAULT_SETTINGS };
    }
    return sanitizeSettings(JSON.parse(stored));
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function persistSettings(settings) {
  const sanitized = sanitizeSettings(settings);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitized));
  return sanitized;
}

export function applyTheme(theme) {
  const nextTheme = THEMES.includes(theme) ? theme : DEFAULT_SETTINGS.theme;
  document.documentElement.dataset.theme = nextTheme;
  return nextTheme;
}
