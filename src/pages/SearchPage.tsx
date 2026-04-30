import React from 'react';
import { SearchBar } from '../components/search/SearchBar';
import { ResultCard } from '../components/search/ResultCard';
import { DetailView } from '../components/details/DetailView';
import { multiSearchService } from '../services/api';
import { DOIResult } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Grid, List, Sparkles, AlertCircle, RefreshCw, BarChart4, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ITEMS_PER_PAGE = 30;

export const SearchPage = () => {
  const [results, setResults] = React.useState<DOIResult[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [hasSearched, setHasSearched] = React.useState(false);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [sortBy, setSortBy] = React.useState<'relevance' | 'date' | 'cited'>('relevance');
  const navigate = useNavigate();

  // Sort results based on selected option
  const sortResults = (papers: DOIResult[], option: string) => {
    const sortedPapers = [...papers];
    
    switch (option) {
      case 'date':
        return sortedPapers.sort((a, b) => {
          const yearA = a.attributes.publicationYear || 0;
          const yearB = b.attributes.publicationYear || 0;
          return yearB - yearA; // Newest first
        });
      case 'cited':
        return sortedPapers.sort((a, b) => {
          const citesA = a.attributes.citationCount || 0;
          const citesB = b.attributes.citationCount || 0;
          return citesB - citesA; // Most cited first
        });
      case 'relevance':
      default:
        return sortedPapers; // Keep original order (API relevance ranking)
    }
  };

  const sortedResults = sortResults(results, sortBy);
  const totalPages = Math.ceil(sortedResults.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedResults = sortedResults.slice(startIndex, endIndex);

  const handleSearch = async (query: string, filters: any) => {
    setLoading(true);
    setError(null);
    setHasSearched(true);
    setCurrentPage(1);

    try {
      const response = await multiSearchService.search({
        query,
        ...filters
      });
      setResults(response.data);
    } catch (err) {
      setError('Failed to fetch metadata. Please check your query and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (doi: string) => {
    navigate(`/paper/${encodeURIComponent(doi)}`);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="pb-24 pt-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-display font-bold text-slate-900 mb-4">Universal Search</h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Search across millions of papers, authors, datasets, and institutions.
        </p>
      </div>

      <SearchBar onSearch={handleSearch} isLoading={loading} />

      <div className="max-w-7xl mx-auto px-4 mt-16">
        <AnimatePresence mode="wait">
          {!hasSearched ? (
            <motion.div
              key="initial"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              <div className="md:col-span-1 p-8 rounded-[2rem] bg-white border border-slate-100 card-shadow flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-brand-50 text-brand-500 rounded-2xl flex items-center justify-center mb-6">
                  <Sparkles size={32} />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-800 mb-2">Smart Suggestions</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  AI-assisted resolution. Just type what you remember, and we'll find the rest.
                </p>
              </div>
              <div className="md:col-span-1 p-8 rounded-[2rem] bg-white border border-slate-100 card-shadow flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-2xl flex items-center justify-center mb-6">
                  <BarChart4 size={32} />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-800 mb-2">Deep Analytics</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Visual citation maps, collaboration networks, and research impact trends.
                </p>
              </div>
              <div className="md:col-span-1 p-8 rounded-[2rem] bg-white border border-slate-100 card-shadow flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center mb-6">
                  <RefreshCw size={32} />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-800 mb-2">Batch Processing</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Convert massive lists of identifiers to structured BibTeX or RIS formats in bulk.
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h2 className="text-2xl font-display font-bold text-slate-900 mb-1">
                    Search Results
                  </h2>
                  <p className="text-slate-500 font-medium">
                    {sortedResults.length > 0 ? (
                      <>
                        Showing {startIndex + 1}-{Math.min(endIndex, sortedResults.length)} of {sortedResults.length} unique papers found
                      </>
                    ) : (
                      <>Showing results for your query • {sortedResults.length} records found</>
                    )}
                  </p>
                </div>
                
                <div className="flex items-center gap-3">
                   <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl">
                      <button className="p-2 bg-slate-100 text-brand-600 rounded-lg">
                        <Grid size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg transition-colors">
                        <List size={18} />
                      </button>
                   </div>
                   <select 
                     value={sortBy}
                     onChange={(e) => {
                       setSortBy(e.target.value as 'relevance' | 'date' | 'cited');
                       setCurrentPage(1);
                     }}
                     className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 focus:outline-none cursor-pointer hover:border-slate-300 transition-colors"
                   >
                      <option value="relevance">Sort by Relevance</option>
                      <option value="date">Newest First</option>
                      <option value="cited">Most Cited</option>
                   </select>
                </div>
              </div>

              {sortedResults.length === 0 && !loading && !error && (
                <div className="py-20 flex flex-col items-center justify-center text-center bg-white rounded-[2rem] border border-slate-100 border-dashed">
                  <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mb-4">
                    <AlertCircle size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">No results found</h3>
                  <p className="text-slate-500 max-w-xs mx-auto">Try adjusting your filters or checking your ID format.</p>
                </div>
              )}

              {error && (
                 <div className="p-6 bg-rose-50 border border-rose-100 rounded-2xl text-rose-600 flex items-center gap-3">
                    <AlertCircle size={20} />
                    <span className="font-medium">{error}</span>
                 </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                  Array.from({ length: 9 }).map((_, i) => (
                    <div key={i} className="bg-white rounded-3xl p-6 border border-slate-100 card-shadow animate-pulse space-y-4">
                      <div className="h-4 bg-slate-100 rounded w-1/4" />
                      <div className="h-8 bg-slate-100 rounded w-full" />
                      <div className="h-4 bg-slate-100 rounded w-3/4" />
                      <div className="pt-4 border-t border-slate-50 flex justify-between">
                        <div className="h-6 bg-slate-100 rounded w-1/3" />
                        <div className="h-6 bg-slate-100 rounded w-1/4" />
                      </div>
                    </div>
                  ))
                ) : (
                  paginatedResults.map((result, index) => (
                    <ResultCard 
                      key={`${result.id}-${index}`} 
                      result={result} 
                      onClick={handleViewDetails}
                    />
                  ))
                )}
              </div>

              {/* Pagination Controls */}
              {sortedResults.length > ITEMS_PER_PAGE && (
                <div className="flex items-center justify-center gap-4 mt-12 py-8">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    aria-label="Previous page"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  
                  <div className="flex items-center gap-2">
                    {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
                      let pageNum = i + 1;
                      if (totalPages > 5 && currentPage > 3) {
                        pageNum = currentPage - 2 + i;
                      }
                      if (pageNum > totalPages) return null;
                      
                      return (
                        <button
                          key={pageNum}
                          onClick={() => handlePageChange(pageNum)}
                          className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                            currentPage === pageNum
                              ? 'bg-brand-500 text-white'
                              : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                    {totalPages > 5 && currentPage < totalPages - 2 && (
                      <span className="text-slate-400">...</span>
                    )}
                  </div>

                  <span className="text-sm text-slate-500 font-medium">
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    aria-label="Next page"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
