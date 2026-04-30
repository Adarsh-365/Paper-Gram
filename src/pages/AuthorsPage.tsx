import React from 'react';
import { useNavigate } from 'react-router-dom';
import { openAlexService } from '../services/api';
import { AuthorResult } from '../types';
import { AuthorCard } from '../components/search/AuthorCard';
import { Search, Loader2, Sparkles, Users, TrendingUp, Network } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const AuthorsPage = () => {
  const [query, setQuery] = React.useState('');
  const [results, setResults] = React.useState<AuthorResult[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [hasSearched, setHasSearched] = React.useState(false);
  const navigate = useNavigate();

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setHasSearched(true);
    try {
      const response = await openAlexService.searchAuthors(query);
      setResults(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewProfile = (id: string) => {
    navigate(`/author/${encodeURIComponent(id)}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pb-24 pt-12">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-indigo-100">
          <Sparkles size={14} />
          Researcher Discovery
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 mb-4 tracking-tight">
          Find the world's <span className="gradient-text">leading scholars</span>
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">
          Explore millions of academic profiles with live citation metrics, 
          collaboration data, and H-index resolution.
        </p>
      </div>

      <div className="max-w-3xl mx-auto mb-16 relative">
        <form onSubmit={handleSearch} className="relative z-10 transition-all">
          <div className="glass rounded-[2rem] p-2 shadow-xl shadow-slate-200/50 border border-white/80 flex items-center">
            <div className="flex-1 flex items-center px-4">
              <Search className="text-slate-400 mr-3" size={24} />
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, ORCID, or institution..."
                className="w-full py-4 text-lg font-medium text-slate-800 bg-transparent border-none focus:ring-0 focus:outline-none placeholder:text-slate-400"
              />
            </div>
            <button 
              type="submit"
              disabled={loading}
              className="bg-indigo-600 hover:bg-slate-900 text-white font-bold py-4 px-10 rounded-2xl transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : 'Discover'}
            </button>
          </div>
        </form>
        
        {/* Decorative elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-indigo-500/10 blur-[100px] -z-10 rounded-full" />
      </div>

      <AnimatePresence mode="wait">
        {!hasSearched ? (
          <motion.div
            key="initial"
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="p-8 rounded-[2rem] bg-white border border-slate-100 card-shadow text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-2xl flex items-center justify-center mb-6">
                 <Users size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Verified Profiles</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Connect your searches with ORCID verified identities for maximum accuracy.
              </p>
            </div>
            <div className="p-8 rounded-[2rem] bg-white border border-slate-100 card-shadow text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center mb-6">
                 <TrendingUp size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Impact Analytics</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Deep-dive into H-index trends, yearly citation growth, and field-weighted impact.
              </p>
            </div>
            <div className="p-8 rounded-[2rem] bg-white border border-slate-100 card-shadow text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-brand-50 text-brand-500 rounded-2xl flex items-center justify-center mb-6">
                 <Network size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Social Networks</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Map co-author networks and find institutional collaboration paths across the globe.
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
             <div className="flex items-center justify-between">
                <h2 className="text-2xl font-display font-bold text-slate-800">
                  {loading ? 'Searching leaders...' : `Discovery Results`}
                </h2>
                {!loading && (
                   <span className="text-slate-500 font-medium">
                     {results.length} researchers found
                   </span>
                )}
             </div>

             {loading && (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {Array.from({ length: 6 }).map((_, i) => (
                   <div key={i} className="h-64 bg-white rounded-3xl animate-pulse card-shadow border border-slate-100" />
                 ))}
               </div>
             )}

             {!loading && results.length === 0 && (
               <div className="py-20 text-center bg-white rounded-[2rem] border border-slate-100 border-dashed">
                 <p className="text-slate-400 font-medium">No researchers matched your search.</p>
               </div>
             )}

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {results.map((author) => (
                 <AuthorCard 
                   key={author.id} 
                   author={author} 
                   onClick={handleViewProfile} 
                 />
               ))}
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
