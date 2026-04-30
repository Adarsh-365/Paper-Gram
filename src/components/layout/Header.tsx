import React from 'react';
import { motion } from 'motion/react';
import { Search, Info, BarChart3, Database, Menu, X, Github, Moon, Sun } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isDark, setIsDark] = React.useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname.startsWith(path) ? "text-brand-600 font-bold" : "text-slate-600 hover:text-brand-600";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-500/20">
            <Database size={24} />
          </div>
          <span className="text-xl font-display font-bold tracking-tight text-slate-800">
            Research <span className="text-brand-500">Hub</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/search" className={`transition-colors ${isActive('/search')}`}>Search</Link>
          <Link to="/authors" className={`transition-colors ${isActive('/authors')}`}>Authors</Link>
          <Link to="/datasets" className={`transition-colors ${isActive('/datasets')}`}>Datasets</Link>
          <Link to="/analytics" className={`transition-colors ${isActive('/analytics')}`}>Analytics</Link>
          <Link to="/tools" className={`transition-colors ${isActive('/tools')}`}>Tools</Link>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => setIsDark(!isDark)}
            className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="bg-slate-900 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-all shadow-md active:scale-95">
            API Sync
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-slate-200 p-4 space-y-4 shadow-xl"
        >
          <Link to="/search" className="block py-2 text-slate-600 font-medium">Search</Link>
          <Link to="/authors" className="block py-2 text-slate-600 font-medium">Authors</Link>
          <Link to="/datasets" className="block py-2 text-slate-600 font-medium">Datasets</Link>
          <Link to="/analytics" className="block py-2 text-slate-600 font-medium">Analytics</Link>
          <Link to="/tools" className="block py-2 text-slate-600 font-medium">Tools</Link>
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-sm text-slate-500">Current Theme</span>
            <button className="p-2 bg-slate-100 rounded-lg">
              <Moon size={20} />
            </button>
          </div>
        </motion.div>
      )}
    </header>
  );
};
