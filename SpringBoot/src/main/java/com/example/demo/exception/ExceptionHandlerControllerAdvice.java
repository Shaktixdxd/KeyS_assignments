package com.example.demo.exception;

import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.server.ResponseStatusException;
import com.example.demo.service.BookService;
@ControllerAdvice
public class ExceptionHandlerControllerAdvice {

    // Handles explicit ResponseStatusException from controllers/services
    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<ExceptionResponse> handleResponseStatusException(
            ResponseStatusException ex, WebRequest request) {

        ExceptionResponse response = new ExceptionResponse();
        response.setErrorMessage(messageOrDefault(ex.getReason(), ex.getMessage()));
        response.callerURL(request.getDescription(false).replace("uri=", ""));

        return new ResponseEntity<>(response, ex.getStatus());
    }

    // Handles delete-by-id when the entity doesn't exist (Spring Data JPA)
    @ExceptionHandler(EmptyResultDataAccessException.class)
    public ResponseEntity<ExceptionResponse> handleEmptyResult(EmptyResultDataAccessException ex, WebRequest request) {
        ExceptionResponse response = new ExceptionResponse();
        response.setErrorMessage("Resource not found");
        response.callerURL(request.getDescription(false).replace("uri=", ""));
        return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
    }

    // Catch-all for unhandled exceptions -> 500
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ExceptionResponse> handleAll(Exception ex, WebRequest request) {
        ExceptionResponse response = new ExceptionResponse();
        response.setErrorMessage("Internal server error");
        response.callerURL(request.getDescription(false).replace("uri=", ""));
        return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
    }

    private String messageOrDefault(String preferred, String fallback) {
        if (StringUtils.hasText(preferred)) return preferred;
        return StringUtils.hasText(fallback) ? fallback : "Unexpected error";
    }
}