import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Download, Copy, Share2, Info, BookOpen, Quote, Shield, Calendar, Users, Globe, Link as LinkIcon, FileText, ArrowUpRight, Check } from 'lucide-react';
import { DOIResult } from '../../types';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';

interface DetailViewProps {
  doi: string;
  result: DOIResult;
  onClose: () => void;
}

// Mock analytic data for demo purposes since DataCite doesn't provide 
// detailed per-DOI citation trends directly in the simple GET /dois/:id endpoint
const mockMetrics = [
  { year: '2020', citations: 45 },
  { year: '2021', citations: 82 },
  { year: '2022', citations: 164 },
  { year: '2023', citations: 290 },
  { year: '2024', citations: 412 },
];

export const DetailView = ({ doi, result, onClose }: DetailViewProps) => {
  const { attributes } = result;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        className="bg-white w-full max-w-6xl max-h-[90vh] rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Modal Header */}
        <div className="px-8 py-6 flex items-center justify-between bg-slate-50 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-brand-500 text-white rounded-2xl">
              <BookOpen size={24} />
            </div>
            <div>
              <h2 className="text-xl font-display font-bold text-slate-800">Metadata Analysis</h2>
              <p className="text-sm font-mono text-slate-400">{doi}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-3 text-slate-400 hover:text-slate-800 hover:bg-white rounded-2xl border border-transparent hover:border-slate-200 transition-all"
          >
            <X size={24} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Panel - Information */}
            <div className="lg:col-span-12 xl:col-span-7 space-y-8">
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-brand-50 text-brand-600 rounded-full text-xs font-bold uppercase tracking-wider">
                    {attributes.types?.resourceTypeGeneral || 'Resource'}
                  </span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-xs font-bold uppercase tracking-wider">
                    v{attributes.version || '1.0'}
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-display font-bold text-slate-900 leading-tight mb-6">
                  {attributes.titles?.[0]?.title || 'Untitled Document'}
                </h1>
                
                <div className="flex flex-wrap gap-4 mb-8">
                  <button className="flex items-center gap-2 px-5 py-2.5 bg-brand-600 text-white rounded-xl font-semibold hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/20">
                    <Quote size={18} />
                    Cite Record
                  </button>
                  <button className="flex items-center gap-2 px-5 py-2.5 bg-white text-slate-700 border border-slate-200 rounded-xl font-semibold hover:bg-slate-50 transition-all">
                    <Download size={18} />
                    Export RIS
                  </button>
                  <button className="flex items-center gap-2 px-5 py-2.5 bg-white text-slate-700 border border-slate-200 rounded-xl font-semibold hover:bg-slate-50 transition-all">
                    <Share2 size={18} />
                    Share
                  </button>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 p-2 bg-indigo-50 text-indigo-500 rounded-lg">
                      <Users size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Authors & Affiliations</h4>
                      <div className="flex flex-wrap gap-2">
                        {attributes.creators?.map((author, index) => (
                          <div key={index} className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-sm font-medium text-slate-700">
                            {author.name}
                          </div>
                        ))}
                        {(!attributes.creators || attributes.creators.length === 0) && (
                          <div className="text-slate-400 text-sm italic">Author list not available</div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="mt-1 p-2 bg-emerald-50 text-emerald-500 rounded-lg">
                      <FileText size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Abstract / Description</h4>
                      <p className="text-slate-600 leading-relaxed max-h-[200px] overflow-y-auto pr-4">
                        {attributes.descriptions?.[0]?.description || 'No description provided for this record.'}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Publisher</h4>
                        <p className="text-sm font-semibold text-slate-800">{attributes.publisher}</p>
                     </div>
                     <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Published</h4>
                        <p className="text-sm font-semibold text-slate-800">{attributes.publicationYear}</p>
                     </div>
                     <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">License</h4>
                        <p className="text-sm font-semibold text-slate-800">{attributes.rightsList?.[0]?.rights || 'Standard'}</p>
                     </div>
                     <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Repository</h4>
                        <p className="text-sm font-semibold text-slate-800">{attributes.source || 'DataCite'}</p>
                     </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Panel - Analytics */}
            <div className="lg:col-span-12 xl:col-span-5 space-y-6">
              <div className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100 shadow-inner">
                <h3 className="text-md font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <Globe size={18} className="text-brand-500" />
                  Citation Growth
                </h3>
                
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={mockMetrics}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="year" fontSize={10} axisLine={false} tickLine={false} />
                      <YAxis fontSize={10} axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#fff', 
                          border: 'none', 
                          borderRadius: '12px', 
                          boxShadow: '0 10px 20px rgba(0,0,0,0.1)' 
                        }} 
                      />
                      <Line 
                        type="monotone" 
                        dataKey="citations" 
                        stroke="#0c8ee9" 
                        strokeWidth={4} 
                        dot={{ r: 4, fill: '#0c8ee9', strokeWidth: 2, stroke: '#fff' }} 
                        activeDot={{ r: 6 }} 
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6">
                   <div className="bg-white p-4 rounded-2xl border border-slate-100">
                      <span className="text-slate-400 text-xs block mb-1">Altmetric</span>
                      <span className="text-2xl font-bold text-rose-500">84</span>
                   </div>
                   <div className="bg-white p-4 rounded-2xl border border-slate-100">
                      <span className="text-slate-400 text-xs block mb-1">Downloads</span>
                      <span className="text-2xl font-bold text-brand-600">1.2k</span>
                   </div>
                </div>
              </div>

              <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl">
                 <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Quick Links</h3>
                 <div className="space-y-3">
                    <a href={attributes.url} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5">
                        <span className="flex items-center gap-3">
                           <Globe size={18} className="text-brand-400" />
                           <span className="text-sm font-medium">Original Record</span>
                        </span>
                        <ArrowUpRight size={16} />
                    </a>
                    <div className="flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5 cursor-pointer">
                        <span className="flex items-center gap-3">
                           <LinkIcon size={18} className="text-indigo-400" />
                           <span className="text-sm font-medium">Linked Entities</span>
                        </span>
                        <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full font-bold">12</span>
                    </div>
                     <div className="flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5 cursor-pointer">
                        <span className="flex items-center gap-3">
                           <Shield size={18} className="text-emerald-400" />
                           <span className="text-sm font-medium">Verify Integrity</span>
                        </span>
                        <Check size={16} className="text-emerald-400" />
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
