/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Hero } from './components/layout/Hero';
import { SearchBar } from './components/search/SearchBar';
import { Home } from './pages/Home';
import { SearchPage } from './pages/SearchPage';
import { PaperDetail } from './pages/PaperDetail';
import { AuthorDetail } from './pages/AuthorDetail';
import { AuthorsPage } from './pages/AuthorsPage';
import { AuthorProfile } from './pages/AuthorProfile';
import { InstitutionOverview } from './pages/InstitutionOverview';
import { JournalPage } from './pages/JournalPage';
import { DatasetDiscovery } from './pages/DatasetDiscovery';
import { AnalyticsDashboard } from './pages/AnalyticsDashboard';
import { ToolsSection } from './pages/ToolsSection';
import { AIAssistantWidget } from './components/widgets/AIAssistantWidget';
import { Database } from 'lucide-react';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans selection:bg-brand-100/80">
      <Header />
      <main className="flex-1 pt-16">
        <Outlet />
      </main>
      
      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 pt-20 pb-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center text-white">
                  <Database size={20} />
                </div>
                <span className="text-lg font-display font-bold text-slate-800">
                  Research <span className="text-brand-500">Hub</span>
                </span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                The next-generation research platform providing seamless access to scholarly repository metadata via powerful API integrations.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-800 mb-6 font-display">Platform</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-brand-600 transition-colors">Search Discovery</a></li>
                <li><a href="#" className="hover:text-brand-600 transition-colors">Metadata Compare</a></li>
                <li><a href="#" className="hover:text-brand-600 transition-colors">Batch Converter</a></li>
                <li><a href="#" className="hover:text-brand-600 transition-colors">API Playground</a></li>
              </ul>
            </div>

             <div>
              <h4 className="font-bold text-slate-800 mb-6 font-display">Resources</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-brand-600 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-brand-600 transition-colors">DataCite API</a></li>
                <li><a href="#" className="hover:text-brand-600 transition-colors">Crossref API</a></li>
                <li><a href="#" className="hover:text-brand-600 transition-colors">OpenAlex Data</a></li>
              </ul>
            </div>

             <div>
              <h4 className="font-bold text-slate-800 mb-6 font-display">About</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-brand-600 transition-colors">Our Mission</a></li>
                <li><a href="#" className="hover:text-brand-600 transition-colors">Transparency</a></li>
                <li><a href="#" className="hover:text-brand-600 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-brand-600 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-400 font-medium tracking-wide uppercase">
              © 2026 Research Intelligence Hub • DataCite / Crossref / OpenAlex
            </p>
            <div className="flex items-center gap-6 text-slate-400">
              <a href="#" className="hover:text-brand-600 transition-colors underline decoration-slate-200">System Status</a>
            </div>
          </div>
        </div>
      </footer>
      
      <AIAssistantWidget />
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="paper/:doi" element={<PaperDetail />} />
          <Route path="authors" element={<AuthorsPage />} />
          <Route path="author/:id" element={<AuthorDetail />} />
          <Route path="orcid-profile/:orcid" element={<AuthorProfile />} />
          <Route path="institution/:id" element={<InstitutionOverview />} />
          <Route path="journal/:id" element={<JournalPage />} />
          <Route path="datasets" element={<DatasetDiscovery />} />
          <Route path="analytics" element={<AnalyticsDashboard />} />
          <Route path="tools" element={<ToolsSection />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
