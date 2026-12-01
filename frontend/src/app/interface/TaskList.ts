import type { Card } from './Card';

export interface TaskList {
  id: number;
  name: string;
  cards: Card[];
  isDone: boolean;
}
