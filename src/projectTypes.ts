export type Project = {
  id: number;
  title: string;
  description: string;
  isStored: boolean;
};

export type ProjectUpdates = Partial<
  Pick<Project, "title" | "description" | "isStored">
>;
