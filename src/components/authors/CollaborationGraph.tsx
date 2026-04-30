import React from 'react';
import * as d3 from 'd3';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn, ZoomOut, Maximize2, Users } from 'lucide-react';

interface Node extends d3.SimulationNodeDatum {
  id: string;
  name: string;
  group: number;
}

interface Link extends d3.SimulationLinkDatum<Node> {
  value: number;
}

interface CollaborationGraphProps {
  authorName: string;
  coAuthors: Array<{ name: string; count: number }>;
  onClose: () => void;
}

export const CollaborationGraph: React.FC<CollaborationGraphProps> = ({ authorName, coAuthors, onClose }) => {
  const svgRef = React.useRef<SVGSVGElement>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = 500;

    const nodes: Node[] = [
      { id: 'main', name: authorName, group: 1 },
      ...coAuthors.map((ca, i) => ({ id: `co-${i}`, name: ca.name, group: 2 }))
    ];

    const links: Link[] = coAuthors.map((ca, i) => ({
      source: 'main',
      target: `co-${i}`,
      value: ca.count
    }));

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', [0, 0, width, height]);

    svg.selectAll('*').remove();

    const g = svg.append('g');

    // Add zoom behavior
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.1, 8])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });

    svg.call(zoom);

    const simulation = d3.forceSimulation<Node>(nodes)
      .force('link', d3.forceLink<Node, Link>(links).id(d => d.id).distance(150))
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2));

    const linkView = g.append('g')
      .attr('stroke', '#e2e8f0')
      .attr('stroke-opacity', 0.6)
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke-width', d => Math.sqrt(d.value) * 2);

    const nodeView = g.append('g')
      .attr('stroke', '#fff')
      .attr('stroke-width', 2)
      .selectAll('g')
      .data(nodes)
      .join('g')
      .call(drag(simulation));

    nodeView.append('circle')
      .attr('r', d => d.group === 1 ? 25 : 18)
      .attr('fill', d => d.group === 1 ? '#4f46e5' : '#10b981');

    nodeView.append('text')
      .text(d => d.name)
      .attr('x', 0)
      .attr('y', d => d.group === 1 ? 40 : 32)
      .attr('text-anchor', 'middle')
      .attr('font-size', '10px')
      .attr('font-weight', 'bold')
      .attr('fill', '#1e293b')
      .attr('stroke', 'none');

    simulation.on('tick', () => {
      linkView
        .attr('x1', d => (d.source as any).x)
        .attr('y1', d => (d.source as any).y)
        .attr('x2', d => (d.target as any).x)
        .attr('y2', d => (d.target as any).y);

      nodeView
        .attr('transform', d => `translate(${d.x},${d.y})`);
    });

    function drag(simulation: d3.Simulation<Node, undefined>) {
      function dragstarted(event: any) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        event.subject.fx = event.subject.x;
        event.subject.fy = event.subject.y;
      }

      function dragged(event: any) {
        event.subject.fx = event.x;
        event.subject.fy = event.y;
      }

      function dragended(event: any) {
        if (!event.active) simulation.alphaTarget(0);
        event.subject.fx = null;
        event.subject.fy = null;
      }

      return d3.drag<any, Node>()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended);
    }

    return () => {
      simulation.stop();
    };
  }, [authorName, coAuthors]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-slate-900/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-white w-full max-w-5xl rounded-[3rem] shadow-2xl overflow-hidden relative border border-white/20"
        onClick={e => e.stopPropagation()}
      >
        <div className="absolute top-8 right-8 z-10 flex gap-2">
           <button 
             onClick={onClose}
             className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-2xl transition-all"
           >
             <X size={24} />
           </button>
        </div>

        <div className="p-8 md:p-12">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-500 rounded-2xl flex items-center justify-center">
              <Users size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-display font-extrabold text-slate-900">Collaboration Map</h2>
              <p className="text-slate-500 text-sm font-medium">Visualizing {authorName}'s co-author network (Beta)</p>
            </div>
          </div>

          <div 
            ref={containerRef}
            className="w-full bg-slate-50 rounded-[2rem] border border-slate-100 overflow-hidden relative cursor-grab active:cursor-grabbing"
            style={{ height: '500px' }}
          >
            <svg ref={svgRef} className="w-full h-full" />
            
            <div className="absolute bottom-6 left-6 p-4 bg-white/80 backdrop-blur shadow-sm rounded-2xl border border-slate-100 space-y-4">
               <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-indigo-600" />
                  <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">Main Author</span>
               </div>
               <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">Collaborators</span>
               </div>
            </div>

            <div className="absolute top-6 left-6 text-[10px] font-bold text-slate-400 bg-white/50 px-2 py-1 rounded backdrop-blur uppercase tracking-widest">
               Drag nodes to interact • Scroll to zoom
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
