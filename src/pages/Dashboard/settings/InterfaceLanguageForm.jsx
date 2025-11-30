import React, { useState } from 'react';

export default function InterfaceLanguageForm() {
  const [language, setLanguage] = useState('Vietnamese');
  const [darkMode, setDarkMode] = useState(false);
  const [largeFonts, setLargeFonts] = useState(false);
  const [motion, setMotion] = useState(true);

  return (
    <form style={{ maxWidth: 400 }}>
      <h2>Interface & Language</h2>
      <div style={{ marginBottom: 16 }}>
        <label>Language:</label><br />
        <select value={language} onChange={e => setLanguage(e.target.value)} style={{ width: '100%' }}>
          <option>Vietnamese</option>
          <option>English</option>
        </select>
      </div>
      <div>
        <label>
          <input type="checkbox" checked={darkMode} onChange={e => setDarkMode(e.target.checked)} />
          Dark Mode
        </label>
      </div>
      <div>
        <label>
          <input type="checkbox" checked={largeFonts} onChange={e => setLargeFonts(e.target.checked)} />
          Larger fonts
        </label>
      </div>
      <div>
        <label>
          <input type="checkbox" checked={motion} onChange={e => setMotion(e.target.checked)} />
          Motion effects (on/off)
        </label>
      </div>
    </form>
  );
} 