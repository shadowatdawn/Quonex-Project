import { FaEllipsisV, FaTimes } from "react-icons/fa";
import "./WorkflowTask.css";

type WorkflowTaskProps = {
  title: string;
  description: string;
  onDelete: () => void;
};

export default function WorkflowTask({
  title,
  description,
  onDelete,
}: WorkflowTaskProps) {
  return (
    <article className="workflow-task">
      <header className="workflow-task-header">
        <h3 className="workflow-task-title">{title}</h3>
        <div className="workflow-task-actions">
          <button
            type="button"
            className="workflow-task-menu-button"
            aria-label={`Task options for ${title}`}
            title="Task options coming soon"
            disabled
          >
            <FaEllipsisV aria-hidden="true" />
          </button>
          <button
            type="button"
            className="workflow-task-delete-button"
            aria-label={`Delete ${title}`}
            title="Delete task"
            onClick={onDelete}
          >
            <FaTimes aria-hidden="true" />
          </button>
        </div>
      </header>
      {description && <p className="workflow-task-description">{description}</p>}
    </article>
  );
}
