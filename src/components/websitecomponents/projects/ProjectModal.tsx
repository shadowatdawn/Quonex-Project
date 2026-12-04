import { useState, type FormEvent } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import "./ProjectModal.css";
import { FaTimes } from "react-icons/fa";
import Workflow from "./Workflow";

type ProjectModalProps = {
  projectList: ReactNode;
  onSave: (title: string, description: string) => void;
  onCancel: () => void;
};

const projectModalSections = ["Content", "Team","Workflow" ,"Tasks", "Attachments"] as const;
type ProjectModalSection = (typeof projectModalSections)[number];

export default function ProjectModal({
  projectList,
  onSave,
  onCancel,
}: ProjectModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [activeSection, setActiveSection] =
    useState<ProjectModalSection>("Content");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      return;
    }

    onSave(trimmedTitle, description);
  };

  return createPortal(
    <div
      className="project-create-layout"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.stopPropagation();
          onCancel();
        }
      }}
    >
      <aside
        className="project-create-projects-pane"
        aria-labelledby="project-create-projects-heading"
      >
        <h2 id="project-create-projects-heading">Projects</h2>
        <div className="project-create-projects-list">{projectList}</div>
      </aside>
      <div className="project-create-panel">
        <form
          className="project-modal"
          aria-labelledby="project-modal-heading"
          onSubmit={handleSubmit}
        >
          <button
            type="button"
            className="project-modal-cancel"
            aria-label="Cancel new project"
            title="Cancel project"
            onClick={onCancel}
          >
            <FaTimes aria-hidden="true" />
          </button>
          <h1 className="project-modal-heading" id="project-modal-heading">
            Create project
          </h1>
          <div className="project-modal-data-block" role="group" aria-label="Project sections">
            {projectModalSections.map((section) => (
              <button
                key={section}
                type="button"
                className="project-modal-data-block-button"
                aria-label={`Show ${section} section`}
                aria-pressed={activeSection === section}
                onClick={() => setActiveSection(section)}
              >
                {section}
              </button>
            ))}
          </div>
          <div className="project-modal-tab-panel">
            {activeSection === "Content" && (
              <>
                <input
                  className="project-modal-title-input"
                  type="text"
                  placeholder="Title your Project"
                  aria-label="Project title"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  autoFocus
                />
                <textarea
                  className="project-modal-description-input"
                  placeholder="Describe your Project..."
                  aria-label="Project description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                />
              </>
            )}
            <div
              className="project-modal-tasks-list"
              hidden={activeSection !== "Workflow"}
            >
              <Workflow />
            </div>
          </div>
          <div className="project-modal-actions">
            <button
              type="submit"
              className="project-modal-save"
              disabled={!title.trim()}
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  );
}
