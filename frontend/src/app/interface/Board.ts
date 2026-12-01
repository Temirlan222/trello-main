import type { TaskList } from './TaskList';

export interface Board {
  id: number;
  name: string;
  lists: TaskList[];
}
