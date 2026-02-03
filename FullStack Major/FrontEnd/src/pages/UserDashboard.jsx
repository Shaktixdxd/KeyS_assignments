import { useState, useEffect } from 'react';
import { flightService } from '../services/flightService';
import { bookingService } from '../services/bookingService';
import Navbar from '../components/Navbar';
import './Dashboard.css';

const UserDashboard = () => {
    const [flights, setFlights] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedFlight, setSelectedFlight] = useState(null);
    const [numberOfSeats, setNumberOfSeats] = useState(1);
    const [activeTab, setActiveTab] = useState('flights'); // 'flights' or 'bookings'
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            const [flightsData, bookingsData] = await Promise.all([
                flightService.getAllFlights(),
                bookingService.getUserBookings()
            ]);
            setFlights(flightsData);
            setBookings(bookingsData);
        } catch (err) {
            setError('Failed to load data');
        } finally {
            setLoading(false);
        }
    };

    const handleBookFlight = async (flight) => {
        setSelectedFlight(flight);
        setNumberOfSeats(1);
        setError('');
    };

    const confirmBooking = async () => {
        try {
            setError('');
            await bookingService.createBooking({
                flightId: selectedFlight.id,
                numberOfSeats: numberOfSeats
            });
            setSuccess('Booking successful!');
            setSelectedFlight(null);
            loadData();
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError(err.response?.data || 'Booking failed');
        }
    };

    const handleCancelBooking = async (bookingId) => {
        if (!confirm('Are you sure you want to cancel this booking?')) return;

        try {
            await bookingService.cancelBooking(bookingId);
            setSuccess('Booking cancelled successfully');
            loadData();
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError(err.response?.data || 'Failed to cancel booking');
        }
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="container" style={{ padding: '2rem', textAlign: 'center' }}>
                    <p>Loading...</p>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className="dashboard-container">
                <div className="container">
                    <h1>Welcome to Flight Manager</h1>

                    {error && <div className="alert alert-error">{error}</div>}
                    {success && <div className="alert alert-success">{success}</div>}

                    <div className="tabs">
                        <button
                            className={`tab ${activeTab === 'flights' ? 'active' : ''}`}
                            onClick={() => setActiveTab('flights')}
                        >
                            Available Flights
                        </button>
                        <button
                            className={`tab ${activeTab === 'bookings' ? 'active' : ''}`}
                            onClick={() => setActiveTab('bookings')}
                        >
                            My Bookings ({bookings.length})
                        </button>
                    </div>

                    {activeTab === 'flights' && (
                        <div className="flights-grid grid grid-cols-1">
                            {flights.length === 0 ? (
                                <p className="text-center text-sm">No flights available</p>
                            ) : (
                                flights.map(flight => (
                                    <div key={flight.id} className="flight-card card">
                                        <div className="flight-header">
                                            <div>
                                                <h3>{flight.flightNumber}</h3>
                                                <p className="text-sm" style={{ color: 'var(--color-gray-600)' }}>
                                                    {flight.airline}
                                                </p>
                                            </div>
                                            <div className="flight-price">
                                                ${flight.price}
                                            </div>
                                        </div>
                                        <div className="flight-route">
                                            <div className="route-item">
                                                <span className="route-label">From</span>
                                                <span className="route-city">{flight.origin}</span>
                                            </div>
                                            <div className="route-arrow">→</div>
                                            <div className="route-item">
                                                <span className="route-label">To</span>
                                                <span className="route-city">{flight.destination}</span>
                                            </div>
                                        </div>
                                        <div className="flight-details">
                                            <div>
                                                <span className="detail-label">Departure:</span> {new Date(flight.departureTime).toLocaleString()}
                                            </div>
                                            <div>
                                                <span className="detail-label">Available Seats:</span> {flight.availableSeats}
                                            </div>
                                        </div>
                                        <button
                                            className="btn btn-primary w-full mt-2"
                                            onClick={() => handleBookFlight(flight)}
                                            disabled={flight.availableSeats === 0}
                                        >
                                            {flight.availableSeats === 0 ? 'Sold Out' : 'Book Flight'}
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                    )}

                    {activeTab === 'bookings' && (
                        <div className="bookings-list">
                            {bookings.length === 0 ? (
                                <p className="text-center text-sm">No bookings yet</p>
                            ) : (
                                bookings.map(booking => (
                                    <div key={booking.id} className="booking-card card">
                                        <div className="booking-header">
                                            <div>
                                                <h4>{booking.flightNumber}</h4>
                                                <p className="text-sm">{booking.origin} → {booking.destination}</p>
                                            </div>
                                            <span className={`status-badge status-${booking.status.toLowerCase()}`}>
                                                {booking.status}
                                            </span>
                                        </div>
                                        <div className="booking-details">
                                            <div><strong>Seats:</strong> {booking.numberOfSeats}</div>
                                            <div><strong>Total:</strong> ${booking.totalPrice}</div>
                                            <div><strong>Booked:</strong> {new Date(booking.bookingTime).toLocaleDateString()}</div>
                                        </div>
                                        {booking.status === 'CONFIRMED' && (
                                            <button
                                                className="btn btn-danger btn-sm mt-2"
                                                onClick={() => handleCancelBooking(booking.id)}
                                            >
                                                Cancel Booking
                                            </button>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Booking Modal */}
            {selectedFlight && (
                <div className="modal-overlay" onClick={() => setSelectedFlight(null)}>
                    <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
                        <h3>Book Flight</h3>
                        <div className="modal-body">
                            <p><strong>Flight:</strong> {selectedFlight.flightNumber}</p>
                            <p><strong>Route:</strong> {selectedFlight.origin} → {selectedFlight.destination}</p>
                            <p><strong>Price per seat:</strong> ${selectedFlight.price}</p>

                            <div className="form-group">
                                <label htmlFor="seats">Number of Seats</label>
                                <input
                                    type="number"
                                    id="seats"
                                    min="1"
                                    max={selectedFlight.availableSeats}
                                    value={numberOfSeats}
                                    onChange={(e) => setNumberOfSeats(parseInt(e.target.value))}
                                />
                            </div>

                            <p><strong>Total Price:</strong> ${selectedFlight.price * numberOfSeats}</p>
                        </div>
                        <div className="modal-actions">
                            <button className="btn btn-outline" onClick={() => setSelectedFlight(null)}>
                                Cancel
                            </button>
                            <button className="btn btn-primary" onClick={confirmBooking}>
                                Confirm Booking
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default UserDashboard;
