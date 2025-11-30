import React from 'react';

const items = [
  { icon: '👤', label: 'Personal Account', key: 'account' },
  { icon: '🔔', label: 'Notification Settings', key: 'notifications' },
  { icon: '🔒', label: 'Security & Privacy', key: 'security' },
  { icon: '🌐', label: 'Interface & Language', key: 'interface' },
];

export default function SettingsSidebar({ selected, onSelect }) {
  return (
    <aside style={{ width: 220, borderRight: '1px solid #eee', padding: 16 }}>
      {items.map(item => (
        <div
          key={item.key}
          onClick={() => onSelect(item.key)}
          style={{
            padding: 12,
            cursor: 'pointer',
            background: selected === item.key ? '#f0f0f0' : 'transparent',
            fontWeight: selected === item.key ? 'bold' : 'normal'
          }}
        >
          <span style={{ marginRight: 8 }}>{item.icon}</span>
          {item.label}
        </div>
      ))}
    </aside>
  );
} 