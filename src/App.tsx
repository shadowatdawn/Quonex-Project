import { useRef, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import WorkspacePage from './pages/WorkspacePage'
import ProjectPage from './pages/ProjectPage'
import TasksPage from './pages/TasksPage'
import type { Project, ProjectTask, ProjectUpdates } from './projectTypes'
import type { Task, TaskUpdates } from './taskTypes'
import type { WorkspaceSection } from './workspaceTypes'

function App() {
  const [sidebarPinned, setSidebarPinned] = useState(false)
  const [sidebarHovered, setSidebarHovered] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [projects, setProjects] = useState<Project[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [workspaceSections, setWorkspaceSections] =
    useState<WorkspaceSection[]>(['projects'])
  const nextProjectId = useRef(0)
  const nextTaskId = useRef(0)
  const sidebarCloseTimeout = useRef<number | null>(null)
  const sidebarVisible = sidebarPinned || sidebarHovered

  const handleSidebarHoverChange = (isHovering: boolean) => {
    if (sidebarCloseTimeout.current !== null) {
      window.clearTimeout(sidebarCloseTimeout.current)
      sidebarCloseTimeout.current = null
    }

    if (isHovering) {
      setSidebarHovered(true)
      return
    }

    sidebarCloseTimeout.current = window.setTimeout(() => {
      setSidebarHovered(false)
      sidebarCloseTimeout.current = null
    }, 200)
  }

  const closeSidebar = () => {
    if (sidebarCloseTimeout.current !== null) {
      window.clearTimeout(sidebarCloseTimeout.current)
      sidebarCloseTimeout.current = null
    }
    setSidebarPinned(false)
    setSidebarHovered(false)
  }

  const addProject = (
    title: string,
    description: string,
    projectTasks: ProjectTask[],
  ) => {
    const id = nextProjectId.current
    nextProjectId.current += 1
    setProjects((currentProjects) => [
      ...currentProjects,
      {
        id,
        title,
        description,
        tasks: projectTasks,
        taskDraft: null,
        isStored: true,
      },
    ])
    return id
  }

  const updateProject = (projectId: number, updates: ProjectUpdates) => {
    setProjects((currentProjects) =>
      currentProjects.map((project) =>
        project.id === projectId ? { ...project, ...updates } : project,
      ),
    )
  }

  const removeProject = (projectId: number) => {
    setProjects((currentProjects) =>
      currentProjects.filter((project) => project.id !== projectId),
    )
  }

  const addTask = (title: string) => {
    const id = nextTaskId.current
    nextTaskId.current += 1
    setTasks((currentTasks) => [
      ...currentTasks,
      { id, title, description: '', isStored: false },
    ])
  }

  const updateTask = (taskId: number, updates: TaskUpdates) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, ...updates } : task,
      ),
    )
  }

  const removeTask = (taskId: number) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    )
  }

  const toggleWorkspaceSection = (section: WorkspaceSection) => {
    setWorkspaceSections((currentSections) =>
      currentSections.includes(section)
        ? currentSections.filter((currentSection) => currentSection !== section)
        : [...currentSections, section],
    )
  }

  return (
    <BrowserRouter>
      <div
        className="App"
        data-theme={theme}
        onClick={(event) => {
          if (!sidebarVisible) {
            return
          }

          const target = event.target
          if (
            target instanceof Element &&
            !target.closest('.sidebar, .user-menu, .collapsed-menu')
          ) {
            closeSidebar()
          }
        }}
      >
        <Header
          sidebarVisible={sidebarVisible}
          onToggleSidebar={() => setSidebarPinned((pinned) => !pinned)}
          onSidebarHoverChange={handleSidebarHoverChange}
          theme={theme}
          onToggleTheme={() =>
            setTheme((currentTheme) => currentTheme === 'dark' ? 'light' : 'dark')
          }
        />
        <div
          className={`app-content-layout${sidebarPinned ? ' sidebar-pinned' : ''}`}
        >
          <Sidebar
            isVisible={sidebarVisible}
            isOverlay={sidebarHovered && !sidebarPinned}
            onCloseSidebar={closeSidebar}
            onSidebarHoverChange={handleSidebarHoverChange}
            workspaceSections={workspaceSections}
            onToggleWorkspaceSection={toggleWorkspaceSection}
          />
          <main className="app-main-content">
            <Routes>
              <Route
                path="/"
                element={
                  <WorkspacePage
                    sections={workspaceSections}
                    projects={projects}
                    onAddProject={addProject}
                    onProjectUpdate={updateProject}
                    onProjectRemove={removeProject}
                    tasks={tasks}
                    onAddTask={addTask}
                    onTaskUpdate={updateTask}
                    onTaskRemove={removeTask}
                  />
                }
              />
              <Route
                path="/projects"
                element={
                  <ProjectPage
                    projects={projects}
                    onAddProject={addProject}
                    onProjectUpdate={updateProject}
                  />
                }
              />
              <Route
                path="/tasks"
                element={
                  <TasksPage
                    tasks={tasks}
                    onAddTask={addTask}
                    onTaskUpdate={updateTask}
                    onTaskRemove={removeTask}
                  />
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App