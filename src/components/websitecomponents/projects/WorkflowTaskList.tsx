import { useRef, useState } from "react";
import { FaPlus } from "react-icons/fa";
import WorkflowTask from "./WorkflowTask";
import WorkflowTaskEditor from "./WorkflowTaskEditor";
import "./WorkflowTaskList.css";

type SavedWorkflowTask = {
  id: number;
  title: string;
  description: string;
};

export default function WorkflowTaskList() {
  const [tasks, setTasks] = useState<SavedWorkflowTask[]>([]);
  const [isTaskEditorOpen, setIsTaskEditorOpen] = useState(false);
  const nextTaskId = useRef(0);

  const saveTask = (title: string, description: string) => {
    const id = nextTaskId.current;
    nextTaskId.current += 1;
    setTasks((currentTasks) => [...currentTasks, { id, title, description }]);
    setIsTaskEditorOpen(false);
  };

  const deleteTask = (taskId: number) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
  };

  return (
    <section className="workflow-task-list" aria-labelledby="workflow-task-list-title">
      <header className="workflow-task-list-header">
        <h2 id="workflow-task-list-title">Tasks</h2>
        <button
          type="button"
          className="workflow-task-list-add-button"
          aria-label="Add task"
          title="Add task"
          onClick={() => setIsTaskEditorOpen(true)}
        >
          <FaPlus aria-hidden="true" />
        </button>
      </header>
      <div className="workflow-task-list-items">
        {tasks.length === 0 && !isTaskEditorOpen ? (
          <p className="workflow-task-list-empty">No tasks yet.</p>
        ) : (
          <>
            {tasks.map((task) => (
              <WorkflowTask
                key={task.id}
                title={task.title}
                description={task.description}
                onDelete={() => deleteTask(task.id)}
              />
            ))}
            {isTaskEditorOpen && (
              <WorkflowTaskEditor
                onSave={saveTask}
                onCancel={() => setIsTaskEditorOpen(false)}
              />
            )}
          </>
        )}
      </div>
    </section>
  );
}
