import { useState } from "react";
import { FaCheck, FaTimes } from "react-icons/fa";
import "./WorkflowTaskEditor.css";

type WorkflowTaskEditorProps = {
  onSave: (title: string, description: string) => void;
  onCancel: () => void;
};

export default function WorkflowTaskEditor({
  onSave,
  onCancel,
}: WorkflowTaskEditorProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const saveTask = () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      return;
    }

    onSave(trimmedTitle, description);
  };

  return (
    <div
      className="workflow-task-editor"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.stopPropagation();
          onCancel();
        }
      }}
    >
      <header className="workflow-task-editor-header">
        <input
          className="workflow-task-editor-title"
          type="text"
          placeholder="New task"
          aria-label="Task title"
          value={title}
          autoFocus
          onChange={(event) => setTitle(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
            }
          }}
        />
        <div className="workflow-task-editor-actions">
          <button
            type="button"
            className="workflow-task-editor-cancel"
            aria-label="Cancel adding task"
            title="Cancel"
            onClick={onCancel}
          >
            <FaTimes aria-hidden="true" />
          </button>
          <button
            type="button"
            className="workflow-task-editor-save"
            aria-label="Save task"
            title="Save task"
            disabled={!title.trim()}
            onClick={saveTask}
          >
            <FaCheck aria-hidden="true" />
          </button>
        </div>
      </header>
      <textarea
        className="workflow-task-editor-description"
        aria-label="Task description"
          placeholder="Task description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
    </div>
  );
}
