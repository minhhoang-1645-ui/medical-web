import React, { useState } from 'react';

export default function NotificationSettingsForm() {
  const [emailNewStudent, setEmailNewStudent] = useState(true);
  const [notifyMedicalEvent, setNotifyMedicalEvent] = useState(true);
  const [vaccinationReminder, setVaccinationReminder] = useState(true);
  const [channel, setChannel] = useState('Email');
  const [frequency, setFrequency] = useState('Immediate');

  return (
    <form style={{ maxWidth: 400 }}>
      <h2>Notification Settings</h2>
      <div>
        <label>
          <input type="checkbox" checked={emailNewStudent} onChange={e => setEmailNewStudent(e.target.checked)} />
          Send email when new students are added
        </label>
      </div>
      <div>
        <label>
          <input type="checkbox" checked={notifyMedicalEvent} onChange={e => setNotifyMedicalEvent(e.target.checked)} />
          Notify when there is a new medical event
        </label>
      </div>
      <div>
        <label>
          <input type="checkbox" checked={vaccinationReminder} onChange={e => setVaccinationReminder(e.target.checked)} />
          Vaccination reminder
        </label>
      </div>
      <div style={{ marginTop: 16 }}>
        <label>Notification channel:</label><br />
        <select value={channel} onChange={e => setChannel(e.target.value)} style={{ width: '100%' }}>
          <option>Email</option>
          <option>SMS</option>
          <option>In-app</option>
        </select>
      </div>
      <div style={{ marginTop: 16 }}>
        <label>Frequency:</label><br />
        <select value={frequency} onChange={e => setFrequency(e.target.value)} style={{ width: '100%' }}>
          <option>Immediate</option>
          <option>Daily</option>
          <option>Off</option>
        </select>
      </div>
    </form>
  );
} 