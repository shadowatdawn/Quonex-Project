import { FaTimes } from "react-icons/fa";
import "./WorkflowTask.css";

type WorkflowTaskProps = {
  title: string;
  description: string;
  startDate: Date;
  dueDate: Date;
  onDelete: () => void;
};

const formatTaskDate = (date: Date) => {
  const day = date.getDate();
  const lastTwoDigits = day % 100;
  const ordinal =
    lastTwoDigits >= 11 && lastTwoDigits <= 13
      ? "th"
      : day % 10 === 1
        ? "st"
        : day % 10 === 2
          ? "nd"
          : day % 10 === 3
            ? "rd"
            : "th";
  const month = new Intl.DateTimeFormat("en", { month: "long" })
    .format(date)
    .toLowerCase();

  return `${day}${ordinal} ${month} ${date.getFullYear()}`;
};

const taskDateTime = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

export default function WorkflowTask({
  title,
  description,
  startDate,
  dueDate,
  onDelete,
}: WorkflowTaskProps) {
  return (
    <article className="workflow-task">
      <header className="workflow-task-header">
        <h3 className="workflow-task-title">{title}</h3>
        <div className="workflow-task-actions">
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
      <p className="workflow-task-date">
        <strong>Start date:</strong>{" "}
        <time dateTime={taskDateTime(startDate)}>{formatTaskDate(startDate)}</time>
      </p>
      <p className="workflow-task-date">
        <strong>Due date:</strong>{" "}
        <time dateTime={taskDateTime(dueDate)}>{formatTaskDate(dueDate)}</time>
      </p>
    </article>
  );
}
