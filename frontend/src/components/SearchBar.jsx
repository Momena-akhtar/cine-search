import React, { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { useSearch } from '../context/SearchContext';

const SearchBar = () => {
  const { query, setQuery, suggestions, fetchSuggestions, setPage } = useSearch();
  const [showSuggestions, setShowSuggestions] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    setPage(1);
    fetchSuggestions(val);
    setShowSuggestions(true);
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    setShowSuggestions(false);
    setPage(1);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto" ref={dropdownRef}>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
          <Search className="w-5 h-5 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
        </div>
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => setShowSuggestions(true)}
          className="block w-full p-4 pl-12 pr-12 text-sm text-[var(--text-color)] border border-[var(--glass-border)] rounded-2xl bg-[var(--input-bg)] backdrop-blur-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all placeholder:text-slate-500 shadow-xl"
          placeholder="Search for movies, actors, or plots..."
        />
        {query && (
          <button
            onClick={() => { setQuery(''); setPage(1); }}
            className="absolute inset-y-0 right-0 flex items-center pr-4 hover:text-primary-500 text-[var(--text-subtle)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute z-50 w-full mt-2 glass rounded-xl shadow-2xl overflow-hidden border border-[var(--glass-border)]">
          {suggestions.map((s, idx) => (
            <button
              key={idx}
              onClick={() => handleSuggestionClick(s)}
              className="w-full px-4 py-3 text-left hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-[var(--text-color)] flex items-center gap-3 border-b border-[var(--glass-border)] last:border-0"
            >
              <Search className="w-4 h-4 text-[var(--text-subtle)]" />
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
