import api from './api';

export const bookingService = {
    createBooking: async (bookingData) => {
        const response = await api.post('/bookings', bookingData);
        return response.data;
    },

    getUserBookings: async () => {
        const response = await api.get('/bookings/my-bookings');
        return response.data;
    },

    cancelBooking: async (id) => {
        const response = await api.delete(`/bookings/${id}`);
        return response.data;
    },

    getAllBookings: async () => {
        const response = await api.get('/bookings/all');
        return response.data;
    },
};
