import React, { useState } from 'react';

export default function PersonalAccountForm() {
  const [username, setUsername] = useState('Nguyen Van A');
  const [email] = useState('doctor@example.com');
  const [phone, setPhone] = useState('0123456789');
  const [role, setRole] = useState('Doctor');
  const [profilePic, setProfilePic] = useState(null);

  return (
    <form style={{ maxWidth: 400 }}>
      <h2>Personal Account</h2>
      <div style={{ marginBottom: 16 }}>
        <label>Profile Picture:</label><br />
        <input type="file" onChange={e => setProfilePic(e.target.files[0])} />
        {profilePic && <div>Selected: {profilePic.name}</div>}
      </div>
      <div style={{ marginBottom: 16 }}>
        <label>Username:</label><br />
        <input value={username} onChange={e => setUsername(e.target.value)} style={{ width: '100%' }} />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label>Email:</label><br />
        <input value={email} readOnly style={{ width: '100%', background: '#eee' }} />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label>Phone Number:</label><br />
        <input value={phone} onChange={e => setPhone(e.target.value)} style={{ width: '100%' }} />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label>Department/Role:</label><br />
        <select value={role} onChange={e => setRole(e.target.value)} style={{ width: '100%' }}>
          <option value="Doctor">Doctor</option>
          <option value="Nurse">Nurse</option>
          <option value="Admin">Admin</option>
        </select>
      </div>
      <button type="button" style={{ marginTop: 8 }}>Change Password</button>
    </form>
  );
} 