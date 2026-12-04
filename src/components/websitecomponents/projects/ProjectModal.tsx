import { useRef, useState, type FormEvent } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import "./ProjectModal.css";
import { FaTimes } from "react-icons/fa";
import Workflow from "./Workflow";

type ProjectModalProps = {
  projectList: ReactNode;
  initialProject?: {
    title: string;
    description: string;
  };
  onSave: (title: string, description: string) => void;
  onCancel: () => void;
};

const projectModalSections = ["Content", "Team","Workflow" ,"Tasks", "Attachments"] as const;
type ProjectModalSection = (typeof projectModalSections)[number];

export default function ProjectModal({
  projectList,
  initialProject,
  onSave,
  onCancel,
}: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [title, setTitle] = useState(initialProject?.title ?? "");
  const [description, setDescription] = useState(
    initialProject?.description ?? "",
  );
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
      onClick={(event) => {
        const target = event.target;
        const clickedProjectCard =
          target instanceof Element && target.closest(".stored-project");

        if (
          panelRef.current &&
          target instanceof Node &&
          !panelRef.current.contains(target) &&
          !clickedProjectCard
        ) {
          onCancel();
        }
      }}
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
      <div className="project-create-panel" ref={panelRef}>
        <form
          className="project-modal"
          aria-labelledby="project-modal-heading"
          onSubmit={handleSubmit}
        >
          <button
            type="button"
            className="project-modal-cancel"
            aria-label={initialProject ? "Close project editor" : "Cancel new project"}
            title={initialProject ? "Close editor" : "Cancel project"}
            onClick={onCancel}
          >
            <FaTimes aria-hidden="true" />
          </button>
          <h1 className="project-modal-heading" id="project-modal-heading">
            {initialProject ? "Edit project" : "Create project"}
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
              {initialProject ? "Save changes" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  );
}
