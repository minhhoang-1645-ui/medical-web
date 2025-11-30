import React, { useState } from 'react';
import SettingsSidebar from './SettingsSidebar';
import SettingsContent from './SettingsContent';

export default function SettingsDashboard() {
  const [selected, setSelected] = useState('account');
  return (
    <div style={{ display: 'flex', minHeight: 500 }}>
      <SettingsSidebar selected={selected} onSelect={setSelected} />
      <div style={{ flex: 1, padding: 32 }}>
        <SettingsContent selected={selected} />
      </div>
    </div>
  );
} 