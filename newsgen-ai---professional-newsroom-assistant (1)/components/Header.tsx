
import React from 'react';

interface HeaderProps {
  title: string;
  onSave: () => void;
  onVoiceover: () => void;
  isPlaying: boolean;
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ title, onSave, onVoiceover, isPlaying, onMenuClick }) => {
  return (
    <header className="bg-white/90 backdrop-blur-xl border-b border-slate-200 h-16 md:h-20 flex items-center justify-between px-4 md:px-10 flex-shrink-0 sticky top-0 z-30">
      <div className="flex items-center gap-3 md:gap-4 truncate flex-1 min-w-0">
        {/* Hamburger Menu สำหรับมือถือ */}
        <button 
          onClick={onMenuClick}
          className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg md:hidden"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>

        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center hidden sm:flex">
          <span className="text-sm">📄</span>
        </div>
        <h2 className="text-slate-900 font-black text-xs md:text-lg truncate tracking-tight">{title || "ร่างบทความใหม่..."}</h2>
      </div>
      
      <div className="flex items-center gap-2 md:gap-4 shrink-0">
        <button
          onClick={onVoiceover}
          disabled={isPlaying}
          className={`group flex items-center gap-2 md:gap-3 px-3 md:px-6 py-2 md:py-2.5 rounded-full text-[10px] md:text-sm font-black transition-all ${
            isPlaying 
              ? 'bg-indigo-50 text-indigo-300 cursor-not-allowed' 
              : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white shadow-sm active:scale-95'
          }`}
        >
          {isPlaying ? (
            <div className="flex gap-0.5 items-center">
              <div className="w-0.5 h-2 bg-indigo-300 animate-bounce"></div>
              <div className="w-0.5 h-3 bg-indigo-300 animate-bounce delay-75"></div>
              <span className="ml-1 hidden sm:inline">กำลังฟัง...</span>
            </div>
          ) : (
            <>
              <span className="text-sm md:text-lg group-hover:rotate-12 transition-transform">🔊</span>
              <span className="hidden sm:inline">ฟังพากย์เสียง</span>
              <span className="sm:hidden">ฟัง</span>
            </>
          )}
        </button>

        <div className="hidden sm:block w-px h-6 bg-slate-200 mx-1"></div>

        <button
          onClick={onSave}
          className="px-4 md:px-6 py-2 md:py-2.5 bg-slate-950 text-white rounded-full text-[10px] md:text-sm font-black hover:bg-black transition-all shadow-xl shadow-slate-900/10 active:scale-95"
        >
          <span className="sm:hidden">💾</span>
          <span className="hidden sm:inline">💾 บันทึกฉบับร่าง</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
