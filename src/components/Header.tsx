import { useState } from "react";
import "./Header.css";
import { FaSearch } from "react-icons/fa";
import { FaBell } from "react-icons/fa";
import { FaCog } from "react-icons/fa";
import { FaBars } from "react-icons/fa";
import { FaRobot } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import { FaMoon } from "react-icons/fa";
import { FaSun } from "react-icons/fa";

type HeaderProps = {
  sidebarVisible: boolean;
  onToggleSidebar: () => void;
  onSidebarHoverChange: (isHovering: boolean) => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
};

export default function Header({
  sidebarVisible,
  onToggleSidebar,
  onSidebarHoverChange,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const [isIntroPlaying, setIsIntroPlaying] = useState(true);

  return (
    <div
      className={`header-shell${isIntroPlaying ? " header-intro" : ""}`}
      onMouseEnter={() => setIsIntroPlaying(false)}
      onFocusCapture={() => setIsIntroPlaying(false)}
    >
      <div className="header-reveal-area">
        <button type="button" className="header-reveal-trigger" aria-label="Show header" />
        <div
          className="header-container"
          onAnimationEnd={() => setIsIntroPlaying(false)}
        >
          <div className="header-container-left">
            <button
              type="button"
              className="user-menu"
              aria-label="Toggle sidebar"
              aria-expanded={sidebarVisible}
              onClick={onToggleSidebar}
              onMouseEnter={() => onSidebarHoverChange(true)}
              onMouseLeave={() => onSidebarHoverChange(false)}
            >
              <FaBars />
            </button>
            <header className="header">
              <div className="workspace-menu">
                <h3>
                  <button type="button" className="workspace-trigger">
                    Quonex
                  </button>
                </h3>
                <div className="workspace-dropdown">
                  <ul className="workspace-list">
                    <li>workspace1</li>
                    <li>workspace2</li>
                    <li>workspace3</li>
                  </ul>
                </div>
              </div>
            </header>
          </div>
          <div className="header-container-center">
            <div className="search-container">
              <input type="text" placeholder="Search..." className="search-bar" />
              <FaSearch />
            </div>
            <div className="header-actions">
              <div className="ai-assistant">
                <FaRobot />
              </div>
              <div className="add-items">
                <button type="button" className="add-container" aria-label="Add item">
                  <FaPlus />
                </button>
                <div className="add-menu">
                  <ul>
                    <li>New Project</li>
                    <li>New Task</li>
                    <li>New Workspace</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="header-container-right">
            <div className="user-profile">
              <img
                src="https://via.placeholder.com/40"
                alt="User Profile"
                className="profile-picture"
              />
              <span className="user-name">John Doe</span>
            </div>
            <div className="notifications">
              <FaBell />
              <span className="notification-count">3</span>
            </div>
            <button
              type="button"
              className="theme-toggle"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              onClick={onToggleTheme}
            >
              {theme === "dark" ? (
                <FaSun aria-hidden="true" />
              ) : (
                <FaMoon aria-hidden="true" />
              )}
            </button>
            <div className="settings">
              <FaCog />
            </div>
          </div>
        </div>
      </div>
      <div className="collapsed-controls">
        <button
          type="button"
          className="collapsed-menu"
          aria-label="Toggle sidebar"
          aria-expanded={sidebarVisible}
          onClick={onToggleSidebar}
          onMouseEnter={() => onSidebarHoverChange(true)}
          onMouseLeave={() => onSidebarHoverChange(false)}
        >
          <FaBars />
        </button>
      </div>
    </div>
  );
}
