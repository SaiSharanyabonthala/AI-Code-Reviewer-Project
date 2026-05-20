import React, { useState } from 'react';
import { Play, Loader2, AlertCircle, Zap, ShieldAlert, Code2, Gauge } from 'lucide-react';

const CodeAnalyzer = ({ onAnalysisComplete }) => {
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    if (!code.trim()) return;
    setIsLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const response = await fetch('http://localhost:8080/api/scan/snippet', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: code
      });
      
      if (!response.ok) throw new Error('Failed to reach backend');
      
      const data = await response.json();
      
      let reportData = {};
      try {
        reportData = JSON.parse(data.rawJsonReport);
      } catch (e) {
        reportData = { error: 'Failed to parse AI response' };
      }
      
      setResult(reportData);
      onAnalysisComplete(reportData);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-800/40 border border-slate-700/50 rounded-2xl backdrop-blur-xl overflow-hidden shadow-2xl">
      <div className="flex items-center justify-between p-4 border-b border-slate-700/50 bg-slate-800/80">
        <h2 className="text-lg font-semibold flex items-center gap-2 text-white">
          <Zap size={18} className="text-indigo-400" />
          Code Input
        </h2>
        <button 
          onClick={handleAnalyze}
          disabled={isLoading || !code.trim()}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-all duration-300 shadow-lg shadow-indigo-500/20"
        >
          {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} />}
          {isLoading ? 'Analyzing via Ollama...' : 'Run Analysis'}
        </button>
      </div>
      
      <div className="flex flex-col flex-1 p-4 gap-4 overflow-y-auto">
        <div className="relative flex-1 min-h-[250px]">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Paste your Java/React code snippet here for GitOps AI review..."
            className="w-full h-full bg-slate-900/50 text-slate-300 p-4 rounded-xl border border-slate-700/50 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none resize-none font-mono text-sm transition-all duration-300"
            spellCheck="false"
          />
          {error && (
            <div className="absolute bottom-6 left-6 right-6 p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-lg flex items-center gap-2 text-sm backdrop-blur-md">
              <AlertCircle size={16} />
              {error}
            </div>
          )}
        </div>

        {/* Results Section */}
        {result && !result.error && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
            <IssueCard icon={<ShieldAlert className="text-rose-400" />} title="Security Flaws" items={result.securityFlaws} colorClass="border-rose-500/20 bg-rose-500/5" />
            <IssueCard icon={<Code2 className="text-amber-400" />} title="Syntax Issues" items={result.syntaxIssues} colorClass="border-amber-500/20 bg-amber-500/5" />
            <IssueCard icon={<Gauge className="text-emerald-400" />} title="Performance" items={result.performanceBottlenecks} colorClass="border-emerald-500/20 bg-emerald-500/5" />
          </div>
        )}
      </div>
    </div>
  );
};

const IssueCard = ({ icon, title, items, colorClass }) => (
  <div className={`p-4 rounded-xl border ${colorClass}`}>
    <h3 className="flex items-center gap-2 text-sm font-semibold mb-3 text-white">
      {icon} {title}
    </h3>
    {items && items.length > 0 ? (
      <ul className="space-y-2">
        {items.map((item, idx) => (
          <li key={idx} className="text-xs text-slate-300 bg-slate-900/50 p-2 rounded-md border border-slate-700/50">
            {item}
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-xs text-slate-500 italic">No issues found.</p>
    )}
  </div>
);

export default CodeAnalyzer;
