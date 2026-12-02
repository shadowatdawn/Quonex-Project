import './DashboardPage.css'
import Projects from '../components/websitecomponents/Projects'

export default function DashboardPage() {
  return (
    <div className="dashboard-page">
      <h1 className="dashboard-title">Dashboard</h1>
      <div className="dashboard-content">
        <Projects />
      </div>
    </div>
  )
}