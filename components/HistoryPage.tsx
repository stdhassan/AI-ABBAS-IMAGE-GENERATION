
import React, { useEffect, useState } from 'react';
import { useApp } from '../App';
import { GeneratedImage } from '../types';
import { StorageService } from '../services/storageService';

const HistoryPage: React.FC = () => {
  const { t, auth } = useApp();
  const [images, setImages] = useState<GeneratedImage[]>([]);

  useEffect(() => {
    if (auth.user) {
      setImages(StorageService.getImages(auth.user.id));
    }
  }, [auth]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-8">{t.history}</h2>

      {images.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800">
          <p className="text-slate-500">{t.noHistory}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img) => (
            <div key={img.id} className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800 flex flex-col">
              <div className="aspect-square bg-slate-100 dark:bg-slate-800 relative group">
                <img src={img.url} alt={img.prompt} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <a
                    href={img.url}
                    download={`abbas-ai-${img.id}.png`}
                    className="p-3 bg-white text-slate-900 rounded-full shadow-lg hover:scale-110 transition-transform"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  </a>
                </div>
              </div>
              <div className="p-4 flex-grow">
                <p className="text-sm font-medium line-clamp-2 mb-2">{img.prompt}</p>
                <div className="flex justify-between items-center text-xs text-slate-500">
                  <span>{new Date(img.timestamp).toLocaleDateString()}</span>
                  <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded uppercase">{img.size}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryPage;
