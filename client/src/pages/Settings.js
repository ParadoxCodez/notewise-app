import React, { useState } from 'react';
import { FiMoon, FiBell, FiShield, FiGlobe } from 'react-icons/fi';
import './Settings.css';

const Settings = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1 className="page-title">Settings</h1>
      </div>

      <div className="settings-content">
        <div className="settings-section">
          <div className="settings-section-header">
            <FiMoon className="section-icon" />
            <h2>Appearance</h2>
          </div>
          <div className="settings-item">
            <div className="settings-item-info">
              <h3>Dark Mode</h3>
              <p>Enable dark theme for better visibility</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-section">
          <div className="settings-section-header">
            <FiBell className="section-icon" />
            <h2>Notifications</h2>
          </div>
          <div className="settings-item">
            <div className="settings-item-info">
              <h3>Enable Notifications</h3>
              <p>Receive updates and reminders</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-section">
          <div className="settings-section-header">
            <FiShield className="section-icon" />
            <h2>Privacy & Security</h2>
          </div>
          <div className="settings-item">
            <div className="settings-item-info">
              <h3>Data Protection</h3>
              <p>Your notes are encrypted and stored securely</p>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <div className="settings-section-header">
            <FiGlobe className="section-icon" />
            <h2>General</h2>
          </div>
          <div className="settings-item">
            <div className="settings-item-info">
              <h3>Language</h3>
              <p>English (US)</p>
            </div>
          </div>
          <div className="settings-item">
            <div className="settings-item-info">
              <h3>Version</h3>
              <p>1.0.0</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

