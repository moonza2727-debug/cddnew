
import React, { useState } from 'react';
import { AppMode, NewsArticle } from './types';
import { NewsGeminiService, playPCM } from './geminiService';
import EditorView from './components/EditorView';
import ResearchView from './components/ResearchView';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

const App: React.FC = () => {
  const [activeMode, setActiveMode] = useState<AppMode>('editor');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [article, setArticle] = useState<NewsArticle>({
    id: '1',
    title: '',
    socialHeadline: '',
    content: '',
    summary: '',
    category: 'General',
    status: 'draft',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    sources: [],
    hashtags: '',
    reporter: ''
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const handleUpdateArticle = (updates: Partial<NewsArticle>) => {
    setArticle(prev => ({ ...prev, ...updates, updatedAt: Date.now() }));
  };

  const generateDraft = async (prompt: string, referenceStyle?: string) => {
    setIsGenerating(true);
    try {
      const draft = await NewsGeminiService.generateArticleDraft(prompt, referenceStyle);
      handleUpdateArticle(draft);
      setActiveMode('editor');
      // ปิดเมนูอัตโนมัติบนมือถือเมื่อเริ่มทำงาน
      setIsSidebarOpen(false);
    } catch (error) {
      console.error("Draft generation failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const performResearch = async (query: string) => {
    setIsGenerating(true);
    try {
      const { text, sources } = await NewsGeminiService.searchGrounding(query);
      handleUpdateArticle({ 
        content: article.content + "\n\n--- ข้อมูลตรวจสอบข้อเท็จจริง ---\n" + text,
        sources: [...article.sources, ...sources]
      });
    } catch (error) {
      console.error("Research failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const generateVoiceover = async () => {
    if (!article.content) return;
    setIsPlayingAudio(true);
    try {
      const audioBase64 = await NewsGeminiService.generateTTS(article.summary || article.content.substring(0, 500));
      await playPCM(audioBase64);
    } catch (error) {
      console.error("TTS failed", error);
    } finally {
      setIsPlayingAudio(false);
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Sidebar - ควบคุมการแสดงผลผ่าน isSidebarOpen */}
      <Sidebar 
        activeMode={activeMode} 
        setActiveMode={(mode) => {
          setActiveMode(mode);
          setIsSidebarOpen(false); // ปิด Sidebar เมื่อเลือกเมนูบนมือถือ
        }} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      {/* Backdrop สำหรับมือถือ */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <main className="flex-1 flex flex-col min-w-0 relative">
        <Header 
          title={article.title || "บทความใหม่"} 
          onSave={() => alert("บันทึกร่างเรียบร้อยแล้ว")} 
          onVoiceover={generateVoiceover}
          isPlaying={isPlayingAudio}
          onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
        />
        
        <div className="flex-1 overflow-y-auto p-4 md:p-10 bg-slate-50">
          <div className="max-w-5xl mx-auto">
            {activeMode === 'editor' && (
              <EditorView 
                article={article} 
                onChange={handleUpdateArticle} 
                isGenerating={isGenerating}
                onGenerateDraft={generateDraft}
              />
            )}
            
            {activeMode === 'research' && (
              <ResearchView 
                onSearch={performResearch} 
                isGenerating={isGenerating}
                sources={article.sources}
              />
            )}
          </div>
        </div>
      </main>

      {/* Loading Overlay */}
      {isGenerating && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md flex items-center justify-center z-[100] p-6">
          <div className="bg-white p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] shadow-2xl flex flex-col items-center text-center space-y-6 max-w-sm w-full">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-600 border-t-transparent"></div>
              <div className="absolute inset-0 flex items-center justify-center text-2xl">✍️</div>
            </div>
            <div>
              <p className="text-slate-900 font-black text-xl mb-2">กำลังรวบรวมเนื้อหา...</p>
              <p className="text-slate-400 text-sm font-medium">Gemini กำลังเรียบเรียงข้อมูลข่าว พช.น่าน ให้เป็นทางการและสละสลวย</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
