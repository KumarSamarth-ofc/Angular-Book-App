import { Component, OnInit } from '@angular/core';
import { BookService, Book } from '../../services/book';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList implements OnInit {
  books: Book[] = [];

  constructor(private bookService: BookService) {}

  ngOnInit() {
    this.loadBooks();

    // 🔥 Listen for refresh
    this.bookService.getRefresh().subscribe(() => {
      this.loadBooks();
    });
  }

  loadBooks() {
    this.bookService.getBooks().subscribe((data) => {
      this.books = data;
    });
  }
}
