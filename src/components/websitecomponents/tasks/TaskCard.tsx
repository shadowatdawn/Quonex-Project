import "./TaskCard.css";
import { FaCheck, FaTimes } from "react-icons/fa";

type TaskProps = {
  title: string;
  description: string;
  isStored: boolean;
  onDescriptionChange: (description: string) => void;
  onStore: () => void;
  onRemove: () => void;
};

export default function Task({
  title,
  description,
  isStored,
  onDescriptionChange,
  onStore,
  onRemove,
}: TaskProps) {
  return (
    <div className={`task${isStored ? " task-stored" : ""}`}>
      <h3 className="task-title">{title}</h3>
      {isStored ? (
        <p className="task-description">{description}</p>
      ) : (
        <>
          <button
            type="button"
            className="task-delete-button"
            aria-label={`Cancel ${title}`}
            title="Cancel task"
            onClick={onRemove}
          >
            <FaTimes aria-hidden="true" />
          </button>
          <textarea
            className="task-description-input"
            placeholder="Task description"
            aria-label={`${title} description`}
            value={description}
            onChange={(event) => onDescriptionChange(event.target.value)}
          />
          <div className="task-card-actions">
            <button
              type="button"
              className="task-store-button"
              onClick={onStore}
            >
              Store
            </button>
          </div>
        </>
      )}
      {isStored && (
        <span
          className="task-stored-indicator"
          role="img"
          aria-label="Task stored"
        >
          <FaCheck aria-hidden="true" />
        </span>
      )}
    </div>
  );
}