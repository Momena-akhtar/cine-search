const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const SOLR_URL = 'http://localhost:8983/solr/movies';

// Helper for Solr Search
async function searchMovies({ query, filters, sort, page = 1, rows = 20 }) {
  const start = (page - 1) * rows;
  let solrQuery = `q=${encodeURIComponent(query || '*:*')}`;
  
  // Add filters (fq)
  const fq = [];
  if (filters.genre && filters.genre.length > 0) {
    const genreFilter = filters.genre.map(g => `genre:"${g}"`).join(' OR ');
    fq.push(`(${genreFilter})`);
  }
  if (filters.rating) {
    fq.push(`rating:[${filters.rating} TO *]`);
  }
  if (filters.yearStart && filters.yearEnd) {
    fq.push(`release_year:[${filters.yearStart} TO ${filters.yearEnd}]`);
  }
  
  if (fq.length > 0) {
    solrQuery += `&fq=${fq.map(f => encodeURIComponent(f)).join('&fq=')}`;
  }

  // Sorting
  if (sort) {
    solrQuery += `&sort=${encodeURIComponent(sort)}`;
  }

  solrQuery += `&start=${start}&rows=${rows}`;
  solrQuery += `&hl=true&hl.fl=description&hl.simple.pre=<em class="bg-yellow-200 not-italic font-semibold">&hl.simple.post=</em>&fl=*,score`;
  solrQuery += `&facet=true&facet.field=genre&facet.limit=10&facet.mincount=1`;

  const response = await axios.get(`${SOLR_URL}/select?${solrQuery}`);
  return response.data;
}

// Routes
app.post('/api/search', async (req, res) => {
  try {
    const results = await searchMovies(req.body);
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Search failed' });
  }
});

app.get('/api/suggestions', async (req, res) => {
  const { q } = req.query;
  if (!q) return res.json([]);
  
  try {
    const solrQuery = `q=title:*${encodeURIComponent(q)}*&rows=5&fl=title`;
    const response = await axios.get(`${SOLR_URL}/select?${solrQuery}`);
    const suggestions = response.data.response.docs.map(doc => doc.title);
    res.json([...new Set(suggestions)]);
  } catch (err) {
    res.status(500).json({ error: 'Suggestions failed' });
  }
});

app.get('/api/facets', async (req, res) => {
  try {
    const solrQuery = `q=*:*&rows=0&facet=true&facet.field=genre&facet.field=release_year&facet.limit=20&facet.mincount=1&facet.sort=count`;
    const response = await axios.get(`${SOLR_URL}/select?${solrQuery}`);
    res.json(response.data.facet_counts);
  } catch (err) {
    res.status(500).json({ error: 'Facets failed' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
