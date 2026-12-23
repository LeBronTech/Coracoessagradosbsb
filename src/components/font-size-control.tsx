'use client';

import React, { useState, useEffect } from 'react';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

const MIN_SCALE = 85;
const MAX_SCALE = 140;
const STEP = 10;

export function FontSizeControl() {
  const [scale, setScale] = useState<number>(100);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('site-font-scale');
    if (saved) {
      const parsed = parseInt(saved, 10);
      if (!isNaN(parsed) && parsed >= MIN_SCALE && parsed <= MAX_SCALE) {
        setScale(parsed);
        document.documentElement.style.fontSize = `${parsed}%`;
      }
    }
  }, []);

  const updateScale = (newScale: number) => {
    const clamped = Math.max(MIN_SCALE, Math.min(MAX_SCALE, newScale));
    setScale(clamped);
    document.documentElement.style.fontSize = `${clamped}%`;
    localStorage.setItem('site-font-scale', String(clamped));
  };

  if (!mounted) return null;

  return (
    <div
      className="fixed top-3 right-3 z-[90] flex items-center gap-1 rounded-full bg-white/20 dark:bg-slate-900/20 backdrop-blur-md border border-white/30 dark:border-white/15 shadow-lg px-2 py-1"
      aria-label="Controle de tamanho da fonte"
    >
      <button
        type="button"
        onClick={() => updateScale(scale - STEP)}
        disabled={scale <= MIN_SCALE}
        className="p-1.5 rounded-full hover:bg-stone-200/70 dark:hover:bg-slate-800 text-stone-700 dark:text-stone-200 disabled:opacity-35 transition-colors cursor-pointer"
        title="Diminuir tamanho da letra"
        aria-label="Diminuir tamanho da letra"
      >
        <ZoomOut className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => updateScale(100)}
        className="px-1.5 text-[11px] font-bold text-stone-700 dark:text-stone-200 hover:text-primary transition-colors cursor-pointer min-w-[38px] text-center"
        title="Restaurar tamanho padrão (100%)"
      >
        {scale !== 100 ? `${scale}%` : 'A'}
      </button>

      <button
        type="button"
        onClick={() => updateScale(scale + STEP)}
        disabled={scale >= MAX_SCALE}
        className="p-1.5 rounded-full hover:bg-stone-200/70 dark:hover:bg-slate-800 text-stone-700 dark:text-stone-200 disabled:opacity-35 transition-colors cursor-pointer"
        title="Aumentar tamanho da letra"
        aria-label="Aumentar tamanho da letra"
      >
        <ZoomIn className="w-4 h-4" />
      </button>
    </div>
  );
}
