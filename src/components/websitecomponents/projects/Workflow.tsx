import type { ProjectTask } from "../../../projectTypes";
import "./Workflow.css";
import WorkflowCalendar from "./WorkflowCalendar";
import WorkflowTaskList from "./WorkflowTaskList";

type WorkflowProps = {
  tasks: ProjectTask[];
  selectionStep: "start" | "due" | null;
  pendingTaskTitle: string | null;
  selectedStartDate: Date | null;
  onDateSelect: (date: Date) => void;
  onCancelDateSelection: () => void;
  onTasksChange: (tasks: ProjectTask[]) => void;
};

export default function Workflow({
  tasks,
  selectionStep,
  pendingTaskTitle,
  selectedStartDate,
  onDateSelect,
  onCancelDateSelection,
  onTasksChange,
}: WorkflowProps) {
  const deleteTask = (taskId: number) => {
    onTasksChange(tasks.filter((task) => task.id !== taskId));
  };

  return (
    <div className="workflow">
      <WorkflowTaskList
        tasks={tasks}
        dateSelectionStep={selectionStep}
        pendingTaskTitle={pendingTaskTitle}
        onCancelDateSelection={onCancelDateSelection}
        onDeleteTask={deleteTask}
      />
      <WorkflowCalendar
        selectionStep={selectionStep}
        selectedStartDate={selectedStartDate}
        onDateSelect={onDateSelect}
      />
    </div>
  );
}
