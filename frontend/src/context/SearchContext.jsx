import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const SearchContext = createContext();

const API_BASE = 'http://localhost:5000/api';

export const SearchProvider = ({ children }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [facets, setFacets] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ genre: [], rating: 0, yearStart: 1900, yearEnd: 2024 });
  const [sort, setSort] = useState('');
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [suggestions, setSuggestions] = useState([]);
  const [highlighting, setHighlighting] = useState({});

  const fetchResults = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE}/search`, {
        query,
        filters,
        sort,
        page
      });
      setResults(response.data.response.docs);
      setTotalResults(response.data.response.numFound);
      setFacets(response.data.facet_counts.facet_fields);
      setHighlighting(response.data.highlighting || {});
      setError(null);
    } catch (err) {
      setError('Failed to fetch movies');
    } finally {
      setLoading(false);
    }
  }, [query, filters, sort, page]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchResults();
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [fetchResults]);

  const fetchSuggestions = async (q) => {
    if (!q) {
      setSuggestions([]);
      return;
    }
    try {
      const response = await axios.get(`${API_BASE}/suggestions?q=${q}`);
      setSuggestions(response.data);
    } catch (err) {
      console.error('Failed to fetch suggestions');
    }
  };

  const toggleGenre = (genre) => {
    setFilters(prev => {
      const newGenres = prev.genre.includes(genre)
        ? prev.genre.filter(g => g !== genre)
        : [...prev.genre, genre];
      return { ...prev, genre: newGenres };
    });
    setPage(1);
  };

  return (
    <SearchContext.Provider value={{
      query, setQuery,
      results, facets, loading, error,
      filters, setFilters,
      sort, setSort,
      page, setPage,
      totalResults,
      suggestions, fetchSuggestions,
      highlighting,
      toggleGenre
    }}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => useContext(SearchContext);
