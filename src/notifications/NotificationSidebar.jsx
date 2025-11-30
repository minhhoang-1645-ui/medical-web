import React, { useState } from "react";
import { useNotification } from "./NotificationContext";

const NAVBAR_HEIGHT = 64; // px

const typeLabels = {
  vaccination: "💉 Vaccination",
  "health check": "🩺 Health Check",
  profile: "📄 Profile",
};

const NotificationSidebar = ({ open, onClose }) => {
  const {
    notifications,
    markAsRead,
    markAsUnread,
    filterNotifications,
  } = useNotification();
  const [filterType, setFilterType] = useState("");
  const [filterDate, setFilterDate] = useState("");

  const filtered = filterNotifications(filterType, filterDate);

  return (
    <div
      style={{
        position: "fixed",
        top: NAVBAR_HEIGHT,
        right: open ? 0 : -350,
        width: 350,
        height: `calc(100vh - ${NAVBAR_HEIGHT}px)`,
        background: "#fff",
        boxShadow: "-2px 0 8px rgba(0,0,0,0.1)",
        borderLeft: "1px solid #e5e7eb",
        transition: "right 0.3s",
        zIndex: 9999,
        padding: 24,
        overflowY: "auto",
      }}
    >
      <button onClick={onClose} style={{ float: "right", fontSize: 18 }}>✖</button>
      <h2>Notifications</h2>
      <div style={{ marginBottom: 16 }}>
        <label>
          Type:
          <select
            value={filterType}
            onChange={e => setFilterType(e.target.value)}
            style={{ marginLeft: 8 }}
          >
            <option value="">All</option>
            <option value="vaccination">Vaccination</option>
            <option value="health check">Health Check</option>
            <option value="profile">Profile</option>
          </select>
        </label>
        <label style={{ marginLeft: 16 }}>
          Date:
          <input
            type="date"
            value={filterDate}
            onChange={e => setFilterDate(e.target.value)}
            style={{ marginLeft: 8 }}
          />
        </label>
      </div>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {filtered.length === 0 && <li>No notifications found.</li>}
        {filtered.map(n => (
          <li
            key={n.id}
            style={{
              background: n.read ? "#f5f5f5" : "#e6f7ff",
              marginBottom: 12,
              padding: 12,
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontWeight: n.read ? "normal" : "bold" }}>
                {typeLabels[n.type] || "🔔"} {n.message}
              </div>
              <div style={{ fontSize: 12, color: "#888" }}>
                {new Date(n.timestamp).toLocaleString()}
              </div>
            </div>
            <div>
              {n.read ? (
                <button onClick={() => markAsUnread(n.id)} style={{ fontSize: 12 }}>
                  Mark as unread
                </button>
              ) : (
                <button onClick={() => markAsRead(n.id)} style={{ fontSize: 12 }}>
                  Mark as read
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotificationSidebar; 