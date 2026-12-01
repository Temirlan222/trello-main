import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CardsApi {
  private readonly http = inject(HttpClient);

  create(title: string, taskListId: number) {
    return this.http.post('/api/cards', { title, taskListId });
  }
  move(cardId: number, taskListId: number) {
    return this.http.patch(`/api/cards/${cardId}/move`, { taskListId });
  }


  updateTitle(cardId: number, title: string) {
    return this.http.patch(`/api/cards/${cardId}/title`, { title });
  }
  updateDescription(cardId: number, description: string) {
    return this.http.patch(`/api/cards/${cardId}/description`, { description });
  }
  updateDueDate(cardId: number, dueDate: string | null) {
    return this.http.patch(`/api/cards/${cardId}/due-date`, { dueDate });
  }
  updatePriority(cardId: number, priority: string) {
    return this.http.patch(`/api/cards/${cardId}/priority`, { priority });
  }



  delete(cardId: number) {
    return this.http.delete(`/api/cards/${cardId}`);
  }
}
