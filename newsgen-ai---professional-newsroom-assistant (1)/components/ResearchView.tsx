
import React, { useState } from 'react';
import { GroundingSource } from '../types';

interface ResearchViewProps {
  onSearch: (query: string) => void;
  isGenerating: boolean;
  sources: GroundingSource[];
}

const ResearchView: React.FC<ResearchViewProps> = ({ onSearch, isGenerating, sources }) => {
  const [query, setQuery] = useState('');

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl shadow-xl text-white">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          🔍 ตรวจสอบข้อเท็จจริง (Google Grounding)
        </h3>
        <p className="text-slate-400 mb-6 text-sm">
          ป้อนหัวข้อหรือคำค้นหาเพื่อดึงข้อมูลอ้างอิงและตรวจสอบความถูกต้องจากแหล่งข้อมูลแบบเรียลไทม์
        </p>
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ป้อนประเด็นที่ต้องการตรวจสอบ..."
            className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-white placeholder-slate-500"
          />
          <button
            onClick={() => onSearch(query)}
            disabled={!query || isGenerating}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all disabled:bg-slate-700"
          >
            ค้นหาข้อมูล
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          📚 แหล่งที่มาและเอกสารอ้างอิง ({sources.length})
        </h4>
        {sources.length === 0 ? (
          <div className="py-12 text-center text-slate-400">
            <p className="mb-2">ยังไม่มีการเพิ่มแหล่งอ้างอิง</p>
            <p className="text-xs italic">ใช้ฟีเจอร์การค้นหาด้านบนเพื่อรวบรวมข้อมูล</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sources.map((source, index) => (
              <a
                key={index}
                href={source.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-300 hover:bg-blue-50 transition-all group"
              >
                <p className="font-medium text-slate-800 text-sm mb-1 truncate group-hover:text-blue-700">
                  {source.title}
                </p>
                <p className="text-xs text-slate-400 truncate">{source.uri}</p>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResearchView;
