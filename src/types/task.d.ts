export type Task = {
  id: number;
  userId: number;
  title: string;
  description: string;
  dueDate: Date;
  status: Status;
  priority: Priority;
  category: Category;
  createdAt: Date;
  updatedAt: Date;
};

export type Category = {
  id: number;
  name: string;
};

export enum Status {
  DONE = "DONE",
  ON_PROGRESS = "ON_PROGRESS",
  PENDING = "PENDING",
  CANCELED = "CANCELED",
}

export enum Priority {
  HIGH = "HIGH",
  MEDIUM = "MEDIUM",
  LOW = "LOW",
}
