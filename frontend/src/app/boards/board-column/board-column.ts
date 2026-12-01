import { Component, input, output } from '@angular/core';
import type { TaskList } from '../../interface/TaskList';

@Component({
  selector: 'section[appBoardColumn]',
  host: { class: 'task-list' },
  templateUrl: './board-column.html',
  styleUrl: './board-column.css',
})
export class BoardColumn {
  readonly column = input.required<TaskList>();
  readonly creatingCard = input.required<boolean>();
  readonly createError = input.required<boolean>();

  readonly cardCreated = output<string>();
  readonly creationStarted = output<void>();
  readonly creationCancelled = output<void>();
}
