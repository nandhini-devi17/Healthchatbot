// Sidebar.jsx
import React from "react";
import "./Sidebar.css";

export default function Sidebar({ language, setLanguage }) {
  return (
    <div className="sidebar">
      <h2>HealthBot</h2>
      <p>Your AI Health Assistant</p>

      <div className="language-selector">
        <label>Language:</label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="en">English</option>
          <option value="ta">Tamil</option>
          <option value="or">odisha</option>
        </select>
      </div>

      <div className="sidebar-footer">
        <p>Stay safe. Consult a doctor for serious symptoms.</p>
      </div>
    </div>
  );
}
