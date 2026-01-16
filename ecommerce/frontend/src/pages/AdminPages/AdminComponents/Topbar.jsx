// ecommerce/frontend/src/pages/AdminPages/AdminComponents/Topbar.jsx
import { Bell, ChevronDown, Menu } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
export default function TopBar({ onToggleSidebar, collapsed }) {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="admin-topbar">
      {/* Toggle Button */}
      <button onClick={onToggleSidebar} className="topbar-toggle-btn">
        <Menu size={24} className="lucide-icon" />
      </button>

      {/* Search Bar */}
      {/* <div className="topbar-search">
        <Search size={20} />
        <input type="text" placeholder="Search products, orders, users..." />
      </div> */}

      {/* Right Side */}
      <div className="topbar-right">
        <button className="topbar-icon-btn">
          <Bell size={24} className="lucide-icon" />
          <span className="notification-badge">3</span>
        </button>

        <div className="profile-container">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="profile-btn"
          >
            <div className="profile-avatar">A</div>
            <span>Admin User</span>
            <ChevronDown size={18} className="lucide-icon" />
          </button>

          {profileOpen && (
            <div className="profile-dropdown">
              <Link to="/admin/profile">
                <p>Profile</p>
              </Link>
              <a href="#">Settings</a>
              <hr />
              <a href="#" className="logout-link">
                Logout
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
