import React from 'react';
import { AuthorResult } from '../../types';
import { User, Award, BookOpen, GraduationCap, ArrowUpRight, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

interface AuthorCardProps {
  author: AuthorResult;
  onClick: (id: string) => void;
}

export const AuthorCard: React.FC<AuthorCardProps> = ({ author, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-3xl p-6 border border-slate-100 card-shadow hover:border-indigo-200 transition-all cursor-pointer flex flex-col h-full group"
      onClick={() => onClick(author.id)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 bg-indigo-50 text-indigo-500 rounded-2xl flex items-center justify-center">
          <User size={24} />
        </div>
        {author.orcid && (
          <a 
            href={`https://orcid.org/${author.orcid}`}
            target="_blank"
            rel="noreferrer"
            className="p-2 text-emerald-500 hover:bg-emerald-50 rounded-lg transition-colors flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest border border-emerald-100"
            onClick={(e) => e.stopPropagation()}
          >
            <span>ORCID</span>
            <ExternalLink size={12} />
          </a>
        )}
      </div>

      <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors mb-2">
        {author.display_name}
      </h3>

      {author.last_known_institution && (
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
          <GraduationCap size={16} className="text-slate-400 shrink-0" />
          <span className="truncate">{author.last_known_institution.display_name}</span>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 mt-auto pt-4 border-t border-slate-50">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            <BookOpen size={12} />
            Works
          </div>
          <div className="text-xl font-display font-bold text-slate-700">
            {author.works_count.toLocaleString()}
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            <Award size={12} />
            H-Index
          </div>
          <div className="text-xl font-display font-bold text-slate-700">
            {author.summaryStats?.h_index || 0}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="text-[10px] font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded-md">
          {author.cited_by_count.toLocaleString()} Total Citations
        </div>
        <div className="text-indigo-600 font-bold text-xs flex items-center gap-1">
           View Profile
           <ArrowUpRight size={14} />
        </div>
      </div>
    </motion.div>
  );
};
