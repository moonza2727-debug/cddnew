
import React from 'react';
import { AppMode } from '../types';

interface SidebarProps {
  activeMode: AppMode;
  setActiveMode: (mode: AppMode) => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeMode, setActiveMode, isOpen, onClose }) => {
  const menuItems = [
    { id: 'editor' as AppMode, label: 'เครื่องมือเขียนข่าว', icon: '✍️' },
    { id: 'research' as AppMode, label: 'ตรวจสอบข้อเท็จจริง', icon: '🔍' },
  ];

  return (
    <aside className={`
      fixed md:relative inset-y-0 left-0 z-50
      w-72 bg-slate-950 text-white flex flex-col flex-shrink-0 
      transition-transform duration-300 ease-in-out border-r border-white/5
      ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
    `}>
      <div className="p-8 pb-10 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-lg shadow-lg">NG</div>
            <h1 className="text-xl font-black tracking-tight">NewsGen <span className="text-indigo-500">AI</span></h1>
          </div>
          <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em] ml-1 truncate">Nan CDO Professional</p>
        </div>
        <button onClick={onClose} className="md:hidden text-slate-400 hover:text-white">✕</button>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveMode(item.id)}
            className={`w-full text-left px-6 py-4 rounded-[1.25rem] flex items-center gap-4 transition-all duration-300 group ${
              activeMode === item.id 
                ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' 
                : 'text-slate-500 hover:bg-slate-900 hover:text-slate-300'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-black text-sm tracking-wide">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-8 space-y-4">
        <div className="bg-slate-900/50 p-4 rounded-2xl border border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">System Online</span>
          </div>
        </div>
        <p className="text-[9px] text-slate-700 font-black uppercase text-center tracking-widest">© 2024 NAN-CDO</p>
      </div>
    </aside>
  );
};

export default Sidebar;
