package com.example.demo.service;

import com.example.demo.model.Book;
import com.example.demo.repository.BookRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

/**
 * ONE FILE containing both:
 * 1. BookService interface
 * 2. BookServiceImpl implementation
 */

// ==========================
//  SERVICE INTERFACE
// ==========================
public interface BookService {
    List<Book> getAllBooks();
    Book getBookById(Long id);
    Book createBook(Book book);
    Book updateBookById(Long id, Book book);
    void deleteBookById(Long id);
    void deleteAllBooks();
    List<Book> findByPublishedYear(Integer year);
}

// ==========================
//  SERVICE IMPLEMENTATION
// ==========================
@Service
@Transactional
class BookServiceImpl implements BookService {

    private final BookRepository repo;

    public BookServiceImpl(BookRepository repo) {
        this.repo = repo;
    }

    @Override
    public List<Book> getAllBooks() {
        return repo.findAll();
    }

    @Override
    public Book getBookById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Book not found with id " + id));
    }

    @Override
    public Book createBook(Book book) {
        return repo.save(book);
    }

    @Override
    public Book updateBookById(Long id, Book book) {
        Book existing = repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Book not found with id " + id));

        existing.setTitle(book.getTitle());
        existing.setDescription(book.getDescription());
        existing.setPublishedYear(book.getPublishedYear());
        existing.setPublished(book.getPublished());

        return repo.save(existing);
    }

    @Override
    public void deleteBookById(Long id) {
        if (!repo.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Book not found with id " + id);
        }
        repo.deleteById(id);
    }

    @Override
    public void deleteAllBooks() {
        repo.deleteAll();
    }

    @Override
    public List<Book> findByPublishedYear(Integer year) {
        List<Book> list = repo.findByPublishedYear(year);
        if (list == null || list.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "No books found for year " + year);
        }
        return list;
    }
}