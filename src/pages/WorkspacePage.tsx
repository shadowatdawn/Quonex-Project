import './WorkspacePage.css'
import Projects from '../components/websitecomponents/projects/Projects'
import Tasks from '../components/websitecomponents/tasks/Tasks'
import type { Project, ProjectTask, ProjectUpdates } from '../projectTypes'
import type { Task, TaskUpdates } from '../taskTypes'
import type { WorkspaceSection } from '../workspaceTypes'

type WorkspacePageProps = {
  sections: WorkspaceSection[];
  projects: Project[];
  onAddProject: (
    title: string,
    description: string,
    tasks: ProjectTask[],
  ) => number;
  onProjectUpdate: (projectId: number, updates: ProjectUpdates) => void;
  onProjectRemove: (projectId: number) => void;
  tasks: Task[];
  onAddTask: (title: string) => void;
  onTaskUpdate: (taskId: number, updates: TaskUpdates) => void;
  onTaskRemove: (taskId: number) => void;
}

export default function WorkspacePage({
  sections,
  projects,
  onAddProject,
  onProjectUpdate,
  onProjectRemove,
  tasks,
  onAddTask,
  onTaskUpdate,
  onTaskRemove,
}: WorkspacePageProps) {
  return (
    <div className="workspace-page">
      <h1 className="workspace-title">Workspace</h1>
      <div
        className={`workspace-content${sections.length > 1 ? ' workspace-content-multiple' : ''}`}
      >
        {sections.includes('projects') && (
          <Projects
            projects={projects}
            onAddProject={onAddProject}
            onProjectUpdate={onProjectUpdate}
            onProjectRemove={onProjectRemove}
          />
        )}
        {sections.includes('tasks') && (
          <Tasks
            tasks={tasks}
            onAddTask={onAddTask}
            onTaskUpdate={onTaskUpdate}
            onTaskRemove={onTaskRemove}
          />
        )}
      </div>
    </div>
  )
}