export type ProjectTask = {
  id: number;
  title: string;
  description: string;
  startDate: Date;
  dueDate: Date;
};

export type ProjectTaskDraft = {
  title: string;
  description: string;
};

export const DEFAULT_PROJECT_TITLE = "Project Title";

export type Project = {
  id: number;
  title: string;
  description: string;
  tasks: ProjectTask[];
  taskDraft: ProjectTaskDraft | null;
  isStored: boolean;
};

export type ProjectUpdates = Partial<
  Pick<Project, "title" | "description" | "tasks" | "taskDraft" | "isStored">
>;
