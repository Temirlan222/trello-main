import { Component, inject, signal } from '@angular/core';
import type { Board } from '../interface/Board';
import type { FocusCard } from '../interface/FocusCard';
import { BoardColumn } from './board-column/board-column';
import { BoardSidebar } from './board-sidebar/board-sidebar';
import { BoardsApi } from './boards-api';
import { CardsApi } from './cards-api';
import { FocusPanel } from './focus-panel/focus-panel';
import { TaskCard } from './task-card/task-card';

@Component({
  selector: 'app-board-page',
  imports: [BoardSidebar, FocusPanel, BoardColumn, TaskCard],
  templateUrl: './board-page.html',
  styleUrl: './board-page.css',
})
export class BoardPage {
  private readonly boardsApi = inject(BoardsApi);
  private readonly cardsApi = inject(CardsApi);
  loadError = signal(false);
  isLoading = signal(true);

  focusCards = signal<FocusCard[]>([]);
  focusedBoardId = signal<number | null>(null);
  focusErrorBoardId = signal<number | null>(null);
  focusLoadingBoardId = signal<number | null>(null);

  loadFocus(boardId: number) {
    if (this.focusLoadingBoardId() !== null) {
      return;
    }

    if (this.focusedBoardId() === boardId) {
      this.focusedBoardId.set(null);
      return;
    }

    this.focusErrorBoardId.set(null);
    this.focusLoadingBoardId.set(boardId);

    this.boardsApi.getFocus(boardId).subscribe({
      next: (cards) => {
        this.focusCards.set(cards);
        this.focusedBoardId.set(boardId);
        this.focusLoadingBoardId.set(null);
      },
      error: () => {
        this.focusCards.set([]);
        this.focusedBoardId.set(null);
        this.focusErrorBoardId.set(boardId);
        this.focusLoadingBoardId.set(null);
      },
    });
  }

  boards = signal<Board[]>([]);
  ngOnInit() {
    this.loadBoards();
  }

  private loadBoards() {
    this.boardsApi.getBoards().subscribe({
      next: (serverBoards) => {
        this.boards.set(serverBoards);
        this.loadError.set(false);
        this.isLoading.set(false);
      },
      error: () => {
        this.loadError.set(true);
        this.isLoading.set(false);
      },
    });
  }

  openedBoardId: number | null = null;
  boardDeleteErrorId = signal<number | null>(null);

  toggleBoard(id: number) {
    if (this.openedBoardId === id) {
      this.openedBoardId = null;
    } else {
      this.openedBoardId = id;
    }
  }

  openedCardId: number | null = null;
  editingDescriptionCardId: number | null = null;
  descriptionErrorCardId = signal<number | null>(null);

  toggleCard(id: number) {
    if (this.openedCardId === id) {
      this.openedCardId = null;
    } else {
      this.openedCardId = id;
    }
  }
  startEditingDescription(cardId: number) {
    this.editingDescriptionCardId = cardId;
    this.descriptionErrorCardId.set(null);
  }

  cancelEditingDescription() {
    this.editingDescriptionCardId = null;
    this.descriptionErrorCardId.set(null);
  }

  creatingCardListId = signal<number | null>(null);
  creatingBoard = signal(false);
  creatingColumnBoardId = signal<number | null>(null);
  cardCreateErrorListId = signal<number | null>(null);
  boardCreateError = signal(false);
  columnCreateErrorBoardId = signal<number | null>(null);
  cardActionError = signal<{ cardId: number | null; message: string }>({
    cardId: null,
    message: '',
  });
  addCard(cardTitle: string, listId: number) {
    this.cardCreateErrorListId.set(null);
    const title = cardTitle.trim();
    if (title === '') {
      return;
    }

    this.cardsApi.create(title, listId).subscribe({
      next: () => {
        if (this.creatingCardListId() === listId) {
          this.creatingCardListId.set(null);
        }
        this.loadBoards();
      },
      error: () => this.cardCreateErrorListId.set(listId),
    });
  }

  addBoard(boardName: string) {
    this.boardCreateError.set(false);
    const name = boardName.trim();
    if (name === '') {
      return;
    }

    this.boardsApi.createBoard(name).subscribe({
      next: () => {
        this.creatingBoard.set(false);
        this.loadBoards();
      },
      error: () => this.boardCreateError.set(true),
    });
  }

  addCol(colName: string, boardId: number) {
    this.columnCreateErrorBoardId.set(null);
    const name = colName.trim();
    if (name === '') {
      return;
    }

    this.boardsApi.createColumn(name, boardId).subscribe({
      next: () => {
        if (this.creatingColumnBoardId() === boardId) {
          this.creatingColumnBoardId.set(null);
        }
        this.loadBoards();
      },
      error: () => this.columnCreateErrorBoardId.set(boardId),
    });
  }

  moveErrorCardId = signal<number | null>(null);

  moveCard(cardId: number, targetListId: string) {
    this.moveErrorCardId.set(null);
    this.cardsApi.move(cardId, Number(targetListId)).subscribe({
      next: () => this.loadBoards(),
      error: () => this.moveErrorCardId.set(cardId),
    });
  }

  changeCardTitle(cardId: number, cardName: string) {
    const title = cardName.trim();
    if (title === '') {
      this.cardActionError.set({ cardId, message: 'Введи название карточки.' });
      return;
    }
    this.cardActionError.set({ cardId: null, message: '' });
    this.cardsApi.updateTitle(cardId, title).subscribe({
      next: () => this.loadBoards(),
      error: () => this.cardActionError.set({ cardId, message: 'Не удалось изменить название.' }),
    });
  }

  changeCardDesc(cardId: number, cardDesc: string) {
    this.descriptionErrorCardId.set(null);
    this.cardsApi.updateDescription(cardId, cardDesc).subscribe({
      next: () => {
        if (this.editingDescriptionCardId === cardId) {
          this.editingDescriptionCardId = null;
        }
        this.loadBoards();
      },
      error: () => this.descriptionErrorCardId.set(cardId),
    });
  }

  changeDate(cardId: number, cardDate: string) {
    this.cardActionError.set({ cardId: null, message: '' });
    this.cardsApi.updateDueDate(cardId, cardDate || null).subscribe({
      next: () => this.loadBoards(),
      error: () => this.cardActionError.set({ cardId, message: 'Не удалось изменить срок.' }),
    });
  }

  changePriority(cardId: number, priority: string) {
    this.cardActionError.set({ cardId: null, message: '' });
    this.cardsApi.updatePriority(cardId, priority).subscribe({
      next: () => this.loadBoards(),
      error: () => this.cardActionError.set({ cardId, message: 'Не удалось изменить приоритет.' }),
    });
  }

  deleteCard(cardId: number) {
    if (!window.confirm('Удалить карточку?')) {
      return;
    }
    this.cardActionError.set({ cardId: null, message: '' });
    this.cardsApi.delete(cardId).subscribe({
      next: () => this.loadBoards(),
      error: () => this.cardActionError.set({ cardId, message: 'Не удалось удалить карточку.' }),
    });
  }

  deleteBoard(boardId: number) {
    if (!window.confirm('Удалить доску?')) {
      return;
    }
    this.boardDeleteErrorId.set(null);
    this.boardsApi.deleteBoard(boardId).subscribe({
      next: () => {
        if (this.openedBoardId === boardId) {
          this.openedBoardId = null;
        }
        this.loadBoards();
      },
      error: () => this.boardDeleteErrorId.set(boardId),
    });
  }
}
