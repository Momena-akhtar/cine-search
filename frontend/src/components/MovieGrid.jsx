import React from 'react';
import { useSearch } from '../context/SearchContext';
import MovieCard from './MovieCard';
import { Loader2, Clapperboard } from 'lucide-react';

const MovieGrid = () => {
  const { results, loading, totalResults, highlighting } = useSearch();

  if (loading && results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-slate-500">
        <Loader2 className="w-12 h-12 animate-spin text-primary-500 mb-4" />
        <p className="text-lg">Discovering great films...</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-[var(--text-subtle)]">
        <Clapperboard className="w-16 h-16 mb-4 opacity-20" />
        <p className="text-xl font-medium text-[var(--text-color)]">No movies found matching your criteria</p>
        <p className="text-sm">Try adjusting your filters or search terms</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-sm font-medium text-[var(--text-subtle)] uppercase tracking-widest">
          Showing <span className="text-[var(--text-color)]">{results.length}</span> of <span className="text-[var(--text-color)]">{totalResults}</span> movies
        </h2>
        <div className="h-px flex-grow mx-6 bg-[var(--border-color)]"></div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
        {results.map((movie) => (
          <MovieCard 
            key={movie.id} 
            movie={movie} 
            highlights={highlighting[movie.id]} 
          />
        ))}
      </div>
    </div>
  );
};

export default MovieGrid;
