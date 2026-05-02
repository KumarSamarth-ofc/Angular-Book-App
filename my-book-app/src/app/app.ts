import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AddBook } from './components/add-book/add-book';
import { BookList } from './components/book-list/book-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,AddBook,BookList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-book-app');
}
