import { Component, input, output, signal } from '@angular/core';
import type { Board } from '../../interface/Board';

@Component({
  selector: 'aside[appBoardSidebar]',
  host: { class: 'board-sidebar', 'aria-label': 'Доски' },
  templateUrl: './board-sidebar.html',
  styleUrl: './board-sidebar.css',
})
export class BoardSidebar {
  readonly boards = input.required<Board[]>();
  readonly openedBoardId = input.required<number | null>();
  readonly isLoading = input.required<boolean>();
  readonly loadError = input.required<boolean>();
  readonly boardDeleteErrorId = input.required<number | null>();
  readonly creatingBoard = input.required<boolean>();
  readonly boardCreateError = input.required<boolean>();

  readonly boardSelected = output<number>();
  readonly boardDeleted = output<number>();
  readonly boardCreated = output<string>();
  readonly creationStarted = output<void>();
  readonly creationCancelled = output<void>();

  protected readonly boardActionsId = signal<number | null>(null);

  protected toggleBoardActions(boardId: number) {
    this.boardActionsId.update((currentId) => (currentId === boardId ? null : boardId));
  }

  protected requestDelete(boardId: number) {
    this.boardActionsId.set(null);
    this.boardDeleted.emit(boardId);
  }
}
