// Settings (/settings). A placeholder in the first version (see REQUIREMENTS.md).

import { useEffect } from "react";

function SettingsPage() {
  useEffect(() => {
    document.title = "Settings — Rabbit Tracks Journal";
  }, []);

  return (
    <>
      <h1>Settings</h1>
      <p>Preferences aren't available yet.</p>
    </>
  );
}

export default SettingsPage;
