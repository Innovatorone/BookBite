import React from 'react';
import { useApp } from '../context/Store';
import { ChevronLeft, Lock } from 'lucide-react';
import { Button } from '../components/Shared';

export const ReaderView: React.FC = () => {
  const { selectedBook, navigate, canAccess, t } = useApp();

  if (!selectedBook) return null;

  const hasAccess = canAccess(selectedBook.accessLevel);
  const isLocked = !hasAccess;

  const handleBack = () => {
    navigate('HOME', selectedBook);
  };

  return (
    <div className="fixed inset-0 z-[70] bg-white dark:bg-dark-900 overflow-y-auto animate-fade-in flex flex-col h-screen">
      
      {/* Reader Header */}
      <div className="sticky top-0 bg-white dark:bg-dark-900 border-b border-slate-100 dark:border-slate-800 px-4 py-3 flex justify-between items-center z-10">
        <button onClick={handleBack} className="flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-brand-600">
           <ChevronLeft size={24} /> <span className="text-sm font-medium">{t.aboutBook}</span>
        </button>
        <div className="text-xs text-slate-400 font-bold uppercase tracking-wider truncate max-w-[150px]">
            {selectedBook.title}
        </div>
        <div className="w-8"></div> {/* Spacer */}
      </div>

      <div className="flex-1 max-w-xl mx-auto w-full px-6 py-8">
         <h1 className="text-2xl font-bold font-serif text-slate-900 dark:text-white mb-2 leading-tight">
             {selectedBook.title}
         </h1>
         <p className="text-slate-500 dark:text-slate-400 font-medium mb-8 border-b border-slate-100 dark:border-slate-800 pb-4">
             {selectedBook.author}
         </p>

         {isLocked ? (
            <div className="flex flex-col items-center justify-center py-20 bg-slate-50 dark:bg-dark-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                <Lock size={40} className="text-amber-500 mb-4" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {selectedBook.accessLevel === 'gold' ? t.goldContent : t.premiumContent}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 mb-6 text-center px-4">Upgrade your plan to read the full summary.</p>
                <Button variant={selectedBook.accessLevel === 'gold' ? 'gold' : 'premium'} onClick={() => navigate('SUBSCRIPTION')}>{t.unlockNow}</Button>
            </div>
         ) : (
             /* COPY PROTECTION: select-none and prevent context menu */
            <div 
                className="prose prose-slate dark:prose-invert prose-lg leading-relaxed text-slate-800 dark:text-slate-200 select-none pb-20" 
                onContextMenu={(e) => e.preventDefault()}
                dangerouslySetInnerHTML={{ __html: selectedBook.summaryText }} 
            />
         )}
      </div>
    </div>
  );
};