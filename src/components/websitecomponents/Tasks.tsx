import { useRef, useState } from "react";
import "./Tasks.css";
import Task from "./TaskCard";
import { FaPlus } from "react-icons/fa";

type TaskItem = {
  id: number;
  title: string;
  description: string;
  isStored: boolean;
};

export default function Tasks() {
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [taskTitle, setTaskTitle] = useState("");
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false);
  const nextTaskId = useRef(0);

  const updateTask = (
    taskId: number,
    updates: Partial<Pick<TaskItem, "description" | "isStored">>,
  ) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, ...updates } : task,
      ),
    );
  };

  const removeTask = (taskId: number) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
  };

  return (
    <div className="tasks-container">
      <div className="tasks-header">
        <h2 id="tasks-heading">Tasks</h2>
        <div className="task-create-wrapper">
          <button
            type="button"
            className="tasks-add-button"
            aria-label="Add task"
            title="Add task"
            aria-expanded={isAddMenuOpen}
            aria-haspopup="true"
            onClick={() => setIsAddMenuOpen((isOpen) => !isOpen)}
          >
            <FaPlus aria-hidden="true" />
          </button>
          {isAddMenuOpen && (
            <form
              className="task-create-menu"
              onSubmit={(event) => {
                event.preventDefault();
                const title = taskTitle.trim();
                if (!title) {
                  return;
                }

                const id = nextTaskId.current;
                nextTaskId.current += 1;
                setTasks((currentTasks) => [
                  ...currentTasks,
                  { id, title, description: "", isStored: false },
                ]);
                setTaskTitle("");
                setIsAddMenuOpen(false);
              }}
            >
              <label htmlFor="task-title-input">Task title</label>
              <input
                id="task-title-input"
                className="task-create-title"
                type="text"
                placeholder="Task title"
                value={taskTitle}
                onChange={(event) => setTaskTitle(event.target.value)}
                autoFocus
              />
              <div className="task-create-actions">
                <button
                  type="button"
                  className="task-create-cancel"
                  onClick={() => {
                    setTaskTitle("");
                    setIsAddMenuOpen(false);
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="task-create-submit"
                  disabled={!taskTitle.trim()}
                >
                  Add
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
      <div className="tasks">
        {tasks.map((task) => (
          <Task
            key={task.id}
            title={task.title}
            description={task.description}
            isStored={task.isStored}
            onDescriptionChange={(description) =>
              updateTask(task.id, { description })
            }
            onStore={() => updateTask(task.id, { isStored: true })}
            onRemove={() => removeTask(task.id)}
          />
        ))}
      </div>
    </div>
  );
}
