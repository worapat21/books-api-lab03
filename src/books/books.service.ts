import { Injectable, NotFoundException } from '@nestjs/common';
import type {
  CreateBookDto,
  UpdateBookDto,
} from './schemas/book.schema.js';

export interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  price: number;
  year: number;
}

@Injectable()
export class BooksService {
  private books: Book[] = [
    { id: 1, title: 'Clean Code', author: 'Robert C. Martin', category: 'programming', price: 450, year: 2551 },
    { id: 2, title: 'Computer Networking', author: 'James Kurose', category: 'network', price: 520, year: 2555 },
    { id: 3, title: 'Database System Concepts', author: 'Avi Silberschatz', category: 'database', price: 600, year: 2560 },
    { id: 4, title: 'Operating System Concepts', author: 'Abraham Silberschatz', category: 'system', price: 550, year: 2558 },
    { id: 5, title: 'Digital Logic Design', author: 'Morris Mano', category: 'hardware', price: 400, year: 2556 },
    { id: 6, title: 'Applied Cryptography', author: 'Bruce Schneier', category: 'security', price: 480, year: 2552 },
    { id: 7, title: 'Artificial Intelligence: A Modern Approach', author: 'Stuart Russell', category: 'ai', price: 750, year: 2563 },
    { id: 8, title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', category: 'database', price: 690, year: 2560 },
    { id: 9, title: 'Refactoring', author: 'Martin Fowler', category: 'programming', price: 490, year: 2561 },
    { id: 10, title: 'Computer Organization and Design', author: 'David A. Patterson', category: 'hardware', price: 530, year: 2559 },
  ];

  private nextId = 11;

  findAll(category?: string, page = 1, limit = 10) {
    const filtered = category
      ? this.books.filter((b) => b.category === category)
      : this.books;

    const total = filtered.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const start = (page - 1) * limit;
    const data = filtered.slice(start, start + limit);

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages,
      },
    };
  }

  search(q: string) {
    const keyword = q.toLowerCase();
    return this.books.filter(
      (b) =>
        b.title.toLowerCase().includes(keyword) ||
        b.author.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number) {
    const book = this.books.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
    }
    return book;
  }

  create(dto: CreateBookDto) {
    const newBook: Book = {
      id: this.nextId++,
      ...dto,
    };
    this.books.push(newBook);
    return newBook;
  }

  update(id: number, dto: UpdateBookDto) {
    const book = this.findOne(id);
    Object.assign(book, dto);
    return book;
  }

  remove(id: number): void {
    const index = this.books.findIndex((b) => b.id === id);
    if (index === -1) {
      throw new NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
    }
    this.books.splice(index, 1);
  }
}