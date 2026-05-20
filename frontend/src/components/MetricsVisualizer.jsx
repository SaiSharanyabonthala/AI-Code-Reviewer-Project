import React from 'react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { ShieldAlert, Gauge } from 'lucide-react';

const COLORS = ['#f43f5e', '#f59e0b', '#10b981']; 

const mockHistoryData = [
  { name: 'Jan', score: 75 },
  { name: 'Feb', score: 82 },
  { name: 'Mar', score: 78 },
  { name: 'Apr', score: 89 },
  { name: 'May', score: 94 },
];

const MetricsVisualizer = ({ analysisResult }) => {
  const securityCount = analysisResult?.securityFlaws?.length || 0;
  const syntaxCount = analysisResult?.syntaxIssues?.length || 0;
  const perfCount = analysisResult?.performanceBottlenecks?.length || 0;
  
  const hasData = securityCount > 0 || syntaxCount > 0 || perfCount > 0;
  
  const pieData = hasData ? [
    { name: 'Security', value: securityCount },
    { name: 'Syntax', value: syntaxCount },
    { name: 'Performance', value: perfCount },
  ] : [
    { name: 'Clean', value: 1 } 
  ];

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-5 backdrop-blur-xl flex-1 flex flex-col shadow-2xl">
        <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
          <ShieldAlert size={16} className="text-slate-400" />
          Vulnerability Distribution
        </h3>
        <div className="flex-1 min-h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={hasData ? COLORS[index % COLORS.length] : '#1e293b'} />
                ))}
              </Pie>
              <RechartsTooltip 
                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '0.5rem', color: '#f8fafc' }}
                itemStyle={{ color: '#f8fafc' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        {hasData && (
          <div className="flex justify-center gap-4 mt-2">
            <LegendItem color="bg-rose-500" label="Security" count={securityCount} />
            <LegendItem color="bg-amber-500" label="Syntax" count={syntaxCount} />
            <LegendItem color="bg-emerald-500" label="Perf" count={perfCount} />
          </div>
        )}
      </div>

      <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-5 backdrop-blur-xl flex-1 flex flex-col shadow-2xl">
        <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
          <Gauge size={16} className="text-slate-400" />
          Code Health Score
        </h3>
        <div className="flex-1 min-h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockHistoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
              <RechartsTooltip 
                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '0.5rem', color: '#f8fafc' }}
              />
              <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={3} dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#1e293b' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const LegendItem = ({ color, label, count }) => (
  <div className="flex items-center gap-2 text-xs text-slate-400">
    <div className={`w-2.5 h-2.5 rounded-full ${color}`}></div>
    {label} <span className="font-medium text-slate-300">({count})</span>
  </div>
);

export default MetricsVisualizer;
