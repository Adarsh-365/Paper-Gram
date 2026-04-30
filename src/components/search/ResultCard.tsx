import React from 'react';
import { DOIResult } from '../../types';
import { ExternalLink, Copy, FileText, Calendar, User, Database, Bookmark, ArrowUpRight, Check, Quote } from 'lucide-react';
import { motion } from 'motion/react';

export const ResultCard: React.FC<{ result: DOIResult, onClick: (doi: string) => void | Promise<void> }> = ({ result, onClick }) => {
  const { attributes } = result;
  const [copied, setCopied] = React.useState(false);
  
  const handleCopyDOI = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(attributes.doi || result.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getSourceBadge = () => {
    switch (result.sourceType) {
      case 'crossref':
        return <span className="bg-rose-50 text-rose-600 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border border-rose-100">Crossref</span>;
      case 'openalex':
        return <span className="bg-indigo-50 text-indigo-600 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border border-indigo-100">OpenAlex</span>;
      case 'arxiv':
        return <span className="bg-amber-50 text-amber-600 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border border-amber-100">arXiv</span>;
      case 'datacite':
      default:
        return <span className="bg-brand-50 text-brand-600 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border border-brand-100">DataCite</span>;
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-3xl p-6 border border-slate-100 card-shadow hover:border-brand-200 transition-all cursor-pointer group flex flex-col h-full"
      onClick={() => onClick(attributes.doi || result.id)}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-start justify-between mb-4">
          <div className="flex flex-wrap gap-2">
            {getSourceBadge()}
            {attributes.types?.resourceTypeGeneral && (
              <span className="px-2 py-1 bg-slate-50 text-slate-500 rounded-md text-[10px] font-bold uppercase tracking-wider border border-slate-200">
                {attributes.types.resourceTypeGeneral}
              </span>
            )}
            {attributes.rightsList?.length ? (
              <span className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded-md text-[10px] font-bold uppercase tracking-wider border border-emerald-100">
                Open Access
              </span>
            ) : null}
          </div>
          <button 
            onClick={handleCopyDOI}
            className="p-2 text-slate-400 hover:text-brand-500 hover:bg-brand-50 rounded-lg transition-all"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </div>

        <h3 className="text-xl font-display font-bold text-slate-800 line-clamp-2 leading-tight mb-3 group-hover:text-brand-600 transition-colors">
          {attributes.titles?.[0]?.title || 'Untitled Record'}
        </h3>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500 mb-4">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-slate-400" />
            <span>{attributes.publicationYear || 'N/A'}</span>
          </div>
          <div className="flex items-center gap-1.5 max-w-[200px]">
            <User size={14} className="text-slate-400" />
            <span className="truncate">
              {attributes.creators?.[0]?.name || 'N/A'}{attributes.creators?.length > 1 ? ` et al.` : ''}
            </span>
          </div>
          {attributes.publisher && (
            <div className="flex items-center gap-1.5">
              <Database size={14} className="text-slate-400" />
              <span className="truncate max-w-[150px]">{attributes.publisher}</span>
            </div>
          )}
          {attributes.citationCount !== undefined && (
             <div className="flex items-center gap-1.5">
               <Quote size={14} className="text-slate-400" /> 
               <span>{attributes.citationCount.toLocaleString()}</span>
             </div>
          )}
        </div>

        <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
          <div className="text-[11px] font-mono font-medium text-slate-400 px-2 py-1 bg-slate-50 rounded-md truncate max-w-[150px]">
             {attributes.doi || result.id}
          </div>
          <div className="flex items-center gap-2">
            {attributes.url && (
              <a 
                href={attributes.url} 
                target="_blank" 
                rel="noreferrer"
                className="p-2 text-slate-400 hover:text-brand-600 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink size={18} />
              </a>
            )}
            <div className="flex items-center text-brand-600 font-bold text-sm bg-brand-50 rounded-full pl-3 pr-1 py-1 gap-1 group-hover:bg-brand-500 group-hover:text-white transition-all">
               Details
               <div className="bg-white rounded-full p-1 group-hover:bg-brand-400 text-brand-600">
                  <ArrowUpRight size={14} />
               </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
