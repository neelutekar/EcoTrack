import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL;

// Send form data, get CO2 results back
export const calculateEmissions = async (formData) => {
    const response = await axios.post(`${BASE_URL}/calculate`, formData);
    return response.data;
};

// Get AI suggestions based on results
export const getSuggestions = async (emissionData) => {
    const response = await axios.post(`${BASE_URL}/suggest`, emissionData);
    return response.data;
};

// Get 12-month forecast
export const getForecast = async (emissionData) => {
    const response = await axios.post(`${BASE_URL}/forecast`, emissionData);
    return response.data;
};

// Get user's calculation history
export const getHistory = async () => {
    const userId = localStorage.getItem('eco_user_id');
    const response = await axios.get(`${BASE_URL}/history/${userId}`);
    return response.data;
};