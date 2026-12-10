import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Book } from './Book';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class BooksService {
    private http = inject(HttpClient);

    private apiUrl = "https://localhost:52746/api/books";

    public getBooks(): Observable<Array<Book>> {
        return this.http.get<Book[]>(this.apiUrl);
    }
}
