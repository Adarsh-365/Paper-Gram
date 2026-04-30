import React from 'react';
import { useParams } from 'react-router-dom';
import { User, MapPin, Building, GitBranch, Star, BookOpen, Quote, Target } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const dummyData = [
  { year: 2018, citations: 120, pub: 4 },
  { year: 2019, citations: 250, pub: 6 },
  { year: 2020, citations: 450, pub: 8 },
  { year: 2021, citations: 800, pub: 12 },
  { year: 2022, citations: 1500, pub: 9 },
  { year: 2023, citations: 2400, pub: 15 },
  { year: 2024, citations: 3200, pub: 11 },
];

export const AuthorProfile = () => {
  const { orcid } = useParams();

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Profile Card */}
        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl mb-8 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-tr from-brand-100 to-indigo-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/4" />
           
           <div className="flex flex-col md:flex-row gap-8 relative z-10">
              <div className="w-32 h-32 bg-slate-100 rounded-full border-4 border-white shadow-xl flex flex-shrink-0 items-center justify-center">
                 <User size={48} className="text-slate-400" />
              </div>
              <div className="flex-1">
                 <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-4xl font-display font-bold text-slate-900">Dr. Sarah Connor</h1>
                    <span className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                      <Target size={12} /> Top 1%
                    </span>
                 </div>
                 <p className="font-mono text-sm text-brand-600 mb-4">{orcid || '0000-0002-1825-0097'}</p>
                 
                 <div className="flex flex-wrap items-center gap-6 text-slate-600 text-sm">
                    <div className="flex items-center gap-2">
                       <Building size={16} className="text-slate-400" />
                       <span>Stanford University</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <MapPin size={16} className="text-slate-400" />
                       <span>California, USA</span>
                    </div>
                 </div>

                 <div className="flex gap-2 mt-6">
                    <span className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-semibold">Graph Neural Networks</span>
                    <span className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-semibold">Machine Learning</span>
                    <span className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-semibold">Recommender Systems</span>
                 </div>
              </div>
              
              <div className="flex flex-row md:flex-col gap-4">
                 <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl min-w-[120px] text-center">
                   <div className="text-3xl font-display font-bold text-slate-800 mb-1">8,720</div>
                   <div className="text-xs uppercase tracking-widest font-bold text-slate-400">Citations</div>
                 </div>
                 <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl min-w-[120px] text-center">
                   <div className="text-3xl font-display font-bold text-brand-600 mb-1">45</div>
                   <div className="text-xs uppercase tracking-widest font-bold text-brand-400">h-index</div>
                 </div>
              </div>
           </div>
        </div>

        {/* Analytics & Works */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 space-y-8">
              <div className="flex items-center justify-between mb-6">
                 <h2 className="text-2xl font-bold font-display text-slate-900">Featured Publications</h2>
                 <button className="text-sm font-semibold text-brand-600 hover:text-brand-700">View All 65</button>
              </div>

              {[1, 2, 3].map((i) => (
                 <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 hover:border-brand-200 transition-colors shadow-sm cursor-pointer group">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-slate-800 group-hover:text-brand-600 transition-colors">Inductive Representation Learning on Large Graphs</h3>
                      <div className="px-2 py-1 bg-brand-50 text-brand-600 rounded text-xs font-bold">201{i+6}</div>
                    </div>
                    <p className="text-slate-500 text-sm mb-4">W. Hamilton, Z. Ying, J. Leskovec • NIPS</p>
                    <div className="flex items-center gap-4 text-xs font-bold text-slate-400">
                      <div className="flex items-center gap-1">
                        <Quote size={14} /> 2,{i}00 Citations
                      </div>
                      <div className="flex items-center gap-1 text-emerald-500">
                        <BookOpen size={14} /> Open Access
                      </div>
                    </div>
                 </div>
              ))}
           </div>

           <div className="lg:col-span-1 space-y-8">
              {/* Chart */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                 <h3 className="text-md font-bold text-slate-800 mb-6 flex items-center gap-2">
                   <Star size={18} className="text-brand-500" /> Citation Growth
                 </h3>
                 <div className="h-48 w-full">
                  <ResponsiveContainer>
                    <LineChart data={dummyData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="year" fontSize={10} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                      <Line type="monotone" dataKey="citations" stroke="#0c8ee9" strokeWidth={3} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                 </div>
              </div>
              
              <div className="bg-slate-900 p-6 rounded-3xl shadow-xl text-white">
                 <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                   <GitBranch size={16} /> Co-Authors
                 </h3>
                 <div className="space-y-4">
                    {['Jure Leskovec', 'William L. Hamilton', 'Rex Ying'].map((name, i) => (
                      <div key={i} className="flex items-center justify-between group cursor-pointer">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold">
                            {name[0]}
                          </div>
                          <span className="text-sm font-medium group-hover:text-brand-400 transition-colors">{name}</span>
                        </div>
                        <span className="text-xs font-mono text-slate-500">{12 - i} joint papers</span>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};
