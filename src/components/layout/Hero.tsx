import React from 'react';
import { motion } from 'motion/react';
import { Search, Filter, X, ArrowRight, Zap, Database, Globe, Layers } from 'lucide-react';

export const Hero = ({ onSearchStart }: { onSearchStart: () => void }) => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 opacity-30 pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-brand-400 blur-[120px] rounded-full" />
        <div className="absolute bottom-10 right-20 w-[600px] h-96 bg-indigo-500 blur-[120px] rounded-full opacity-40" />
        <div className="absolute top-40 right-1/4 w-80 h-80 bg-emerald-400 blur-[120px] rounded-full opacity-30" />
      </div>

      <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/60 backdrop-blur-sm text-brand-600 rounded-full text-xs font-semibold uppercase tracking-wider mb-6 border border-brand-200 shadow-sm shadow-brand-500/10">
            <Zap size={14} className="text-brand-500" />
            <span className="bg-gradient-to-r from-brand-600 via-indigo-600 to-emerald-600 bg-clip-text text-transparent">DataCite • Crossref • OpenAlex • arXiv</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
            Explore the World's Research <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-indigo-600 to-emerald-600">
              Knowledge Instantly
            </span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-10 leading-relaxed font-medium">
            The universal engine for discovering papers, authors, citations, datasets, institutions, and academic intelligence.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={onSearchStart}
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 active:scale-95 flex items-center justify-center gap-2 group border border-slate-700"
            >
              Start Searching
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white/70 backdrop-blur-md text-slate-700 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-white transition-all active:scale-95 shadow-sm">
              Explore Trends
            </button>
          </div>
        </motion.div>

        {/* Stats / Features Banner */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 py-8 px-8 glass rounded-3xl border border-white/50 shadow-2xl shadow-slate-200/50 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />
          <div className="text-left space-y-1 relative z-10">
            <div className="flex items-center gap-2 text-brand-600 font-bold text-2xl">
              <Layers size={20} />
              <span>250M+</span>
            </div>
            <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider">Works Indexed</p>
          </div>
          <div className="text-left space-y-1 relative z-10">
            <div className="flex items-center gap-2 text-indigo-600 font-bold text-2xl">
              <Database size={20} />
              <span>50M+</span>
            </div>
            <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider">Datasets</p>
          </div>
          <div className="text-left space-y-1 relative z-10">
            <div className="flex items-center gap-2 text-emerald-600 font-bold text-2xl">
              <Layers size={20} />
              <span>AI-Powered</span>
            </div>
            <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider">Semantics</p>
          </div>
          <div className="text-left space-y-1 text-slate-800 relative z-10">
            <div className="flex items-center gap-2 text-slate-800 font-bold text-2xl">
              <Globe size={20} />
              <span>120k+</span>
            </div>
            <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider">Institutions</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
