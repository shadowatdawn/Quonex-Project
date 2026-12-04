import { useState } from "react";
import "./Projects.css";
import ProjectCard from "./Projectcard";
import ProjectModal from "./ProjectModal";
import { FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";
import { DEFAULT_PROJECT_TITLE } from "../../../projectTypes";
import type {
  Project,
  ProjectTask,
  ProjectUpdates,
} from "../../../projectTypes";

type ProjectsProps = {
  projects: Project[];
  onAddProject: (
    title: string,
    description: string,
    tasks: ProjectTask[],
  ) => number;
  onProjectUpdate: (projectId: number, updates: ProjectUpdates) => void;
  onProjectRemove: (projectId: number) => void;
};

export default function Projects({
  projects,
  onAddProject,
  onProjectUpdate,
  onProjectRemove,
}: ProjectsProps) {
  const [activeProjectId, setActiveProjectId] = useState<number | null>(null);
  const activeProject = projects.find(
    (project) => project.id === activeProjectId,
  );

  const openNewProject = () => {
    const projectId = onAddProject(DEFAULT_PROJECT_TITLE, "", []);
    setActiveProjectId(projectId);
  };

  const renderProjectCards = () =>
    projects.map((project) => (
      <ProjectCard
        key={project.id}
        title={project.title}
        description={project.description}
        tasks={project.tasks}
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
            aria-expanded={activeProject !== undefined}
            onClick={openNewProject}
          >
            <FaPlus aria-hidden="true" />
            <span className="projects-add-label">Add a project</span>
          </button>
        </div>
      </div>
      <div className="projects">{renderProjectCards()}</div>
      {activeProject && (
        <ProjectModal
          key={`${activeProject.id}-new`}
          initialProject={activeProject}
          isNewProject
          projectList={
            projects.length > 0 ? (
              <div className="project-create-projects-list-items">
                {renderProjectCards()}
              </div>
            ) : (
              <p className="project-create-projects-empty">No projects yet.</p>
            )
          }
          onChange={(title, description, tasks, taskDraft) => {
            onProjectUpdate(activeProject.id, {
              title,
              description,
              tasks,
              taskDraft,
            });
          }}
          onCancel={() => setActiveProjectId(null)}
        />
      )}
    </div>
  );
}
