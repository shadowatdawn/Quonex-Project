import './TasksPage.css'
import Tasks from '../components/websitecomponents/tasks/Tasks'
import type { Task, TaskUpdates } from '../taskTypes'

type TasksPageProps = {
  tasks: Task[];
  onAddTask: (title: string) => void;
  onTaskUpdate: (taskId: number, updates: TaskUpdates) => void;
  onTaskRemove: (taskId: number) => void;
}

export default function TasksPage({
  tasks,
  onAddTask,
  onTaskUpdate,
  onTaskRemove,
}: TasksPageProps) {
  return (
    <div className="tasks-page">
      <h1 className="tasks-page-title">Tasks</h1>
      <div className="tasks-page-content">
        <Tasks
          tasks={tasks}
          onAddTask={onAddTask}
          onTaskUpdate={onTaskUpdate}
          onTaskRemove={onTaskRemove}
        />
      </div>
    </div>
  )
}