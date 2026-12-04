import type { ProjectTask } from "../../../projectTypes";
import WorkflowTask from "./WorkflowTask";
import "./WorkflowTaskList.css";

type WorkflowTaskListProps = {
  tasks: ProjectTask[];
  dateSelectionStep: "start" | "due" | null;
  pendingTaskTitle: string | null;
  onCancelDateSelection: () => void;
  onDeleteTask: (taskId: number) => void;
};

export default function WorkflowTaskList({
  tasks,
  dateSelectionStep,
  pendingTaskTitle,
  onCancelDateSelection,
  onDeleteTask,
}: WorkflowTaskListProps) {
  return (
    <section
      className="workflow-task-list"
      aria-labelledby="workflow-task-list-title"
    >
      <header className="workflow-task-list-header">
        <h2 id="workflow-task-list-title">Tasks</h2>
      </header>
      {dateSelectionStep && pendingTaskTitle && (
        <div className="workflow-task-list-date-prompt" role="status">
          <p>
            Choose a {dateSelectionStep === "start" ? "start" : "due"} date for{" "}
            <strong>{pendingTaskTitle}</strong> in the calendar.
          </p>
          <button type="button" onClick={onCancelDateSelection}>
            Cancel
          </button>
        </div>
      )}
      <div className="workflow-task-list-items">
        {tasks.length === 0 && !dateSelectionStep ? (
          <p className="workflow-task-list-empty">No tasks yet.</p>
        ) : (
          tasks.map((task) => (
            <WorkflowTask
              key={task.id}
              title={task.title}
              description={task.description}
              startDate={task.startDate}
              dueDate={task.dueDate}
              onDelete={() => onDeleteTask(task.id)}
            />
          ))
        )}
      </div>
    </section>
  );
}
