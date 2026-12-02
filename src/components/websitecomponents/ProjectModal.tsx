import { useState, type FormEvent } from "react";
import "./ProjectModal.css";
import { FaTimes } from "react-icons/fa";

type ProjectModalProps = {
  onSave: (title: string, description: string) => void;
  onCancel: () => void;
};

export default function ProjectModal({
  onSave,
  onCancel,
}: ProjectModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      return;
    }

    onSave(trimmedTitle, description);
  };

  return (
    <div
      className="project-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onCancel();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          onCancel();
        }
      }}
    >
      <form
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Create project"
        onSubmit={handleSubmit}
        onMouseDown={(event) => event.stopPropagation()}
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
  );
}
