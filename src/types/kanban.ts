export type Id = string | number;

export type KanbanColumn<T extends { id: Id }> = {
  id: Id;
  title: string;
  cards: T[];
};

// This is a specific implementation for Sales Activities
export type SalesActivityCardData = {
  id: Id;
  title: string;
  company: string;
  product: string;
  value: number;
  phone: string;
  email: string;
  tags: { name: string; color: string }[];
  assignee: { name: string; avatar: string };
  dueDate: string;
};
