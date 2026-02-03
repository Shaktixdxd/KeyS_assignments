package com.example.demo.controller;

import com.example.demo.model.Book;
import com.example.demo.service.BookService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookService service;

    public BookController(BookService service) {
        this.service = service;
    }

   
    @GetMapping
    public ResponseEntity<List<Book>> getAllBooks() {
        return ResponseEntity.ok(service.getAllBooks());
    }

    
    @GetMapping("/{id}")
    public ResponseEntity<Book> getBookById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getBookById(id));
    }

   
    @PostMapping
    public ResponseEntity<Book> createBook( @RequestBody Book book) {
        Book saved = service.createBook(book);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

   
    @PutMapping("/{id}")
    public ResponseEntity<Book> updateBookById(@PathVariable Long id,  @RequestBody Book book) {
        return ResponseEntity.ok(service.updateBookById(id, book));
    }

   
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBookById(@PathVariable Long id) {
        service.deleteBookById(id);
        return ResponseEntity.noContent().build();
    }

    
    @DeleteMapping
    public ResponseEntity<Void> deleteAllBooks() {
        service.deleteAllBooks();
        return ResponseEntity.noContent().build();
    }

   
    @GetMapping("/search")
    public ResponseEntity<List<Book>> findByPublishedYear(@RequestParam("year") Integer year) {
        return ResponseEntity.ok(service.findByPublishedYear(year));
    }
}
