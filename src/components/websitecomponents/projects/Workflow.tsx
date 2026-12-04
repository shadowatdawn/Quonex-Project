import { useRef, useState } from "react";
import "./Workflow.css";
import WorkflowCalendar from "./WorkflowCalendar";
import WorkflowTaskList, {
  type WorkflowTaskItem,
} from "./WorkflowTaskList";

type PendingWorkflowTask = {
  title: string;
  description: string;
  startDate: Date | null;
};

export default function Workflow() {
  const [tasks, setTasks] = useState<WorkflowTaskItem[]>([]);
  const [pendingTask, setPendingTask] = useState<PendingWorkflowTask | null>(
    null,
  );
  const nextTaskId = useRef(0);

  const selectionStep = pendingTask
    ? pendingTask.startDate
      ? "due"
      : "start"
    : null;

  const beginTaskDateSelection = (title: string, description: string) => {
    setPendingTask({ title, description, startDate: null });
  };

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
    setTasks((currentTasks) => [
      ...currentTasks,
      {
        id: taskId,
        title: pendingTask.title,
        description: pendingTask.description,
        startDate,
        dueDate: date,
      },
    ]);
    setPendingTask(null);
  };

  const deleteTask = (taskId: number) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
  };

  return (
    <div className="workflow">
      <WorkflowTaskList
        tasks={tasks}
        dateSelectionStep={selectionStep}
        pendingTaskTitle={pendingTask?.title ?? null}
        onTaskDetailsSave={beginTaskDateSelection}
        onCancelDateSelection={() => setPendingTask(null)}
        onDeleteTask={deleteTask}
      />
      <WorkflowCalendar
        selectionStep={selectionStep}
        selectedStartDate={pendingTask?.startDate ?? null}
        onDateSelect={selectTaskDate}
      />
    </div>
  );
}
