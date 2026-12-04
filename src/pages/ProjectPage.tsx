import { useState } from 'react'
import { FaPlus } from 'react-icons/fa'
import './ProjectPage.css'
import '../components/websitecomponents/projects/Projects.css'
import StoredProject from '../components/websitecomponents/projects/StoredProject'
import ProjectModal from '../components/websitecomponents/projects/ProjectModal'
import type { Project } from '../projectTypes'

type ProjectPageProps = {
  projects: Project[];
  onAddProject: (title: string, description: string) => void;
}

export default function ProjectPage({
  projects,
  onAddProject,
}: ProjectPageProps) {
  const storedProjects = projects.filter((project) => project.isStored)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const renderStoredProjects = () =>
    storedProjects.map((project) => (
      <StoredProject
        key={project.id}
        title={project.title}
        description={project.description}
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
            aria-expanded={isAddModalOpen}
            onClick={() => setIsAddModalOpen(true)}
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
      {isAddModalOpen && (
        <ProjectModal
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
          onSave={(title, description) => {
            onAddProject(title, description)
            setIsAddModalOpen(false)
          }}
          onCancel={() => setIsAddModalOpen(false)}
        />
      )}
    </>
  )
}