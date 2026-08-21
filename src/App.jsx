import { useEffect, useState } from "react";
import SettingsForm from "./components/SettingsForm.jsx";
import { DEFAULT_SETTINGS, STORAGE_KEY } from "./constants/settings.js";

function loadSettings() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return DEFAULT_SETTINGS;
    }
    return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export default function App() {
  const [settings, setSettings] = useState(loadSettings);

  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme;
  }, [settings.theme]);

  function handleSave(nextSettings) {
    setSettings(nextSettings);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSettings));
  }

  return (
    <main className="page">
      <header className="page-header">
        <h1>Settings</h1>
        <p>Update your profile and preferences for this capstone app.</p>
      </header>
      <SettingsForm initialSettings={settings} onSave={handleSave} />
    </main>
  );
}
