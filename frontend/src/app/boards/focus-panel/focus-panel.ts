import { Component, input } from '@angular/core';
import type { FocusCard } from '../../interface/FocusCard';

@Component({
  selector: 'section[appFocusPanel]',
  host: { class: 'focus-panel', 'aria-labelledby': 'focus-panel-heading' },
  templateUrl: './focus-panel.html',
  styleUrl: './focus-panel.css',
})
export class FocusPanel {
  readonly cards = input.required<FocusCard[]>();

  protected focusDeadlineLabel(reason: string) {
    const deadline = reason.split('; deadline: ')[1];
    switch (deadline) {
      case 'overdue':
        return 'Срок просрочен';
      case 'in 0-2 days':
        return 'До срока не больше двух дней';
      case 'in 3-7 days':
        return 'До срока от трёх до семи дней';
      case 'later':
        return 'До срока больше недели';
      case 'none':
        return 'Срок не задан';
      default:
        return 'Нет данных о сроке';
    }
  }
}
