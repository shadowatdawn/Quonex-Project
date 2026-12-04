import "./Sidebar.css";
import { Link, useLocation } from "react-router-dom";
import type { WorkspaceSection } from "../workspaceTypes";

type SidebarProps = {
  isVisible: boolean;
  isOverlay: boolean;
  onCloseSidebar: () => void;
  onSidebarHoverChange: (isHovering: boolean) => void;
  workspaceSections: WorkspaceSection[];
  onToggleWorkspaceSection: (section: WorkspaceSection) => void;
};

export default function Sidebar({
  isVisible,
  isOverlay,
  onCloseSidebar,
  onSidebarHoverChange,
  workspaceSections,
  onToggleWorkspaceSection,
}: SidebarProps) {
  const { pathname } = useLocation();
  const isWorkspacePage = pathname === "/";

  return (
    <aside
      className={`sidebar${isOverlay ? " sidebar-overlay" : isVisible ? " sidebar-pinned" : ""}`}
      hidden={!isVisible}
      onMouseEnter={() => onSidebarHoverChange(true)}
      onMouseLeave={() => onSidebarHoverChange(false)}
    >
      <nav className="sidebar-nav">
        <ul className="sidebar-nav-list">
          <li className="sidebar-nav-item">
            <Link className="sidebar-nav-link" to="/" onClick={onCloseSidebar}>
              Workspace
            </Link>
          </li>
          <li className="sidebar-nav-item">
            {isWorkspacePage ? (
              <button
                type="button"
                className="sidebar-nav-link"
                aria-pressed={workspaceSections.includes("projects")}
                onClick={() => {
                  onToggleWorkspaceSection("projects");
                  onCloseSidebar();
                }}
              >
                Projects
              </button>
            ) : (
              <Link
                className="sidebar-nav-link"
                to="/projects"
                onClick={onCloseSidebar}
              >
                Projects
              </Link>
            )}
          </li>
          <li className="sidebar-nav-item">
            {isWorkspacePage ? (
              <button
                type="button"
                className="sidebar-nav-link"
                aria-pressed={workspaceSections.includes("tasks")}
                onClick={() => {
                  onToggleWorkspaceSection("tasks");
                  onCloseSidebar();
                }}
              >
                Tasks
              </button>
            ) : (
              <Link
                className="sidebar-nav-link"
                to="/tasks"
                onClick={onCloseSidebar}
              >
                Tasks
              </Link>
            )}
          </li>
          <li className="sidebar-nav-item">Teams</li>
          <li className="sidebar-nav-item">Calendar</li>
          <li className="sidebar-nav-item">Reports</li>
          <li className="sidebar-nav-item">AI Assistant</li>
          <li className="sidebar-nav-item">Chat</li>
        </ul>
      </nav>
    </aside>
  );
}
