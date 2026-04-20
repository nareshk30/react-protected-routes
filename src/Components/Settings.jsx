import { User, Bell, Lock, Globe, Save } from 'lucide-react';
import './Settings.css';

const Settings = () => {
  return (
    <div className="settings-container">
      <div className="settings-wrapper">
        {/* Sidebar Navigation */}
        <aside className="settings-sidebar">
          <h2>Settings</h2>
          <nav>
            <button className="sidebar-link active">
              <User size={18} /> Profile
            </button>
            <button className="sidebar-link">
              <Bell size={18} /> Notifications
            </button>
            <button className="sidebar-link">
              <Lock size={18} /> Security
            </button>
            <button className="sidebar-link">
              <Globe size={18} /> Language
            </button>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="settings-content">
          <header className="content-header">
            <h3>Public Profile</h3>
            <p>Manage how your information is displayed to others.</p>
          </header>

          <form className="settings-form" onSubmit={(e) => e.preventDefault()}>
            <div className="avatar-section">
              <div className="avatar-preview">
                <User size={40} />
              </div>
              <button type="button" className="btn-secondary-sm">Change Photo</button>
            </div>

            <div className="form-row">
              <div className="form-input">
                <label>First Name</label>
                <input type="text" placeholder="John" />
              </div>
              <div className="form-input">
                <label>Last Name</label>
                <input type="text" placeholder="Doe" />
              </div>
            </div>

            <div className="form-input">
              <label>Email Address</label>
              <input type="email" placeholder="john.doe@example.com" />
            </div>

            <div className="form-input">
              <label>Bio</label>
              <textarea rows="4" placeholder="Tell us a little about yourself..."></textarea>
            </div>

            <hr className="settings-divider" />

            <div className="form-actions">
              <button type="submit" className="btn-save">
                <Save size={18} /> Save Changes
              </button>
              <button type="button" className="btn-cancel-link">Reset</button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

export default Settings;