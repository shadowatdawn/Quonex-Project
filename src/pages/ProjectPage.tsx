import { useState } from 'react'
import { FaPlus } from 'react-icons/fa'
import './ProjectPage.css'
import '../components/websitecomponents/projects/Projects.css'
import StoredProject from '../components/websitecomponents/projects/StoredProject'
import ProjectModal from '../components/websitecomponents/projects/ProjectModal'
import {
  DEFAULT_PROJECT_TITLE,
  type Project,
  type ProjectTask,
  type ProjectUpdates,
} from '../projectTypes'

type ProjectPageProps = {
  projects: Project[];
  onAddProject: (
    title: string,
    description: string,
    tasks: ProjectTask[],
  ) => number;
  onProjectUpdate: (projectId: number, updates: ProjectUpdates) => void;
}

export default function ProjectPage({
  projects,
  onAddProject,
  onProjectUpdate,
}: ProjectPageProps) {
  const storedProjects = projects.filter((project) => project.isStored)
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null)
  const [isNewProject, setIsNewProject] = useState(false)
  const selectedProject = storedProjects.find(
    (project) => project.id === selectedProjectId,
  )
  const isProjectModalOpen = selectedProject !== undefined

  const openProject = (projectId: number) => {
    setSelectedProjectId(projectId)
    setIsNewProject(false)
  }

  const openNewProject = () => {
    const projectId = onAddProject(DEFAULT_PROJECT_TITLE, '', [])
    setSelectedProjectId(projectId)
    setIsNewProject(true)
  }

  const closeProjectModal = () => {
    setSelectedProjectId(null)
    setIsNewProject(false)
  }

  const renderStoredProjects = () =>
    storedProjects.map((project) => (
      <StoredProject
        key={project.id}
        title={project.title}
        description={project.description}
        tasks={project.tasks}
        onClick={() => openProject(project.id)}
      />
    ))

  return (
    <>
      <div className="project-page">
        <header className="project-page-header">
          <h1 className="project-page-title">Projects</h1>
          <button
            type="button"
            className="projects-add-button"
            aria-label="Add project"
            title="Add project"
            aria-expanded={isProjectModalOpen}
            onClick={openNewProject}
          >
            <FaPlus aria-hidden="true" />
            <span className="projects-add-label">Add a project</span>
          </button>
        </header>
        <div className="project-page-content">
          {storedProjects.length > 0 ? (
            <div className="stored-projects-list">{renderStoredProjects()}</div>
          ) : (
            <p className="project-page-empty">No saved projects yet.</p>
          )}
        </div>
      </div>
      {isProjectModalOpen && (
        <ProjectModal
          key={`${selectedProject.id}-${isNewProject ? 'new' : 'edit'}`}
          initialProject={selectedProject}
          isNewProject={isNewProject}
          projectList={
            storedProjects.length > 0 ? (
              <div className="project-create-projects-list-items">
                {renderStoredProjects()}
              </div>
            ) : (
              <p className="project-create-projects-empty">
                No saved projects yet.
              </p>
            )
          }
          onChange={(title, description, tasks, taskDraft) => {
            onProjectUpdate(selectedProject.id, {
              title,
              description,
              tasks,
              taskDraft,
            })
          }}
          onCancel={closeProjectModal}
        />
      )}
    </>
  )
}