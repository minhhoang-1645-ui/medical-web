import React, { createContext, useContext, useState } from "react";

// Notification types: vaccination, health check, missing profile, etc.
const mockNotifications = [
  {
    id: 1,
    type: "vaccination",
    message: "Student A is due for vaccination.",
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    read: false,
  },
  {
    id: 2,
    type: "health check",
    message: "Health check needed for Student B.",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    read: false,
  },
  {
    id: 3,
    type: "profile",
    message: "Student C missing profile data.",
    timestamp: new Date(Date.now() - 1000 * 60 * 10),
    read: true,
  },
];

const NotificationContext = createContext();

export const useNotification = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState(mockNotifications);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAsUnread = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: false } : n))
    );
  };

  const filterNotifications = (type, date) => {
    return notifications.filter((n) => {
      let typeMatch = type ? n.type === type : true;
      let dateMatch = date ? new Date(n.timestamp).toDateString() === new Date(date).toDateString() : true;
      return typeMatch && dateMatch;
    });
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications: notifications.sort((a, b) => b.timestamp - a.timestamp),
        markAsRead,
        markAsUnread,
        filterNotifications,
        unreadCount,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}; 