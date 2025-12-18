
import React, { useState } from 'react';
import { NewsArticle } from '../types';

interface EditorViewProps {
  article: NewsArticle;
  onChange: (updates: Partial<NewsArticle>) => void;
  isGenerating: boolean;
  onGenerateDraft: (prompt: string, referenceStyle?: string) => void;
}

const EditorView: React.FC<EditorViewProps> = ({ article, onChange, isGenerating, onGenerateDraft }) => {
  const [prompt, setPrompt] = useState('');
  const [showStyleBox, setShowStyleBox] = useState(false);
  const [refStyle, setRefStyle] = useState('');

  const templates = [
    { title: '📍 ลงพื้นที่/ตรวจเยี่ยม', icon: '🚗', prompt: 'ร่างข่าว: ท่าน (ชื่อผู้บริหาร) ลงพื้นที่ตรวจเยี่ยม (โครงการ/สถานที่) เพื่อติดตามงาน (รายละเอียด)...' },
    { title: '✂️ พิธีเปิด/กิจกรรม', icon: '🎊', prompt: 'ร่างข่าว: พช.น่าน จัดพิธีเปิดงาน (ชื่อกิจกรรม) ณ (สถานที่) โดยได้รับเกียรติจาก (ชื่อประธาน) เป็นประธาน...' },
    { title: '📝 สรุปการประชุม', icon: '🤝', prompt: 'ร่างข่าว: สรุปผลการประชุม (ชื่อประชุม) ประจำวันที่ (วันที่) ประเด็นสำคัญคือ (ประเด็น 1, 2, 3)...' },
    { title: '🛍️ ประชาสัมพันธ์ OTOP', icon: '📦', prompt: 'ร่างข่าว: เชิญชวนอุดหนุนสินค้า OTOP เด่นประจำจังหวัดน่าน (ชื่อสินค้า) มีจุดเด่นคือ (จุดเด่น)...' }
  ];

  const copyToClipboard = (text: string, label: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    const notification = document.createElement('div');
    notification.className = "fixed bottom-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-full font-bold shadow-2xl z-[200] animate-bounce";
    notification.innerText = `✅ คัดลอก ${label} แล้ว!`;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
  };

  return (
    <div className="space-y-6 md:space-y-12 pb-24">
      {/* INPUT SECTION */}
      <section className="bg-white p-6 md:p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg">✍️</div>
            <div>
              <h2 className="text-2xl font-black text-slate-950">เขียนข่าวใหม่</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">พช.น่าน Intelligent Editor</p>
            </div>
          </div>
          <button 
            onClick={() => setShowStyleBox(!showStyleBox)}
            className={`px-4 py-2 rounded-full text-xs font-black transition-all flex items-center gap-2 ${showStyleBox ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}
          >
            {showStyleBox ? '✕ ปิดสไตล์' : '⚙️ เพิ่มตัวอย่างสำนวน'}
          </button>
        </div>

        <div className="mb-6 overflow-x-auto no-scrollbar">
          <div className="flex gap-2 pb-2">
            {templates.map((t, i) => (
              <button
                key={i}
                onClick={() => setPrompt(t.prompt)}
                className="whitespace-nowrap px-4 py-3 bg-indigo-50 border border-indigo-100 rounded-2xl text-xs font-bold text-indigo-700 hover:bg-indigo-600 hover:text-white transition-all active:scale-95"
              >
                {t.icon} {t.title}
              </button>
            ))}
          </div>
        </div>

        {showStyleBox && (
          <div className="mb-6 animate-in slide-in-from-top-4 duration-300">
            <textarea
              value={refStyle}
              onChange={(e) => setRefStyle(e.target.value)}
              className="w-full p-5 text-sm bg-slate-50 border border-slate-200 rounded-2xl min-h-[100px] outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="วางข่าวเก่าที่ชอบสำนวน เพื่อให้ AI เลียนแบบสไตล์การเขียน..."
            />
          </div>
        )}

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="วางข้อมูลดิบหรือวาระงานที่นี่... (เช่น ใคร ทำอะไร ที่ไหน เมื่อไหร่)"
          className="w-full p-8 border-2 border-slate-100 rounded-[2rem] focus:border-indigo-500 outline-none min-h-[250px] text-xl font-medium leading-relaxed transition-all"
        />
        
        <button
          onClick={() => onGenerateDraft(prompt, refStyle)}
          disabled={!prompt || isGenerating}
          className="w-full mt-6 py-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-[1.5rem] font-black text-xl shadow-xl shadow-indigo-600/20 transition-all disabled:bg-slate-300 active:scale-[0.98]"
        >
          {isGenerating ? 'กำลังเรียบเรียงข่าว...' : '🚀 ร่างข่าวทันที'}
        </button>
      </section>

      {/* OUTPUT SECTION */}
      {article.title && (
        <div className="grid grid-cols-1 gap-8">
          {/* Social Preview Card */}
          <div className="bg-slate-950 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 to-transparent"></div>
            <div className="p-8 md:p-12 relative z-10">
              <div className="flex justify-between items-start mb-10">
                <span className="bg-indigo-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-tighter shadow-lg">พช.น่าน NEWS</span>
                <button onClick={() => copyToClipboard(article.socialHeadline, 'หัวข้อโซเชียล')} className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white backdrop-blur-md transition-all">📋</button>
              </div>
              <h3 className="text-white text-3xl md:text-5xl font-black leading-tight Kanit mb-6">{article.socialHeadline}</h3>
              <div className="flex flex-wrap gap-2">
                {article.hashtags.split(' ').map((tag, i) => (
                  <span key={i} className="text-indigo-400 font-bold text-sm">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Full Article Card */}
          <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
            <div className="p-8 md:p-12 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
              <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest">ฉบับเต็ม (Full Content)</h4>
              <div className="flex gap-2">
                <button onClick={() => copyToClipboard(article.content, 'เนื้อหาข่าว')} className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all">คัดลอกเฉพาะเนื้อหา</button>
                <button onClick={() => copyToClipboard(`${article.title}\n\n${article.content}\n\n${article.hashtags}`, 'ข่าวทั้งหมด')} className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-black transition-all shadow-lg">คัดลอกทั้งหมด</button>
              </div>
            </div>
            <div className="p-8 md:p-16">
              <textarea
                value={article.title}
                onChange={(e) => onChange({ title: e.target.value })}
                className="w-full text-3xl font-black text-slate-900 border-none focus:ring-0 outline-none mb-8 Kanit resize-none"
                rows={2}
              />
              <textarea
                value={article.content}
                onChange={(e) => onChange({ content: e.target.value })}
                className="w-full min-h-[400px] text-lg text-slate-700 leading-relaxed border-none focus:ring-0 outline-none Kanit resize-none"
              />
            </div>
            <div className="p-8 bg-slate-50 border-t border-slate-100 text-right">
              <span className="text-xs font-bold text-slate-400">ผู้รายงาน: </span>
              <input 
                value={article.reporter} 
                onChange={e => onChange({reporter: e.target.value})} 
                className="bg-transparent border-none focus:ring-0 text-xs font-black text-slate-900 p-0 w-48 text-right"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditorView;
