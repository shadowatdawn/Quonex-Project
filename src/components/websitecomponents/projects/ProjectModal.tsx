import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { FaPlus, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import {
  DEFAULT_PROJECT_TITLE,
  type ProjectTask,
  type ProjectTaskDraft,
} from "../../../projectTypes";
import Workflow from "./Workflow";
import WorkflowTaskEditor from "./WorkflowTaskEditor";
import "./ProjectModal.css";

type ProjectModalProps = {
  projectList: ReactNode;
  isNewProject: boolean;
  initialProject: {
    title: string;
    description: string;
    tasks: ProjectTask[];
    taskDraft: ProjectTaskDraft | null;
  };
  onChange: (
    title: string,
    description: string,
    tasks: ProjectTask[],
    taskDraft: ProjectTaskDraft | null,
  ) => void;
  onCancel: () => void;
};

type PendingWorkflowTask = {
  title: string;
  description: string;
  startDate: Date | null;
};

const projectModalSections = [
  "Content",
  "Team",
  "Tasks",
  "Workflow",
  "Attachments",
] as const;
type ProjectModalSection = (typeof projectModalSections)[number];

export default function ProjectModal({
  projectList,
  isNewProject,
  initialProject,
  onChange,
  onCancel,
}: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const taskEditorRef = useRef<HTMLDivElement>(null);
  const [title, setTitle] = useState(isNewProject ? "" : initialProject.title);
  const [description, setDescription] = useState(initialProject.description);
  const [tasks, setTasks] = useState(initialProject.tasks);
  const [isTaskEditorOpen, setIsTaskEditorOpen] = useState(false);
  const [taskDraft, setTaskDraft] = useState(initialProject.taskDraft);
  const [pendingTask, setPendingTask] = useState<PendingWorkflowTask | null>(
    null,
  );
  const [activeSection, setActiveSection] =
    useState<ProjectModalSection>("Content");
  const nextTaskId = useRef(
    initialProject.tasks.reduce(
      (nextId, task) => Math.max(nextId, task.id + 1),
      0,
    ),
  );

  const notifyChange = (
    nextTitle: string,
    nextDescription: string,
    nextTasks: ProjectTask[],
    nextTaskDraft: ProjectTaskDraft | null,
  ) => {
    onChange(
      nextTitle.trim() || DEFAULT_PROJECT_TITLE,
      nextDescription,
      nextTasks,
      nextTaskDraft,
    );
  };

  const handleTitleChange = (nextTitle: string) => {
    setTitle(nextTitle);
    notifyChange(nextTitle, description, tasks, taskDraft);
  };

  const handleDescriptionChange = (nextDescription: string) => {
    setDescription(nextDescription);
    notifyChange(title, nextDescription, tasks, taskDraft);
  };

  const handleTasksChange = (nextTasks: ProjectTask[]) => {
    setTasks(nextTasks);
    notifyChange(title, description, nextTasks, taskDraft);
  };

  const handleTaskDraftChange = (
    nextTitle: string,
    nextDescription: string,
  ) => {
    const nextTaskDraft = { title: nextTitle, description: nextDescription };
    setTaskDraft(nextTaskDraft);
    notifyChange(title, description, tasks, nextTaskDraft);
  };

  const selectionStep = pendingTask
    ? pendingTask.startDate
      ? "due"
      : "start"
    : null;

  const selectTaskDate = (date: Date) => {
    if (!pendingTask) {
      return;
    }

    const startDate = pendingTask.startDate;
    if (startDate === null) {
      setPendingTask({ ...pendingTask, startDate: date });
      return;
    }

    if (date < startDate) {
      return;
    }

    const taskId = nextTaskId.current;
    nextTaskId.current += 1;
    const nextTasks = [
      ...tasks,
      {
        id: taskId,
        title: pendingTask.title,
        description: pendingTask.description,
        startDate,
        dueDate: date,
      },
    ];
    setTasks(nextTasks);
    setTaskDraft(null);
    notifyChange(title, description, nextTasks, null);
    setPendingTask(null);
  };

  return createPortal(
    <div
      className="project-create-layout"
      onClick={(event) => {
        const target = event.target;
        const clickedProjectCard =
          target instanceof Element && target.closest(".stored-project");

        if (
          panelRef.current &&
          target instanceof Node &&
          !panelRef.current.contains(target) &&
          !clickedProjectCard
        ) {
          onCancel();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.stopPropagation();
          if (isTaskEditorOpen) {
            setIsTaskEditorOpen(false);
          } else {
            onCancel();
          }
        }
      }}
    >
      <aside
        className="project-create-projects-pane"
        aria-labelledby="project-create-projects-heading"
      >
        <h2 id="project-create-projects-heading">Projects</h2>
        <div className="project-create-projects-list">{projectList}</div>
      </aside>
      <div className="project-create-panel" ref={panelRef}>
        <div
          className="project-modal"
          aria-labelledby="project-modal-heading"
          onClick={(event) => {
            const target = event.target;
            if (
              isTaskEditorOpen &&
              taskEditorRef.current &&
              target instanceof Node &&
              !taskEditorRef.current.contains(target)
            ) {
              setIsTaskEditorOpen(false);
            }
          }}
        >
          <button
            type="button"
            className="project-modal-cancel"
            aria-label={
              isNewProject ? "Close new project panel" : "Close project editor"
            }
            title={isNewProject ? "Close project panel" : "Close editor"}
            onClick={onCancel}
          >
            <FaTimes aria-hidden="true" />
          </button>
          <h1 className="project-modal-heading" id="project-modal-heading">
            {isNewProject ? "Create project" : "Edit project"}
          </h1>
          <div
            className="project-modal-data-block"
            role="group"
            aria-label="Project sections"
          >
            {projectModalSections.map((section) => (
              <button
                key={section}
                type="button"
                className="project-modal-data-block-button"
                aria-label={`Show ${section} section`}
                aria-pressed={activeSection === section}
                onClick={() => setActiveSection(section)}
              >
                {section}
              </button>
            ))}
          </div>
          <div className="project-modal-tab-panel">
            {activeSection === "Content" && (
              <>
                <input
                  className="project-modal-title-input"
                  type="text"
                  placeholder={DEFAULT_PROJECT_TITLE}
                  aria-label="Project title"
                  value={title}
                  onChange={(event) => handleTitleChange(event.target.value)}
                  autoFocus
                />
                <textarea
                  className="project-modal-description-input"
                  placeholder="Project description"
                  aria-label="Project description"
                  value={description}
                  onChange={(event) =>
                    handleDescriptionChange(event.target.value)
                  }
                />
              </>
            )}
            {activeSection === "Tasks" && (
              <section className="project-modal-task-creation">
                <header className="project-modal-task-header">
                  <h2>Tasks</h2>
                  <button
                    type="button"
                    className="project-modal-add-task-button"
                    aria-label="Add task"
                    title="Add task"
                    aria-expanded={isTaskEditorOpen}
                    disabled={pendingTask !== null || isTaskEditorOpen}
                    onClick={() => {
                      if (!taskDraft) {
                        handleTaskDraftChange("", "");
                      }
                      setIsTaskEditorOpen(true);
                    }}
                  >
                    <FaPlus aria-hidden="true" />
                  </button>
                </header>
                {!isTaskEditorOpen && taskDraft && (
                  <p className="project-modal-task-draft-status" role="status">
                    Draft saved: {taskDraft.title.trim() || "New task"}
                  </p>
                )}
                {isTaskEditorOpen && (
                  <div
                    className="project-modal-task-editor"
                    ref={taskEditorRef}
                  >
                    <WorkflowTaskEditor
                      title={taskDraft?.title ?? ""}
                      description={taskDraft?.description ?? ""}
                      onChange={handleTaskDraftChange}
                      onSave={(taskTitle, taskDescription) => {
                        setPendingTask({
                          title: taskTitle,
                          description: taskDescription,
                          startDate: null,
                        });
                        setIsTaskEditorOpen(false);
                        setActiveSection("Workflow");
                      }}
                      onClose={() => setIsTaskEditorOpen(false)}
                    />
                  </div>
                )}
                {tasks.length > 0 ? (
                  <ul className="project-modal-task-items">
                    {tasks.map((task) => (
                      <li key={task.id}>
                        <Link
                          to="/tasks"
                          aria-label={`Open Tasks page for ${task.title}`}
                        >
                          {task.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="project-modal-task-list-empty">No tasks yet.</p>
                )}
              </section>
            )}
            <div
              className="project-modal-tasks-list"
              hidden={activeSection !== "Workflow"}
            >
              <Workflow
                tasks={tasks}
                selectionStep={selectionStep}
                pendingTaskTitle={pendingTask?.title ?? null}
                selectedStartDate={pendingTask?.startDate ?? null}
                onDateSelect={selectTaskDate}
                onCancelDateSelection={() => setPendingTask(null)}
                onTasksChange={handleTasksChange}
              />
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
