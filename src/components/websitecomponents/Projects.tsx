import { useRef, useState } from "react";
import "./Projects.css";
import ProjectCard from "./Projectcard";
import ProjectModal from "./ProjectModal";
import { FaPlus } from "react-icons/fa";

type ProjectItem = {
  id: number;
  title: string;
  description: string;
  isStored: boolean;
};

export default function Projects() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const nextProjectId = useRef(0);

  const updateProject = (
    projectId: number,
    updates: Partial<Pick<ProjectItem, "description" | "isStored">>,
  ) => {
    setProjects((currentProjects) =>
      currentProjects.map((project) =>
        project.id === projectId ? { ...project, ...updates } : project,
      ),
    );
  };

  const removeProject = (projectId: number) => {
    setProjects((currentProjects) =>
      currentProjects.filter((project) => project.id !== projectId),
    );
  };

  const addStoredProject = (title: string, description: string) => {
    const id = nextProjectId.current;
    nextProjectId.current += 1;
    setProjects((currentProjects) => [
      ...currentProjects,
      { id, title, description, isStored: true },
    ]);
    setIsAddModalOpen(false);
  };

  return (
    <div className="projects-container">
      <div className="projects-header">
        <h2 id="projects-heading">Projects</h2>
        <div className="project-create-wrapper">
          <button
            type="button"
            className="projects-add-button"
            aria-label="Add project"
            title="Add project"
            aria-expanded={isAddModalOpen}
            aria-haspopup="dialog"
            onClick={() => setIsAddModalOpen(true)}
          >
            <FaPlus aria-hidden="true" />
            <span className="projects-add-label">Add a project</span>
          </button>
        </div>
      </div>
      <div className="projects">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            isStored={project.isStored}
            onDescriptionChange={(description) =>
              updateProject(project.id, { description })
            }
            onStore={() => updateProject(project.id, { isStored: true })}
            onRemove={() => removeProject(project.id)}
          />
        ))}
      </div>
      {isAddModalOpen && (
        <ProjectModal
          onSave={addStoredProject}
          onCancel={() => setIsAddModalOpen(false)}
        />
      )}
    </div>
  );
}
