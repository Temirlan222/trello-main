import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Board } from '../interface/Board';
import type { FocusCard } from '../interface/FocusCard';

@Injectable({ providedIn: 'root' })
export class BoardsApi {
  private readonly http = inject(HttpClient);
  getBoards() {
    return this.http.get<Board[]>('/api/boards');
  }

  getFocus(boardId: number) {
    return this.http.get<FocusCard[]>(`/api/boards/${boardId}/focus`);
  }
  createBoard(name: string) {
    return this.http.post('/api/boards', { name });
  }


  createColumn(name: string, boardId: number) {
    return this.http.post('/api/tasklists', { name, boardId });
  }

  deleteBoard(boardId: number) {
    return this.http.delete(`/api/boards/${boardId}`);
  }
}
