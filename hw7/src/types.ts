export type Todo = {
  id: string;
  text: string;
  isFinished: boolean;
};

export type FilterType = "all" | "active" | "completed";
