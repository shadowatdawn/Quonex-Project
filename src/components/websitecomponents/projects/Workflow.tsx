import "./Workflow.css";
import WorkflowCalendar from "./WorkflowCalendar";
import WorkflowTaskList from "./WorkflowTaskList";

export default function Workflow() {
  return (
    <div className="workflow">
      <WorkflowTaskList />
      <WorkflowCalendar />
    </div>
  );
}
