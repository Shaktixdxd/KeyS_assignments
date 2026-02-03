import { useState, useEffect } from 'react';
import { flightService } from '../services/flightService';
import { bookingService } from '../services/bookingService';
import Navbar from '../components/Navbar';
import './Dashboard.css';

const AdminDashboard = () => {
    const [flights, setFlights] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('flights');
    const [showModal, setShowModal] = useState(false);
    const [editingFlight, setEditingFlight] = useState(null);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [flightForm, setFlightForm] = useState({
        flightNumber: '',
        airline: '',
        origin: '',
        destination: '',
        departureTime: '',
        arrivalTime: '',
        price: '',
        availableSeats: ''
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            const [flightsData, bookingsData] = await Promise.all([
                flightService.getAllFlights(),
                bookingService.getAllBookings()
            ]);
            setFlights(flightsData);
            setBookings(bookingsData);
        } catch (err) {
            setError('Failed to load data');
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setFlightForm({
            flightNumber: '',
            airline: '',
            origin: '',
            destination: '',
            departureTime: '',
            arrivalTime: '',
            price: '',
            availableSeats: ''
        });
        setEditingFlight(null);
    };

    const handleAddFlight = () => {
        resetForm();
        setShowModal(true);
    };

    const handleEditFlight = (flight) => {
        setEditingFlight(flight);
        setFlightForm({
            flightNumber: flight.flightNumber,
            airline: flight.airline,
            origin: flight.origin,
            destination: flight.destination,
            departureTime: flight.departureTime.slice(0, 16),
            arrivalTime: flight.arrivalTime.slice(0, 16),
            price: flight.price,
            availableSeats: flight.availableSeats
        });
        setShowModal(true);
    };

    const handleFormChange = (e) => {
        setFlightForm({
            ...flightForm,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmitFlight = async (e) => {
        e.preventDefault();
        try {
            setError('');
            if (editingFlight) {
                await flightService.updateFlight(editingFlight.id, flightForm);
                setSuccess('Flight updated successfully');
            } else {
                await flightService.createFlight(flightForm);
                setSuccess('Flight created successfully');
            }
            setShowModal(false);
            resetForm();
            loadData();
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError(err.response?.data || 'Operation failed');
        }
    };

    const handleDeleteFlight = async (id) => {
        if (!confirm('Are you sure you want to delete this flight?')) return;

        try {
            await flightService.deleteFlight(id);
            setSuccess('Flight deleted successfully');
            loadData();
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError('Failed to delete flight');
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
                    <h1>Admin Dashboard</h1>

                    {error && <div className="alert alert-error">{error}</div>}
                    {success && <div className="alert alert-success">{success}</div>}

                    <div className="tabs">
                        <button
                            className={`tab ${activeTab === 'flights' ? 'active' : ''}`}
                            onClick={() => setActiveTab('flights')}
                        >
                            Manage Flights ({flights.length})
                        </button>
                        <button
                            className={`tab ${activeTab === 'bookings' ? 'active' : ''}`}
                            onClick={() => setActiveTab('bookings')}
                        >
                            All Bookings ({bookings.length})
                        </button>
                    </div>

                    {activeTab === 'flights' && (
                        <>
                            <button className="btn btn-primary mb-3" onClick={handleAddFlight}>
                                + Add New Flight
                            </button>

                            <div className="admin-table">
                                {flights.length === 0 ? (
                                    <p className="text-center text-sm">No flights yet</p>
                                ) : (
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Flight #</th>
                                                <th>Airline</th>
                                                <th>Route</th>
                                                <th>Departure</th>
                                                <th>Price</th>
                                                <th>Seats</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {flights.map(flight => (
                                                <tr key={flight.id}>
                                                    <td><strong>{flight.flightNumber}</strong></td>
                                                    <td>{flight.airline}</td>
                                                    <td>{flight.origin} → {flight.destination}</td>
                                                    <td>{new Date(flight.departureTime).toLocaleDateString()}</td>
                                                    <td>${flight.price}</td>
                                                    <td>{flight.availableSeats}</td>
                                                    <td>
                                                        <div className="action-buttons">
                                                            <button
                                                                className="btn btn-outline btn-sm"
                                                                onClick={() => handleEditFlight(flight)}
                                                            >
                                                                Edit
                                                            </button>
                                                            <button
                                                                className="btn btn-danger btn-sm"
                                                                onClick={() => handleDeleteFlight(flight.id)}
                                                            >
                                                                Delete
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>
                        </>
                    )}

                    {activeTab === 'bookings' && (
                        <div className="admin-table">
                            {bookings.length === 0 ? (
                                <p className="text-center text-sm">No bookings yet</p>
                            ) : (
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Booking ID</th>
                                            <th>Flight</th>
                                            <th>Route</th>
                                            <th>Seats</th>
                                            <th>Total</th>
                                            <th>Date</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {bookings.map(booking => (
                                            <tr key={booking.id}>
                                                <td>#{booking.id}</td>
                                                <td><strong>{booking.flightNumber}</strong></td>
                                                <td>{booking.origin} → {booking.destination}</td>
                                                <td>{booking.numberOfSeats}</td>
                                                <td>${booking.totalPrice}</td>
                                                <td>{new Date(booking.bookingTime).toLocaleDateString()}</td>
                                                <td>
                                                    <span className={`status-badge status-${booking.status.toLowerCase()}`}>
                                                        {booking.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Flight Form Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => { setShowModal(false); resetForm(); }}>
                    <div className="modal-content card modal-large" onClick={(e) => e.stopPropagation()}>
                        <h3>{editingFlight ? 'Edit Flight' : 'Add New Flight'}</h3>
                        <form onSubmit={handleSubmitFlight}>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label htmlFor="flightNumber">Flight Number</label>
                                    <input
                                        type="text"
                                        id="flightNumber"
                                        name="flightNumber"
                                        value={flightForm.flightNumber}
                                        onChange={handleFormChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="airline">Airline</label>
                                    <input
                                        type="text"
                                        id="airline"
                                        name="airline"
                                        value={flightForm.airline}
                                        onChange={handleFormChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="origin">Origin</label>
                                    <input
                                        type="text"
                                        id="origin"
                                        name="origin"
                                        value={flightForm.origin}
                                        onChange={handleFormChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="destination">Destination</label>
                                    <input
                                        type="text"
                                        id="destination"
                                        name="destination"
                                        value={flightForm.destination}
                                        onChange={handleFormChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="departureTime">Departure Time</label>
                                    <input
                                        type="datetime-local"
                                        id="departureTime"
                                        name="departureTime"
                                        value={flightForm.departureTime}
                                        onChange={handleFormChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="arrivalTime">Arrival Time</label>
                                    <input
                                        type="datetime-local"
                                        id="arrivalTime"
                                        name="arrivalTime"
                                        value={flightForm.arrivalTime}
                                        onChange={handleFormChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="price">Price ($)</label>
                                    <input
                                        type="number"
                                        id="price"
                                        name="price"
                                        value={flightForm.price}
                                        onChange={handleFormChange}
                                        required
                                        min="0"
                                        step="0.01"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="availableSeats">Available Seats</label>
                                    <input
                                        type="number"
                                        id="availableSeats"
                                        name="availableSeats"
                                        value={flightForm.availableSeats}
                                        onChange={handleFormChange}
                                        required
                                        min="0"
                                    />
                                </div>
                            </div>
                            <div className="modal-actions">
                                <button
                                    type="button"
                                    className="btn btn-outline"
                                    onClick={() => { setShowModal(false); resetForm(); }}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    {editingFlight ? 'Update Flight' : 'Create Flight'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default AdminDashboard;
