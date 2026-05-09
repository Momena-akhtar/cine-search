const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const axios = require('axios');

const SOLR_URL = 'http://localhost:8983/solr/movies';
const CSV_FILE = path.join(__dirname, '../movies_data.csv');

async function ingest() {
  console.log('Starting ingestion...');
  
  // 1. Delete existing documents
  try {
    await axios.post(`${SOLR_URL}/update?commit=true`, { delete: { query: '*:*' } });
    console.log('Cleared existing documents.');
  } catch (err) {
    console.error('Error clearing documents:', err.message);
  }

  const movies = [];

  fs.createReadStream(CSV_FILE)
    .pipe(csv())
    .on('data', (row) => {
      // Map CSV fields to Solr fields
      const movie = {
        id: row.Series_Title + '_' + row.Released_Year, // Simple unique ID
        title: row.Series_Title,
        release_year: parseInt(row.Released_Year) || 0,
        certificate: row.Certificate,
        runtime_min: parseInt(row.Runtime.replace(' min', '')) || 0,
        genre: row.Genre.split(',').map(g => g.trim()),
        rating: parseFloat(row.IMDB_Rating) || 0,
        description: row.Overview,
        meta_score: parseInt(row.Meta_score) || 0,
        director: row.Director,
        cast: [row.Star1, row.Star2, row.Star3, row.Star4].filter(s => s),
        votes: parseInt(row.No_of_Votes.replace(/,/g, '')) || 0,
        poster_url: row.Poster_Link ? row.Poster_Link.replace(/_V1_.*\.jpg$/, '_V1_.jpg') : '',
        box_office: row.Gross ? row.Gross.replace(/,/g, '') : "0"
      };
      movies.push(movie);
    })
    .on('end', async () => {
      console.log(`Parsed ${movies.length} movies. Sending to Solr...`);
      
      // Send in batches of 100
      for (let i = 0; i < movies.length; i += 100) {
        const batch = movies.slice(i, i + 100);
        try {
          await axios.post(`${SOLR_URL}/update?commit=true`, batch);
          console.log(`Indexed batch ${i / 100 + 1}`);
        } catch (err) {
          console.error(`Error indexing batch ${i / 100 + 1}:`, err.response?.data || err.message);
        }
      }
      console.log('Ingestion complete!');
    });
}

ingest();
