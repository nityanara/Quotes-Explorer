import axios from 'axios';

const API_BASE_URL = 'https://quotes-explorer.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const quoteService = {
  getQuotes: (params) => api.get('/quotes', { params }),
  getRandomQuote: () => api.get('/quotes/random'),
  searchQuotes: (query) => api.get(`/quotes/search?q=${query}`),
  getQuoteById: (id) => api.get(`/quotes/${id}`),
  getNinjaQuotes: (category = '', limit = 10) => {
    return api.get('/quotes/ninja', {
      params: { category, limit }
    });
  }
};
