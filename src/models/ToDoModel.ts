import type { ProgressionModel } from "./ProgressionModel";

export interface ToDoModel {
  id: number;
  title: string;
  description: string;
  category: string;
  progressions: ProgressionModel[]
}
