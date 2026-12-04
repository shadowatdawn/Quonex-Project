import { useState } from "react";
import "./Projects.css";
import ProjectCard from "./Projectcard";
import ProjectModal from "./ProjectModal";
import { FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";
import type { Project, ProjectUpdates } from "../../../projectTypes";

type ProjectsProps = {
  projects: Project[];
  onAddProject: (title: string, description: string) => void;
  onProjectUpdate: (projectId: number, updates: ProjectUpdates) => void;
  onProjectRemove: (projectId: number) => void;
};

export default function Projects({
  projects,
  onAddProject,
  onProjectUpdate,
  onProjectRemove,
}: ProjectsProps) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const renderProjectCards = () =>
    projects.map((project) => (
      <ProjectCard
        key={project.id}
        title={project.title}
        description={project.description}
        isStored={project.isStored}
        onDescriptionChange={(description) =>
          onProjectUpdate(project.id, { description })
        }
        onStore={() => onProjectUpdate(project.id, { isStored: true })}
        onRemove={() => onProjectRemove(project.id)}
      />
    ));

  return (
    <div className="projects-container">
      <div className="projects-header">
        <h2 id="projects-heading">
          <Link className="projects-heading-link" to="/projects">
            Projects
          </Link>
        </h2>
        <div className="project-create-wrapper">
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
        </div>
      </div>
      <div className="projects">{renderProjectCards()}</div>
      {isAddModalOpen && (
        <ProjectModal
          projectList={
            projects.length > 0 ? (
              <div className="project-create-projects-list-items">
                {renderProjectCards()}
              </div>
            ) : (
              <p className="project-create-projects-empty">No projects yet.</p>
            )
          }
          onSave={(title, description) => {
            onAddProject(title, description);
            setIsAddModalOpen(false);
          }}
          onCancel={() => setIsAddModalOpen(false)}
        />
      )}
    </div>
  );
}
