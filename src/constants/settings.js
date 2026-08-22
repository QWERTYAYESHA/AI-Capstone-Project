export const STORAGE_KEY = "capstone-settings";

export const LANGUAGES = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
];

export const THEMES = ["light", "dark"];

export const LANGUAGE_VALUES = LANGUAGES.map((language) => language.value);

export const DEFAULT_SETTINGS = {
  displayName: "",
  email: "",
  theme: "light",
  language: "en",
  emailNotifications: true,
};
