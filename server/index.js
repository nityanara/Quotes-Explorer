import express from 'express';
import cors from 'cors';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const QUOTABLE_API = 'https://api.quotable.io';

// GET /quotes - Fetch random quotes
app.get('/api/quotes', async (req, res) => {
  try {
    const { page = 1, limit = 20, tags, author } = req.query;
    let url = `${QUOTABLE_API}/quotes?page=${page}&limit=${limit}`;
    
    if (tags) url += `&tags=${tags}`;
    if (author) url += `&author=${author}`;

    const response = await axios.get(url);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching quotes:', error.message);
    res.status(500).json({ error: 'Failed to fetch quotes' });
  }
});

// GET /api/quotes/random - For Manuscript of the Day
app.get('/api/quotes/random', async (req, res) => {
  const apiKey = process.env.API_NINJAS_KEY;
  
  if (apiKey) {
    try {
      const response = await axios.get('https://api.api-ninjas.com/v2/quoteoftheday', {
        headers: { 'X-Api-Key': apiKey }
      });
      
      const data = response.data;
      console.log('API Ninjas Response:', data);

      // Normalize API Ninjas response
      // Check if it's an array or a single object
      const quoteData = Array.isArray(data) ? data[0] : data;
      
      res.json({
        content: quoteData.quote || quoteData.content,
        author: quoteData.author || 'Unknown'
      });

    } catch (error) {
      console.error('Error fetching from API Ninjas:', error.message);
      // Fallback to Quotable if API Ninjas fails or key is invalid
      try {
        const response = await axios.get(`${QUOTABLE_API}/random`);
        res.json(response.data);
      } catch (fbError) {
        res.status(500).json({ error: 'Failed to fetch quote' });
      }
    }
  } else {
    // Default fallback to Quotable API
    try {
      const response = await axios.get(`${QUOTABLE_API}/random`);
      res.json(response.data);
    } catch (error) {
      console.error('Error fetching random quote:', error.message);
      res.status(500).json({ error: 'Failed to fetch random quote' });
    }
  }
});

// GET /api/quotes/search?q= - Search quotes
app.get('/api/quotes/search', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ error: 'Query parameter q is required' });
    }
    const response = await axios.get(`${QUOTABLE_API}/search/quotes?query=${q}`);
    res.json(response.data);
  } catch (error) {
    console.error('Error searching quotes:', error.message);
    res.status(500).json({ error: 'Failed to search quotes' });
  }
});

// GET /api/quotes/ninja - Fetch quotes from API Ninjas securely
app.get('/api/quotes/ninja', async (req, res) => {
  const apiKey = process.env.API_NINJAS_KEY;
  if (!apiKey) return res.status(500).json({ error: 'Missing API Ninjas Key' });
  
  try {
    const { category, limit = 10 } = req.query;
    const params = { limit };
    if (category) {
      // Map frontend 'category' param to 'categories' param expected by v2 endpoint
      params.categories = category;
    }
    
    const response = await axios.get('https://api.api-ninjas.com/v2/quotes', {
      params,
      headers: { 'X-Api-Key': apiKey }
    });
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching from API Ninjas:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to fetch quotes from API Ninjas' });
  }
});

// GET /api/quotes/:id - Fetch single quote
app.get('/api/quotes/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const response = await axios.get(`${QUOTABLE_API}/quotes/${id}`);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching quote by ID:', error.message);
    res.status(500).json({ error: 'Failed to fetch quote' });
  }
});



app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
