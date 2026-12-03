import './ProjectPage.css'
import StoredProject from '../components/websitecomponents/projects/StoredProject'
import type { Project } from '../projectTypes'

type ProjectPageProps = {
  projects: Project[];
}

export default function ProjectPage({ projects }: ProjectPageProps) {
  const storedProjects = projects.filter((project) => project.isStored)

  return (
    <div className="project-page">
      <h1 className="project-page-title">Projects</h1>
      <div className="project-page-content">
        {storedProjects.length > 0 ? (
          <div className="stored-projects-list">
            {storedProjects.map((project) => (
              <StoredProject
                key={project.id}
                title={project.title}
                description={project.description}
              />
            ))}
          </div>
        ) : (
          <p className="project-page-empty">No saved projects yet.</p>
        )}
      </div>
    </div>
  )
}