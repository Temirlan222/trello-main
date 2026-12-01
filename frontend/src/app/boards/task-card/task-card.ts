import { Component, computed, input, output } from '@angular/core';
import type { Card } from '../../interface/Card';
import type { TaskList } from '../../interface/TaskList';

@Component({
  selector: 'article[appTaskCard]',
  host: {
    class: 'task-card',
    '[class.high-priority]': 'card().priority === "HIGH"',
    '[class.medium-priority]': 'card().priority === "MEDIUM"',
    '[class.low-priority]': 'card().priority === "LOW"',
  },
  templateUrl: './task-card.html',
  styleUrl: './task-card.css',
})
export class TaskCard {
  readonly card = input.required<Card>();
  readonly columnId = input.required<number>();
  readonly columns = input.required<TaskList[]>();
  readonly opened = input.required<boolean>();
  readonly editingDescription = input.required<boolean>();
  readonly descriptionError = input.required<boolean>();
  readonly moveError = input.required<boolean>();
  readonly actionError = input.required<string>();

  readonly toggled = output<void>();
  readonly descriptionEditStarted = output<void>();
  readonly descriptionEditCancelled = output<void>();
  readonly descriptionSaved = output<string>();
  readonly titleSaved = output<string>();
  readonly dateSaved = output<string>();
  readonly prioritySaved = output<string>();
  readonly moveRequested = output<string>();
  readonly deletionRequested = output<void>();

  protected readonly moveTargets = computed(() =>
    this.columns().filter((column) => column.id !== this.columnId()),
  );
}
