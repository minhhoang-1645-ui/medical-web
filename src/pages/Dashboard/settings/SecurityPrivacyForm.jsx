import React, { useState } from 'react';

const mockHistory = [
  { device: 'Chrome on Windows', ip: '192.168.1.2', time: '2024-07-24 10:00', id: 1 },
  { device: 'iPhone', ip: '192.168.1.3', time: '2024-07-23 21:30', id: 2 },
];

export default function SecurityPrivacyForm() {
  const [enable2FA, setEnable2FA] = useState(true);
  const [showEmail, setShowEmail] = useState(false);
  const [loginMemory, setLoginMemory] = useState(true);

  return (
    <div style={{ maxWidth: 500 }}>
      <h2>Security & Privacy</h2>
      <h4>Login History</h4>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
        <thead>
          <tr style={{ background: '#f0f0f0' }}>
            <th style={{ border: '1px solid #ccc', padding: 8 }}>Device</th>
            <th style={{ border: '1px solid #ccc', padding: 8 }}>IP</th>
            <th style={{ border: '1px solid #ccc', padding: 8 }}>Login Time</th>
            <th style={{ border: '1px solid #ccc', padding: 8 }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {mockHistory.map(row => (
            <tr key={row.id}>
              <td style={{ border: '1px solid #ccc', padding: 8 }}>{row.device}</td>
              <td style={{ border: '1px solid #ccc', padding: 8 }}>{row.ip}</td>
              <td style={{ border: '1px solid #ccc', padding: 8 }}>{row.time}</td>
              <td style={{ border: '1px solid #ccc', padding: 8 }}>
                <button>Remote logout</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <label>
          <input type="checkbox" checked={enable2FA} onChange={e => setEnable2FA(e.target.checked)} />
          Enable 2-step authentication
        </label>
      </div>
      <div>
        <label>
          <input type="checkbox" checked={showEmail} onChange={e => setShowEmail(e.target.checked)} />
          Show/hide email address
        </label>
      </div>
      <div>
        <label>
          <input type="checkbox" checked={loginMemory} onChange={e => setLoginMemory(e.target.checked)} />
          Enable login memory
        </label>
      </div>
    </div>
  );
} 