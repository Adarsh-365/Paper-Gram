import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { openAlexService } from '../services/api';
import { AuthorResult, DOIResult } from '../types';
import { 
  ArrowLeft, 
  GraduationCap, 
  MapPin, 
  Award, 
  BookOpen, 
  TrendingUp, 
  ChevronRight,
  ExternalLink,
  Target,
  Users,
  LucideIcon,
  FileText,
  Share2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { CollaborationGraph } from '../components/authors/CollaborationGraph';

interface CoAuthor {
  name: string;
  count: number;
}

export const AuthorDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [author, setAuthor] = React.useState<AuthorResult | null>(null);
  const [works, setWorks] = React.useState<DOIResult[]>([]);
  const [coAuthors, setCoAuthors] = React.useState<CoAuthor[]>([]);
  const [showGraph, setShowGraph] = React.useState(false);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (id) {
      const decodedId = decodeURIComponent(id);
      
      const loadData = async () => {
        setLoading(true);
        try {
          const authorData = await openAlexService.getAuthorDetails(decodedId);
          setAuthor(authorData);
          
          if (authorData) {
            const authorWorks = await openAlexService.getAuthorWorks(decodedId);
            setWorks(authorWorks);
            
            // Calculate co-authors
            const authorCounts: Record<string, number> = {};
            authorWorks.forEach(work => {
              work.attributes.creators.forEach(creator => {
                if (creator.name !== authorData.display_name) {
                  authorCounts[creator.name] = (authorCounts[creator.name] || 0) + 1;
                }
              });
            });
            
            const sortedCoAuthors = Object.entries(authorCounts)
              .map(([name, count]) => ({ name, count }))
              .sort((a, b) => b.count - a.count)
              .slice(0, 12);
            
            setCoAuthors(sortedCoAuthors);
          }
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      };

      loadData();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!author) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">Profile Not Found</h2>
        <button 
          onClick={() => navigate('/authors')}
          className="text-indigo-600 font-bold flex items-center gap-2"
        >
          <ArrowLeft size={20} /> Back to Search
        </button>
      </div>
    );
  }

  return (
    <div className="pb-24 pt-12 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4">
        <button 
          onClick={() => navigate('/authors')}
          className="group flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold mb-8 transition-colors"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Discovery Results
        </button>

        <div className="space-y-8">
          {/* Header Profile */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[2.5rem] p-10 border border-slate-100 card-shadow"
          >
            <div className="flex flex-col md:flex-row gap-10 items-start">
              <div className="w-32 h-32 bg-indigo-600 text-white rounded-[2rem] flex items-center justify-center text-4xl font-display font-extrabold shadow-xl shadow-indigo-200">
                {author.display_name[0]}
              </div>
              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-4xl font-display font-extrabold text-slate-900 tracking-tight">
                    {author.display_name}
                  </h1>
                  {author.orcid && (
                    <a 
                      href={`https://orcid.org/${author.orcid}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-bold uppercase tracking-widest border border-emerald-100 hover:bg-emerald-100 transition-colors"
                    >
                      ORCID <ExternalLink size={12} />
                    </a>
                  )}
                </div>

                {author.last_known_institution && (
                  <div className="flex flex-wrap gap-x-6 gap-y-3">
                    <div className="flex items-center gap-2 text-slate-600 font-medium">
                      <GraduationCap size={20} className="text-indigo-500" />
                      {author.last_known_institution.display_name}
                    </div>
                    {author.last_known_institution.country_code && (
                       <div className="flex items-center gap-2 text-slate-500 font-medium">
                         <MapPin size={20} className="text-slate-400" />
                         {author.last_known_institution.country_code}
                       </div>
                    )}
                  </div>
                )}

                <div className="pt-4 flex flex-wrap gap-3">
                  {author.x_concepts?.slice(0, 5).map(concept => (
                    <span 
                      key={concept.id}
                      className="px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-sm font-semibold border border-slate-100"
                    >
                      {concept.display_name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-10 border-t border-slate-50">
              <MetricBox icon={BookOpen} label="Total Works" value={author.works_count} color="brand" />
              <MetricBox icon={TrendingUp} label="Citations" value={author.cited_by_count} color="indigo" />
              <MetricBox icon={Award} label="H-Index" value={author.summaryStats?.h_index || 0} color="emerald" />
              <MetricBox icon={Target} label="i10-Index" value={author.summaryStats?.i10_index || 0} color="rose" />
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             {/* Main Content Area */}
             <div className="lg:col-span-2 space-y-8">
                {/* Evolution */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                  className="bg-white rounded-[2rem] p-8 border border-slate-100 card-shadow"
                >
                  <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <TrendingUp size={20} className="text-indigo-500" />
                    Impact History
                  </h3>
                  <div className="h-64 w-full">
                    {author.counts_by_year && author.counts_by_year.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={[...(author.counts_by_year || [])].slice(0, 15).reverse()}
                          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                        >
                          <defs>
                            <linearGradient id="colorCites" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                              <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis 
                            dataKey="year" 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }}
                            dy={10}
                          />
                          <YAxis 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }}
                          />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: '#1e293b', 
                              border: 'none', 
                              borderRadius: '12px',
                              color: '#fff',
                              fontSize: '12px'
                            }}
                            itemStyle={{ color: '#818cf8' }}
                            cursor={{ stroke: '#e2e8f0', strokeWidth: 2 }}
                          />
                          <Area 
                            type="monotone" 
                            dataKey="cited_by_count" 
                            name="Citations"
                            stroke="#4f46e5" 
                            strokeWidth={3}
                            fillOpacity={1} 
                            fill="url(#colorCites)" 
                            animationDuration={1500}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-300 text-sm italic border-2 border-dashed border-slate-50 rounded-2xl">
                        No historical impact data available
                      </div>
                    )}
                  </div>
                </motion.div>

                {/* Co-Author Network */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="bg-white rounded-[2rem] p-8 border border-slate-100 card-shadow"
                >
                  <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <Share2 size={20} className="text-emerald-500" />
                    Top Collaborators
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {coAuthors.map((ca, i) => (
                      <div 
                        key={i}
                        className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-bold border border-emerald-100 flex items-center gap-2 hover:bg-emerald-100 transition-colors"
                      >
                        <Users size={14} />
                        {ca.name}
                        <span className="bg-white px-1.5 py-0.5 rounded-md text-[10px] border border-emerald-200">
                          {ca.count}
                        </span>
                      </div>
                    ))}
                    {coAuthors.length === 0 && (
                      <p className="text-slate-400 text-sm italic">No co-author data found for recent works.</p>
                    )}
                  </div>
                </motion.div>

                {/* Publications List */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-white rounded-[2rem] p-8 border border-slate-100 card-shadow"
                >
                  <div className="flex items-center justify-between mb-8">
                     <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                        <FileText size={20} className="text-slate-500" />
                        Selected Publications
                     </h3>
                     <span className="text-sm font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full">
                       {works.length} Recent Works
                     </span>
                  </div>
                  
                  <div className="space-y-6">
                    {works.map((work, i) => (
                      <div key={i} className="group p-6 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100">
                        <div className="flex justify-between items-start gap-4 mb-3">
                          <h4 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors line-clamp-2">
                            {work.attributes.titles[0]?.title}
                          </h4>
                          <Link 
                            to={`/paper/${work.attributes.doi || work.id}`}
                            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-xl transition-all"
                          >
                            <ChevronRight size={20} />
                          </Link>
                        </div>
                        
                        <div className="flex flex-wrap gap-y-3 gap-x-6 text-sm">
                           <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                              <BookOpen size={14} className="text-slate-400" />
                              {work.attributes.publisher}
                           </div>
                           <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                              <TrendingUp size={14} className="text-indigo-400" />
                              {work.attributes.citationCount || 0} citations
                           </div>
                           <div className="px-2 py-1 bg-white border border-slate-100 rounded-md text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                              {work.attributes.publicationYear}
                           </div>
                        </div>
                      </div>
                    ))}
                    {works.length === 0 && (
                      <div className="text-center py-10">
                        <p className="text-slate-400">No public works indexed yet.</p>
                      </div>
                    )}
                  </div>
                </motion.div>
             </div>

             {/* Sidebar Info */}
             <div className="space-y-8">
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-indigo-600 rounded-[2rem] p-8 text-white shadow-xl shadow-indigo-200"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                    <Users size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Collaboration</h3>
                  <p className="text-indigo-100 text-sm leading-relaxed mb-6">
                    Looking for co-author networks? Our deep collaboration mapper is in beta.
                  </p>
                  <button 
                    onClick={() => setShowGraph(true)}
                    className="w-full py-4 bg-white text-indigo-600 font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-900 hover:text-white transition-all shadow-lg shadow-indigo-700/20"
                  >
                    Generate Network Map
                    <Share2 size={18} />
                  </button>
                </motion.div>

                <div className="p-8 bg-white rounded-[2rem] border border-slate-100 card-shadow">
                   <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Export Profile</h4>
                   <div className="space-y-2">
                      <button className="w-full p-3 text-left text-sm font-bold text-slate-700 hover:bg-slate-50 rounded-xl transition-colors flex items-center justify-between">
                         Researcher CV (PDF)
                         <ExternalLink size={14} className="text-slate-300" />
                      </button>
                      <button className="w-full p-3 text-left text-sm font-bold text-slate-700 hover:bg-slate-50 rounded-xl transition-colors flex items-center justify-between">
                         BibTeX Bio
                         <ExternalLink size={14} className="text-slate-300" />
                      </button>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showGraph && (
          <CollaborationGraph 
            authorName={author.display_name}
            coAuthors={coAuthors}
            onClose={() => setShowGraph(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const MetricBox = ({ icon: Icon, label, value, color }: { icon: LucideIcon, label: string, value: number, color: string }) => {
  const colors: Record<string, string> = {
    brand: 'bg-brand-50 text-brand-600',
    indigo: 'bg-indigo-50 text-indigo-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    rose: 'bg-rose-50 text-rose-600'
  };

  return (
    <div className="text-center space-y-2">
      <div className={`w-10 h-10 ${colors[color]} rounded-xl flex items-center justify-center mx-auto mb-1`}>
        <Icon size={20} />
      </div>
      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</div>
      <div className="text-2xl font-display font-extrabold text-slate-800">{value.toLocaleString()}</div>
    </div>
  );
};
