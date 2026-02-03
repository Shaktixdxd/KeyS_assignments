package com.example.demo.exception;

// POJO class sent as response by the ControllerAdvice.
public class ExceptionResponse {

    private String errorMessage;
    private String requestedURI;

    public String getErrorMessage() {
        return errorMessage;
    }

    public void setErrorMessage(final String errorMessage) {
        this.errorMessage = errorMessage;
    }

    public String getRequestedURI() {
        return requestedURI;
    }

    // Optional: rename to setRequestedURI for clarity
    public void callerURL(final String requestedURI) {
        this.requestedURI = requestedURI;
    }
}