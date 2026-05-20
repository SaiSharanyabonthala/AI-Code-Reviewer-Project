import React, { useState } from 'react';
import Sidebar from './Sidebar';
import CodeAnalyzer from './CodeAnalyzer';
import MetricsVisualizer from './MetricsVisualizer';
import { Activity } from 'lucide-react';

const DashboardLayout = () => {
  const [analysisResult, setAnalysisResult] = useState(null);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-900 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.15),rgba(255,255,255,0))]">
      <Sidebar />
      
      <main className="flex-1 flex flex-col p-6 overflow-hidden">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Code Review Dashboard</h2>
            <p className="text-slate-400 text-sm mt-1">Automated GitOps analysis powered by Ollama</p>
          </div>
          
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-xs font-medium">
            <Activity size={14} />
            System Online
          </div>
        </header>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
          <div className="lg:col-span-2 h-full min-h-0">
            <CodeAnalyzer onAnalysisComplete={setAnalysisResult} />
          </div>
          <div className="h-full min-h-0">
            <MetricsVisualizer analysisResult={analysisResult} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
