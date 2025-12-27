
import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../App';
import { ImageSize } from '../types';
import { SIZES } from '../constants';
import { GeminiService } from '../services/geminiService';
import { StorageService } from '../services/storageService';

const GeneratorPage: React.FC = () => {
  const { t, auth, lang } = useApp();
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<ImageSize>('1K');
  const [refImage, setRefImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Check AI Studio Key state
  const [hasApiKey, setHasApiKey] = useState(false);

  useEffect(() => {
    const checkKey = async () => {
      if ((window as any).aistudio?.hasSelectedApiKey) {
        const has = await (window as any).aistudio.hasSelectedApiKey();
        setHasApiKey(has);
      } else {
        setHasApiKey(true);
      }
    };
    checkKey();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setRefImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    // Use selected key for Pro models (2K/4K) or if not already set
    const isHq = size === '2K' || size === '4K';
    if (isHq && !hasApiKey && (window as any).aistudio?.openSelectKey) {
      await (window as any).aistudio.openSelectKey();
      setHasApiKey(true);
      return;
    }

    setIsGenerating(true);
    setError(null);
    try {
      const imageUrl = await GeminiService.generateImage(prompt, size, refImage || undefined);
      setResult(imageUrl);
      
      if (auth.user) {
        StorageService.saveImage({
          id: Math.random().toString(36).substr(2, 9),
          userId: auth.user.id,
          prompt,
          url: imageUrl,
          timestamp: Date.now(),
          size
        });
      }
    } catch (err: any) {
      console.error(err);
      if (err.message === "API_KEY_ERROR") {
        setError(t.selectKey);
        setHasApiKey(false);
      } else {
        setError(t.errorMessage);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const getSizeLabel = (s: string) => {
    if (s === '1K') return lang === 'ar' ? '1K (سريع)' : '1K (Fast)';
    return `${s} (HQ)`;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          {t.title}
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          {t.description}
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-xl border border-slate-100 dark:border-slate-800">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={t.promptPlaceholder}
            className="w-full h-32 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 resize-none focus:ring-2 focus:ring-blue-500 outline-none transition-all text-lg"
          />

          <div className="flex flex-col md:flex-row gap-4 mt-6">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-2">{t.selectSize}</label>
              <div className="flex gap-2">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s as ImageSize)}
                    className={`flex-1 py-2 px-1 rounded-xl text-xs md:text-sm font-semibold transition-all ${
                      size === s 
                        ? 'bg-blue-600 text-white shadow-lg' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {getSizeLabel(s)}
                  </button>
                ))}
              </div>
              <p className="text-[10px] mt-2 text-slate-400">
                {size === '1K' 
                  ? (lang === 'ar' ? 'توليد سريع باستخدام موديل الفلاش' : 'Fast generation using Flash model')
                  : (lang === 'ar' ? 'جودة أعلى ولكن وقت أطول للتوليد' : 'Higher quality, but takes more time to process')}
              </p>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium mb-2">{t.uploadImage}</label>
              <div className="flex gap-2 items-center">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className={`flex-1 py-2 px-4 rounded-xl text-sm font-semibold border-2 border-dashed transition-all ${
                    refImage ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600' : 'border-slate-200 dark:border-slate-800 text-slate-500'
                  }`}
                >
                  {refImage ? (lang === 'ar' ? 'تم اختيار صورة' : 'Image Selected') : t.uploadImage}
                </button>
                {refImage && (
                  <button 
                    onClick={() => setRefImage(null)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                )}
                <input type="file" ref={fileInputRef} onChange={handleFileChange} hidden accept="image/*" />
              </div>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="w-full mt-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white font-bold text-lg shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                {t.generating}
              </>
            ) : (
              t.generate
            )}
          </button>

          {error && (
            <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 text-sm">
              <p>{error}</p>
              {!hasApiKey && size !== '1K' && (
                 <a 
                  href="https://ai.google.dev/gemini-api/docs/billing" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-2 block font-bold underline"
                 >
                  {t.billingLink}
                 </a>
              )}
            </div>
          )}
        </div>

        {(result || isGenerating) && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-xl border border-slate-100 dark:border-slate-800 animate-in fade-in zoom-in duration-500">
            {isGenerating ? (
              <div className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 border-4 border-blue-600/30 border-t-blue-600 rounded-full animate-spin" />
                  <span className="text-slate-400 font-medium animate-pulse">{t.generating}</span>
                </div>
              </div>
            ) : result ? (
              <div className="space-y-6">
                <img src={result} alt="Generated result" className="w-full rounded-2xl shadow-lg" />
                <div className="flex justify-center">
                  <a
                    href={result}
                    download={`abbas-ai-${Date.now()}.png`}
                    className="flex items-center gap-2 px-6 py-3 bg-slate-900 dark:bg-slate-50 text-white dark:text-slate-900 rounded-xl font-bold hover:scale-105 transition-transform"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    {t.download}
                  </a>
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
};

export default GeneratorPage;
