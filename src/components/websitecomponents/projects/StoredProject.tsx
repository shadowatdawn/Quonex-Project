import "./StoredProject.css";
import type { ProjectTask } from "../../../projectTypes";

type StoredProjectProps = {
  title: string;
  description: string;
  tasks: ProjectTask[];
  onClick: () => void;
};

export default function StoredProject({
  title,
  description,
  tasks,
  onClick,
}: StoredProjectProps) {
  return (
    <article
      className="stored-project"
      role="button"
      tabIndex={0}
      aria-label={`Edit project ${title}`}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick();
        }
      }}
    >
      <h2 className="stored-project-title">{title}</h2>
      <p className="stored-project-description">{description}</p>
      {tasks.length > 0 && (
        <div className="stored-project-tasks">
          <h3 className="stored-project-tasks-heading">Tasks</h3>
          <ul>
            {tasks.map((task) => (
              <li key={task.id}>{task.title}</li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
