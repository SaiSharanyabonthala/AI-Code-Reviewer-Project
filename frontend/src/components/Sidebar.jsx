import React from 'react';
import { LayoutDashboard, FileCode2, History, Settings } from 'lucide-react';

const Sidebar = () => {
  return (
    <aside className="w-64 bg-slate-800/50 border-r border-slate-700 min-h-screen p-4 flex flex-col">
      <div className="flex items-center gap-3 mb-8 px-2">
        <div className="p-2 bg-indigo-500/20 rounded-lg">
          <FileCode2 className="text-indigo-400" size={24} />
        </div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">GitOps AI</h1>
      </div>
      
      <nav className="flex-1 flex flex-col gap-2">
        <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
        <NavItem icon={<History size={20} />} label="Recent Scans" />
        <NavItem icon={<Settings size={20} />} label="Settings" />
      </nav>
      
      <div className="mt-auto pt-4 border-t border-slate-700/50">
        <div className="flex items-center gap-3 px-2 py-3 rounded-lg bg-slate-800 border border-slate-700">
           <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center font-medium">U</div>
           <div className="text-sm">
             <p className="font-medium">User</p>
             <p className="text-slate-400 text-xs">admin@gitops.io</p>
           </div>
        </div>
      </div>
    </aside>
  );
};

const NavItem = ({ icon, label, active }) => (
  <button className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 w-full text-left ${active ? 'bg-indigo-500/10 text-indigo-400' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

export default Sidebar;
