import { Component } from '@angular/core';
import { BoardPage } from './boards/board-page';

@Component({
  selector: 'app-root',
  imports: [BoardPage],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
