'use client';

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { BookOpen, Copy, Check, X } from 'lucide-react';
import { findBiblePassage } from '@/lib/bible-cnbb-data';

interface BibleModalProps {
  reference: string | null;
  label?: string;
  isOpen: boolean;
  onClose: () => void;
}

export function BibleModal({ reference, label, isOpen, onClose }: BibleModalProps) {
  const [copied, setCopied] = useState(false);
  const passage = reference ? findBiblePassage(reference) : null;

  const handleCopy = () => {
    if (!passage) return;
    const text = `${passage.book} ${passage.chapter},${passage.versesRange} (CNBB)\n\n` +
      passage.verses.map(v => `${v.number}. ${v.text}`).join('\n');
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-2xl max-w-[95vw] max-h-[85vh] flex flex-col p-0 overflow-hidden bg-white dark:bg-slate-950 border-2 border-amber-300/70 dark:border-amber-700/50 shadow-2xl [&>button:last-child]:hidden">
        <DialogHeader className="px-6 pt-6 pb-4 bg-amber-800 text-white shrink-0 relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full p-1.5 bg-white/15 hover:bg-white/25 text-white transition-colors"
            aria-label="Fechar"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2 text-amber-200 text-xs font-bold uppercase tracking-widest mb-1">
            <BookOpen className="w-4 h-4" />
            <span>Bíblia Sagrada • Tradução CNBB</span>
          </div>
          <DialogTitle className="text-xl sm:text-2xl font-bold font-brand text-white pr-8">
            {passage ? `${passage.book} ${passage.chapter},${passage.versesRange}` : (reference || 'Leitura Bíblica')}
          </DialogTitle>
          <DialogDescription className="text-amber-100/90 text-xs sm:text-sm">
            {passage ? passage.title : (label || 'Palavra do Senhor')}
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3 text-slate-800 dark:text-slate-200">
          {passage ? (
            <>
              <div className="space-y-2.5 leading-relaxed text-sm sm:text-base font-serif">
                {passage.verses.map((v) => (
                  <p key={v.number} className="bg-amber-50/60 dark:bg-slate-800/60 p-3 rounded-xl border border-amber-200/50 dark:border-slate-700">
                    <span className="font-bold text-amber-800 dark:text-amber-300 mr-2 text-xs align-super">
                      {v.number}
                    </span>
                    {v.text}
                  </p>
                ))}
              </div>
              <div className="pt-3 flex justify-end">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold transition-colors shadow-sm"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Texto Copiado!' : 'Copiar Passagem'}
                </button>
              </div>
            </>
          ) : (
            <div className="py-8 text-center space-y-2">
              <p className="text-base font-semibold text-amber-900 dark:text-amber-200">
                Referência: {reference}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                O texto completo desta passagem na tradução da CNBB está sendo integrado ao nosso acervo bíblico para o ano litúrgico de 2027.
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
