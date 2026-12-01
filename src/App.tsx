import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'

function App() {
  const [sidebarVisible, setSidebarVisible] = useState(false)

  return (
    <div className="App">
      <Header
        sidebarVisible={sidebarVisible}
        onToggleSidebar={() => setSidebarVisible((visible) => !visible)}
      />
      <Sidebar isVisible={sidebarVisible} />
    </div>
  )
}

export default App