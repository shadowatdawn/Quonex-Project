import "./Sidebar.css";

type SidebarProps = {
  isVisible: boolean;
};

export default function Sidebar({ isVisible }: SidebarProps) {
  return (
    <aside className="sidebar" hidden={!isVisible}>
      <nav className="sidebar-nav">
        <ul className="sidebar-nav-list">
          <li className="sidebar-nav-item">Dashboard</li>
          <li className="sidebar-nav-item">Projects</li>
          <li className="sidebar-nav-item">Tasks</li>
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
