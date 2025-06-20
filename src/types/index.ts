export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export type FilterType = 'all' | 'active' | 'completed' | 'clear';
export type SortType = 'newest' | 'oldest' | 'alphabetical'; 