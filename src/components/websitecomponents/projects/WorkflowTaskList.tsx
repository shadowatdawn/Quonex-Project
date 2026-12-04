import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import WorkflowTask from "./WorkflowTask";
import WorkflowTaskEditor from "./WorkflowTaskEditor";
import "./WorkflowTaskList.css";

export type WorkflowTaskItem = {
  id: number;
  title: string;
  description: string;
  startDate: Date;
  dueDate: Date;
};

type WorkflowTaskListProps = {
  tasks: WorkflowTaskItem[];
  dateSelectionStep: "start" | "due" | null;
  pendingTaskTitle: string | null;
  onTaskDetailsSave: (title: string, description: string) => void;
  onCancelDateSelection: () => void;
  onDeleteTask: (taskId: number) => void;
};

export default function WorkflowTaskList({
  tasks,
  dateSelectionStep,
  pendingTaskTitle,
  onTaskDetailsSave,
  onCancelDateSelection,
  onDeleteTask,
}: WorkflowTaskListProps) {
  const [isTaskEditorOpen, setIsTaskEditorOpen] = useState(false);

  return (
    <section className="workflow-task-list" aria-labelledby="workflow-task-list-title">
      <header className="workflow-task-list-header">
        <h2 id="workflow-task-list-title">Tasks</h2>
        <button
          type="button"
          className="workflow-task-list-add-button"
          aria-label="Add task"
          title={dateSelectionStep ? "Choose task dates first" : "Add task"}
          disabled={isTaskEditorOpen || dateSelectionStep !== null}
          onClick={() => setIsTaskEditorOpen(true)}
        >
          <FaPlus aria-hidden="true" />
        </button>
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
        {tasks.length === 0 && !isTaskEditorOpen && !dateSelectionStep ? (
          <p className="workflow-task-list-empty">No tasks yet.</p>
        ) : (
          <>
            {tasks.map((task) => (
              <WorkflowTask
                key={task.id}
                title={task.title}
                description={task.description}
                startDate={task.startDate}
                dueDate={task.dueDate}
                onDelete={() => onDeleteTask(task.id)}
              />
            ))}
            {isTaskEditorOpen && (
              <WorkflowTaskEditor
                onSave={(title, description) => {
                  onTaskDetailsSave(title, description);
                  setIsTaskEditorOpen(false);
                }}
                onCancel={() => setIsTaskEditorOpen(false)}
              />
            )}
          </>
        )}
      </div>
    </section>
  );
}
