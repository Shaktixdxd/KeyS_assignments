package com.example.demo.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingDTO {
    private Long id;
    
    @NotNull(message = "Flight ID is required")
    private Long flightId;
    
    private Long userId;
    
    @NotNull(message = "Number of seats is required")
    @Positive(message = "Number of seats must be positive")
    private Integer numberOfSeats;
    
    private LocalDateTime bookingTime;
    private String status;
    private Double totalPrice;
    
    // For response
    private String flightNumber;
    private String origin;
    private String destination;
}
