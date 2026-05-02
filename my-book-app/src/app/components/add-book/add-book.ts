import { Component } from '@angular/core';
import { BookService } from '../../services/book';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-add-book',
  imports: [FormsModule],
  templateUrl: './add-book.html',
  styleUrl: './add-book.css',
})
export class AddBook {

  book = {
    name: '',
    description: '',
  };

  constructor(private bookService: BookService) { }

  addBook() {
    this.bookService.addBook(this.book).subscribe({
      next: () => {
        alert('Book added successfully!');
        this.book = { name: '', description: '' };

        this.bookService.triggerRefresh();
      },
      error: () => {
        alert('Failed to add book. Please try again.');
      }
    });
  }
}
