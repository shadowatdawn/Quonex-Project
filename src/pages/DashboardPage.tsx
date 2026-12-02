import './DashboardPage.css'
import Tasks from '../components/websitecomponents/Tasks'

export default function DashboardPage() {
  return (
    <div className="dashboard-page">
      <h1 className="dashboard-title">Dashboard</h1>
      <div className="dashboard-tasks">
        <Tasks />
      </div>
    </div>
  )
}