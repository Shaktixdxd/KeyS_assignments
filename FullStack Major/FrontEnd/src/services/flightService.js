import api from './api';

export const flightService = {
    getAllFlights: async () => {
        const response = await api.get('/flights/all');
        return response.data;
    },

    getFlightById: async (id) => {
        const response = await api.get(`/flights/${id}`);
        return response.data;
    },

    searchFlights: async (origin, destination) => {
        const response = await api.get('/flights/search', {
            params: { origin, destination },
        });
        return response.data;
    },

    createFlight: async (flightData) => {
        const response = await api.post('/flights', flightData);
        return response.data;
    },

    updateFlight: async (id, flightData) => {
        const response = await api.put(`/flights/${id}`, flightData);
        return response.data;
    },

    deleteFlight: async (id) => {
        const response = await api.delete(`/flights/${id}`);
        return response.data;
    },
};
