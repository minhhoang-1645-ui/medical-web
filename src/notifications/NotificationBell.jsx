import React from "react";
import { useNotification } from "./NotificationContext";

const NotificationBell = ({ onClick }) => {
  const { unreadCount } = useNotification();
  return (
    <div style={{ position: "relative", cursor: "pointer" }} onClick={onClick}>
      <span role="img" aria-label="notifications" style={{ fontSize: 24 }}>
        🔔
      </span>
      {unreadCount > 0 && (
        <span
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            background: "red",
            color: "white",
            borderRadius: "50%",
            padding: "2px 6px",
            fontSize: 12,
            fontWeight: "bold",
          }}
        >
          {unreadCount}
        </span>
      )}
    </div>
  );
};

export default NotificationBell; 