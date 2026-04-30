import React from 'react';
import { useParams } from 'react-router-dom';
import { DetailView } from '../components/details/DetailView';
import { multiSearchService } from '../services/api';
import { DOIResult } from '../types';

export const PaperDetail = () => {
  const { doi } = useParams();
  const [result, setResult] = React.useState<DOIResult | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (doi) {
      const decodedDoi = decodeURIComponent(doi);
      
      const fetchDetails = async () => {
        try {
          console.log("Universal resolving DOI:", decodedDoi);
          const data = await multiSearchService.resolveDOI(decodedDoi);
          setResult(data);
        } catch (err) {
          console.error("Resolution failed:", err);
        } finally {
          setLoading(false);
        }
      };

      fetchDetails();
    }
  }, [doi]);

  if (loading) return <div className="p-20 text-center text-slate-500 font-mono animate-pulse">Loading {decodeURIComponent(doi || '')}...</div>;
  if (!result) return <div className="p-20 text-center text-rose-500 font-mono">Record not found for {decodeURIComponent(doi || '')}</div>;

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <DetailView doi={decodeURIComponent(doi || '')} result={result} onClose={() => window.history.back()} />
      </div>
    </div>
  );
};
