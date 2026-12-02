import "./Projectcard.css";
import { FaCheck, FaTimes } from "react-icons/fa";

type ProjectCardProps = {
  title: string;
  description: string;
  isStored: boolean;
  onDescriptionChange: (description: string) => void;
  onStore: () => void;
  onRemove: () => void;
};

export default function ProjectCard({
  title,
  description,
  isStored,
  onDescriptionChange,
  onStore,
  onRemove,
}: ProjectCardProps) {
  return (
    <div className={`project${isStored ? " project-stored" : ""}`}>
      <h3 className="project-title">{title}</h3>
      {isStored ? (
        <p className="project-description">{description}</p>
      ) : (
        <>
          <button
            type="button"
            className="project-cancel-button"
            aria-label={`Cancel ${title || "new project"}`}
            title="Cancel project"
            onClick={onRemove}
          >
            <FaTimes aria-hidden="true" />
          </button>
          <textarea
            className="project-description-input"
            placeholder="Describe your Project..."
            aria-label={`${title || "Project"} description`}
            value={description}
            onChange={(event) => onDescriptionChange(event.target.value)}
          />
          <div className="project-card-actions">
            <button
              type="button"
              className="project-store-button"
              onClick={onStore}
            >
              Save
            </button>
          </div>
        </>
      )}
      {isStored && (
        <span
          className="project-stored-indicator"
          role="img"
          aria-label="Project stored"
        >
          <FaCheck aria-hidden="true" />
        </span>
      )}
    </div>
  );
}