import { useState } from "react";
import "./Tasks.css";
import TaskCard from "./TaskCard";
import { FaPlus } from "react-icons/fa";
import type { Task, TaskUpdates } from "../../../taskTypes";

type TasksProps = {
  tasks: Task[];
  onAddTask: (title: string) => void;
  onTaskUpdate: (taskId: number, updates: TaskUpdates) => void;
  onTaskRemove: (taskId: number) => void;
};

export default function Tasks({
  tasks,
  onAddTask,
  onTaskUpdate,
  onTaskRemove,
}: TasksProps) {
  const [taskTitle, setTaskTitle] = useState("");
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false);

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

                onAddTask(title);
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
          <TaskCard
            key={task.id}
            title={task.title}
            description={task.description}
            isStored={task.isStored}
            onDescriptionChange={(description) =>
              onTaskUpdate(task.id, { description })
            }
            onStore={() => onTaskUpdate(task.id, { isStored: true })}
            onRemove={() => onTaskRemove(task.id)}
          />
        ))}
      </div>
    </div>
  );
}
