import React from 'react';
import { Search, Filter, ChevronDown, Check, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SearchBarProps {
  onSearch: (query: string, filters: any) => void;
  isLoading: boolean;
}

export const SearchBar = ({ onSearch, isLoading }: SearchBarProps) => {
  const [query, setQuery] = React.useState('');
  const [showFilters, setShowFilters] = React.useState(false);
  const [filters, setFilters] = React.useState({
    source: 'all',
    resourceType: 'all',
    year: '',
    publisher: '',
  });

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim()) return;
    onSearch(query, filters);
  };

  return (
    <div className="w-full max-w-4xl mx-auto relative z-20 px-4">
      <div className="glass rounded-[2rem] p-3 shadow-2xl shadow-slate-200/60 border border-white/80">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row items-center gap-2">
          
          {/* Smart Input */}
          <div className="flex-1 relative group w-full">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none transition-colors text-slate-400 group-focus-within:text-brand-500">
              <Sparkles size={20} />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search papers, authors, DOIs, institutions, or topics..."
              className="w-full bg-white/60 text-slate-900 h-16 pl-14 pr-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:bg-white transition-all text-lg font-medium placeholder:text-slate-400 border border-slate-200 shadow-sm"
            />
          </div>
          
          <div className="flex items-center gap-2 w-full md:w-auto">
            <button 
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "p-4 h-16 rounded-xl transition-all border flex items-center justify-center gap-2 whitespace-nowrap font-semibold",
                showFilters ? "bg-brand-50 text-brand-600 border-brand-200" : "bg-white/60 text-slate-600 hover:bg-slate-50 border-slate-200 shadow-sm"
              )}
            >
              <Filter size={20} />
              <span className="hidden sm:inline">Advanced</span>
            </button>

            <button 
              type="submit"
              disabled={isLoading}
              className="flex-1 md:flex-none bg-slate-900 text-white h-16 px-8 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2 min-w-[140px] disabled:opacity-70 border border-slate-700"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Search size={20} />
                  <span>Search</span>
                </>
              )}
            </button>
          </div>
        </form>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-6 pb-2 px-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 border-t border-slate-100 mt-3">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Source</label>
                  <select 
                    value={filters.source}
                    onChange={(e) => setFilters(prev => ({ ...prev, source: e.target.value }))}
                    className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 font-medium text-slate-700 shadow-sm"
                  >
                    <option value="all">Universal (All APIs)</option>
                    <option value="crossref">Crossref (Journals)</option>
                    <option value="openalex">OpenAlex (Authors/Citations)</option>
                    <option value="datacite">DataCite (Datasets/Preprints)</option>
                    <option value="arxiv">arXiv (Preprints)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Type</label>
                  <select 
                    value={filters.resourceType}
                    onChange={(e) => setFilters(prev => ({ ...prev, resourceType: e.target.value }))}
                    className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 font-medium text-slate-700 shadow-sm"
                  >
                    <option value="all">Any Type</option>
                    <option value="paper">Journal Article</option>
                    <option value="dataset">Dataset/Code</option>
                    <option value="author">Author Profile</option>
                    <option value="institution">Institution</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Year</label>
                  <input 
                    type="number"
                    placeholder="e.g. 2024"
                    value={filters.year}
                    onChange={(e) => setFilters(prev => ({ ...prev, year: e.target.value }))}
                    className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 font-medium text-slate-700 shadow-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Publisher</label>
                  <input 
                    type="text"
                    placeholder="e.g. Nature"
                    value={filters.publisher}
                    onChange={(e) => setFilters(prev => ({ ...prev, publisher: e.target.value }))}
                    className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 font-medium text-slate-700 shadow-sm"
                  />
                </div>
              </div>
              <div className="flex justify-end p-3 pb-1">
                 <button 
                  onClick={() => {
                    setFilters({ source: 'all', resourceType: 'all', year: '', publisher: '' });
                    setQuery('');
                  }}
                  className="text-sm font-semibold text-slate-400 hover:text-rose-500 flex items-center gap-1 transition-colors px-3 py-2 bg-slate-50 hover:bg-rose-50 rounded-lg"
                 >
                   <X size={14} />
                   Clear Filters
                 </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
