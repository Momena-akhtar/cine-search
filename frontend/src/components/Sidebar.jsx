import React from 'react';
import { useSearch } from '../context/SearchContext';
import { Filter, Star, Calendar } from 'lucide-react';

const Sidebar = () => {
  const { facets, filters, setFilters, toggleGenre, setPage } = useSearch();

  const genres = facets.genre || [];
  const genreList = [];
  for (let i = 0; i < genres.length; i += 2) {
    genreList.push({ name: genres[i], count: genres[i + 1] });
  }

  const handleRatingChange = (e) => {
    setFilters(prev => ({ ...prev, rating: parseFloat(e.target.value) }));
    setPage(1);
  };

  return (
    <div className="w-72 hidden lg:block space-y-8 pr-8 border-r border-[var(--sidebar-border)]">
      <div>
        <div className="flex items-center gap-2 mb-6 text-[var(--text-color)] font-semibold">
          <Filter className="w-5 h-5 text-primary-500" />
          <h2>Filters</h2>
        </div>

        {/* Genre Facets */}
        <div className="mb-8">
          <h3 className="text-sm font-medium text-[var(--text-subtle)] uppercase tracking-wider mb-4">Genres</h3>
          <div className="space-y-2">
            {genreList.map((g) => (
              <label key={g.name} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={filters.genre.includes(g.name)}
                    onChange={() => toggleGenre(g.name)}
                    className="w-4 h-4 rounded border-[var(--glass-border)] bg-[var(--input-bg)] text-primary-500 focus:ring-primary-500 transition-colors"
                  />
                  <span className={`text-sm ${filters.genre.includes(g.name) ? 'text-primary-500 font-medium' : 'text-[var(--text-muted)]'} group-hover:text-[var(--text-color)] transition-colors`}>
                    {g.name}
                  </span>
                </div>
                <span className="text-xs text-[var(--text-subtle)] bg-[var(--border-color)] px-2 py-0.5 rounded-full">{g.count}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Rating Filter */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-4 h-4 text-yellow-500" />
            <h3 className="text-sm font-medium text-[var(--text-subtle)] uppercase tracking-wider">Min Rating</h3>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            step="0.5"
            value={filters.rating}
            onChange={handleRatingChange}
            className="w-full h-2 bg-[var(--border-color)] rounded-lg appearance-none cursor-pointer accent-primary-500"
          />
          <div className="flex justify-between mt-2 text-xs text-[var(--text-subtle)]">
            <span>0</span>
            <span className="text-primary-500 font-bold">{filters.rating}</span>
            <span>10</span>
          </div>
        </div>

        {/* Year Filter */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-4 h-4 text-primary-500" />
            <h3 className="text-sm font-medium text-[var(--text-subtle)] uppercase tracking-wider">Release Year</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              placeholder="Min"
              value={filters.yearStart}
              onChange={(e) => setFilters(prev => ({ ...prev, yearStart: e.target.value }))}
              className="bg-[var(--input-bg)] border border-[var(--glass-border)] rounded-lg px-3 py-2 text-sm text-[var(--text-color)] outline-none focus:border-primary-500"
            />
            <input
              type="number"
              placeholder="Max"
              value={filters.yearEnd}
              onChange={(e) => setFilters(prev => ({ ...prev, yearEnd: e.target.value }))}
              className="bg-[var(--input-bg)] border border-[var(--glass-border)] rounded-lg px-3 py-2 text-sm text-[var(--text-color)] outline-none focus:border-primary-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
