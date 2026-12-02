import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import DashboardPage from './pages/DashboardPage'

function App() {
  const [sidebarVisible, setSidebarVisible] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  return (
    <div className="App" data-theme={theme}>
      <Header
        sidebarVisible={sidebarVisible}
        onToggleSidebar={() => setSidebarVisible((visible) => !visible)}
        theme={theme}
        onToggleTheme={() =>
          setTheme((currentTheme) => currentTheme === 'dark' ? 'light' : 'dark')
        }
      />
      <Sidebar isVisible={sidebarVisible} />
      <DashboardPage />
    </div>
  )
}

export default App