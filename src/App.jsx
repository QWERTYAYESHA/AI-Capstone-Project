import { useState } from "react";
import SettingsForm from "./components/SettingsForm.jsx";
import {
  applyTheme,
  loadSettings,
  persistSettings,
} from "./utils/settingsStorage.js";

function getInitialSettings() {
  const loaded = loadSettings();
  applyTheme(loaded.theme);
  return loaded;
}

export default function App() {
  const [savedSettings, setSavedSettings] = useState(getInitialSettings);

  function handleSave(nextSettings) {
    const persisted = persistSettings(nextSettings);
    setSavedSettings(persisted);
    applyTheme(persisted.theme);
  }

  return (
    <main className="page">
      <header className="page-header">
        <h1>Settings</h1>
        <p>Update your profile and preferences for this capstone app.</p>
      </header>
      <SettingsForm savedSettings={savedSettings} onSave={handleSave} />
    </main>
  );
}
