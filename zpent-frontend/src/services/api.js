import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

// Get all categories
export const getCategories = async () => {
    const response = await axios.get(`${API_BASE_URL}/categories`);
    return response.data;
};

// Get categories by type (income/expense)
export const getCategoriesByType = async (type) => {
    const response = await axios.get(`${API_BASE_URL}/categories/type/${type}`);
    return response.data;
};

// Get all transactions for a user
export const getTransactionsByUser = async (userId) => {
    const response = await axios.get(`${API_BASE_URL}/transactions/user/${userId}`);
    return response.data;
};

// Create a new transaction
export const createTransaction = async (transaction) => {
    const response = await axios.post(`${API_BASE_URL}/transactions`, transaction);
    return response.data;
};

// Delete a transaction
export const deleteTransaction = async (id) => {
    const response = await axios.delete(`${API_BASE_URL}/transactions/${id}`);
    return response.data;
};

// Get transactions by type
export const getTransactionsByType = async (userId, type) => {
    const response = await axios.get(`${API_BASE_URL}/transactions/user/${userId}/type/${type}`);
    return response.data;
};
