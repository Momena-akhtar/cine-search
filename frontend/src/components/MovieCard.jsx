import React from 'react';
import { Star, Clock, Calendar } from 'lucide-react';

const MovieCard = ({ movie, highlights }) => {
  const description = highlights?.description 
    ? highlights.description[0] 
    : movie.description?.[0] || movie.description;

  return (
    <div className="glass-card rounded-2xl overflow-hidden flex flex-col h-full group">
      <div className="relative aspect-[2/3] overflow-hidden bg-slate-800">
        <img
          src={movie.poster_url || 'https://via.placeholder.com/300x450?text=No+Poster'}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/300x450?text=No+Poster'; }}
        />
        <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 border border-white/10 shadow-lg">
          <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
          <span className="text-xs font-bold text-slate-100">{movie.rating}</span>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="text-lg font-bold text-[var(--text-color)] leading-tight group-hover:text-primary-500 transition-colors">
            {movie.title}
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {movie.genre?.slice(0, 3).map((g, idx) => (
            <span key={idx} className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-md bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-500/20">
              {g}
            </span>
          ))}
        </div>

        <p 
          className="text-sm text-[var(--text-muted)] line-clamp-3 mb-4 flex-grow"
          dangerouslySetInnerHTML={{ __html: description }}
        />

        <div className="pt-4 border-t border-[var(--border-color)] flex items-center justify-between text-xs text-[var(--text-subtle)]">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{movie.release_year}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{movie.runtime_min} min</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
