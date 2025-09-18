import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api'; // Adjust the base URL as needed

export const submitApplication = async (applicationData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/applications`, applicationData);
        return response.data;
    } catch (error) {
        console.error('Error submitting application:', error);
        throw error;
    }
};

export const fetchVisualizations = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/visualizations`);
        return response.data;
    } catch (error) {
        console.error('Error fetching visualizations:', error);
        throw error;
    }
};

export const fetchStatistics = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/statistics`);
        return response.data;
    } catch (error) {
        console.error('Error fetching statistics:', error);
        throw error;
    }
};