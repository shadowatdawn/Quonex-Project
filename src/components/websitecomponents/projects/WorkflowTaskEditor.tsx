import { FaCheck, FaTimes } from "react-icons/fa";
import "./WorkflowTaskEditor.css";

type WorkflowTaskEditorProps = {
  title: string;
  description: string;
  onChange: (title: string, description: string) => void;
  onSave: (title: string, description: string) => void;
  onClose: () => void;
};

export default function WorkflowTaskEditor({
  title,
  description,
  onChange,
  onSave,
  onClose,
}: WorkflowTaskEditorProps) {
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
          onClose();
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
          onChange={(event) => onChange(event.target.value, description)}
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
            aria-label="Close task editor"
            title="Close"
            onClick={onClose}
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
        onChange={(event) => onChange(title, event.target.value)}
      />
    </div>
  );
}
