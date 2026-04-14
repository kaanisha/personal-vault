import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Add a transaction
export const addTransaction = (data) => api.post("/transactions", data);

// Get all transactions for a user
export const getTransactions = (userId) => api.get(`/transactions/${userId}`);

// Delete a transaction
export const deleteTransaction = (id) => api.delete(`/transactions/${id}`);

// Update a transaction
export const updateTransaction = (id, data) => api.put(`/transactions/${id}`, data);

export default api;
