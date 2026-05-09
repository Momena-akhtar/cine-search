import React from 'react';
import { SearchProvider } from './context/SearchContext';
import SearchBar from './components/SearchBar';
import Sidebar from './components/Sidebar';
import MovieGrid from './components/MovieGrid';
import Pagination from './components/Pagination';
import { Film, Zap, Moon, Sun } from 'lucide-react';

function App() {
  const [isDark, setIsDark] = React.useState(true);

  React.useEffect(() => {
    if (isDark) {
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
    }
  }, [isDark]);

  return (
    <SearchProvider>
      <div className={`min-h-screen flex flex-col ${isDark ? 'dark' : ''}`}>
        {/* Header */}
        <header className="sticky top-0 z-40 glass py-4 px-6 mb-8">
          <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-8">
            <div className="flex items-center gap-3 shrink-0">
              <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-600/30">
                <Film className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-black hidden sm:block">
                CineSearch
              </h1>
            </div>
            
            <div className="flex-grow flex justify-center">
              <SearchBar />
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <button 
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 text-slate-500 dark:text-slate-400 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-white/10"
              >
                {isDark ? <Sun className="w-5 h-5 text-yellow-500 cursor-pointer" /> : <Moon className="w-5 h-5 cursor-pointer" />}
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow max-w-[1600px] mx-auto w-full px-6 flex gap-8">
          <Sidebar />
          
          <div className="flex-grow flex flex-col min-w-0">
            {/* Sorting & Quick Options */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <div className="flex gap-2">
                <button className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 text-sm font-medium border border-slate-700 hover:border-primary-500 transition-all">
                  Trending
                </button>
                <button className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 text-sm font-medium border border-slate-700 hover:border-primary-500 transition-all">
                  Top Rated
                </button>
                <button className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 text-sm font-medium border border-slate-700 hover:border-primary-500 transition-all">
                  New Releases
                </button>
              </div>
            </div>

            <MovieGrid />
            <Pagination />
          </div>
        </main>

        {/* Footer */}
        <footer className="py-12 border-t border-white/5 bg-slate-950/50">
          <div className="max-w-[1600px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Film className="w-5 h-5 text-primary-500" />
              <span className="text-slate-200 font-bold">CineSearch</span>
            </div>
            <p className="text-slate-500 text-sm">
              © 2024 CineSearch. Intelligent Movie Discovery Platform.
            </p>
            <div className="flex gap-6 text-sm text-slate-400">
              <a href="#" className="hover:text-primary-400 transition-colors">Privacy</a>
              <a href="#" className="hover:text-primary-400 transition-colors">Terms</a>
              <a href="#" className="hover:text-primary-400 transition-colors">GitHub</a>
            </div>
          </div>
        </footer>
      </div>
    </SearchProvider>
  );
}

export default App;
