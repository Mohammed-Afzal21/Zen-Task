import React, { useState, useEffect } from 'react';

const Settings = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [reminders, setReminders] = useState(false);

useEffect(() => {
  if (darkMode) {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }
}, [darkMode]);


  return (
    <div className="settings-container">
      <h2 className="settings-title">Settings</h2>

      <div className="setting-item">
        <label>Dark Mode</label>
        <input type="checkbox" checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
      </div>

      <div className="setting-item">
        <label>Enable Notifications</label>
        <input
          type="checkbox"
          checked={notifications}
          onChange={() => {
            setNotifications(!notifications);
            console.log('Notifications turned', !notifications ? 'on' : 'off');
          }}
        />
      </div>

      <div className="setting-item">
        <label>Task Reminders</label>
        <input
          type="checkbox"
          checked={reminders}
          onChange={() => setReminders(!reminders)}
        />
      </div>

      {reminders && (
        <div className="reminder-msg">
          ⏰ Don’t forget to complete your tasks today!
        </div>
      )}
    </div>
  );
};

export default Settings;
