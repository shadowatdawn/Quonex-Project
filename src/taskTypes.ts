export type Task = {
  id: number;
  title: string;
  description: string;
  isStored: boolean;
};

export type TaskUpdates = Partial<Pick<Task, "description" | "isStored">>;
