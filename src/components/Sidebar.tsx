import './Sidebar.css'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
              <header className="sidebar-title">
                <h1>Quonex</h1>
              </header>
      </div>
      <div className="Tasks">
        <h3 className="tasks-title">Tasks</h3>
        <nav className="tasks-nav">
          <ul className="tasks-nav-list">
          <li className="tasks-nav-item">Completed</li>
          <li className="tasks-nav-item">In Progress</li>
          <li className="tasks-nav-item">to-do list</li>
          <ul className="tasks-list">
            <li>Task 1</li>
            <li>Task 2</li>
          </ul>
          </ul>
        </nav>
      </div>
    </aside>
  )
}
