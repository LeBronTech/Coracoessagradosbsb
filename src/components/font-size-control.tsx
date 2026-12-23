'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ZoomIn, ZoomOut, Search } from 'lucide-react';

const MIN_SCALE = 85;
const MAX_SCALE = 140;
const STEP = 5;

export function FontSizeControl() {
  const [scale, setScale] = useState<number>(100);
  const [mounted, setMounted] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
    timerRef.current = setTimeout(() => {
      setExpanded(false);
    }, 10000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const resetCollapseTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setExpanded(false);
    }, 3000);
  };

  const handleOpen = () => {
    setExpanded(true);
    resetCollapseTimer();
  };

  const updateScale = (newScale: number) => {
    const clamped = Math.max(MIN_SCALE, Math.min(MAX_SCALE, newScale));
    setScale(clamped);
    document.documentElement.style.fontSize = `${clamped}%`;
    localStorage.setItem('site-font-scale', String(clamped));
    resetCollapseTimer();
  };

  if (!mounted) return null;

  return (
    <div
      onMouseEnter={() => {
        if (timerRef.current) clearTimeout(timerRef.current);
        setExpanded(true);
      }}
      onMouseLeave={() => {
        if (timerRef.current) clearTimeout(timerRef.current);
        setExpanded(false);
      }}
      className="fixed top-3 right-3 z-[90] flex items-center rounded-full bg-white/20 dark:bg-slate-900/20 backdrop-blur-md border border-white/30 dark:border-white/15 shadow-lg p-1"
      aria-label="Controle de tamanho da fonte"
    >
      <div
        className={`flex items-center overflow-hidden transition-[max-width,opacity] duration-300 ease-in-out ${
          expanded ? 'max-w-[120px] opacity-100 mr-0.5' : 'max-w-0 opacity-0 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => updateScale(scale - STEP)}
          disabled={scale <= MIN_SCALE}
          className="p-1.5 rounded-full hover:bg-white/25 text-stone-800 dark:text-white disabled:opacity-35 transition-colors cursor-pointer shrink-0"
          title="Diminuir tamanho da letra (-5%)"
          aria-label="Diminuir tamanho da letra"
        >
          <ZoomOut className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => updateScale(100)}
          className="px-1.5 text-[11px] font-bold text-stone-800 dark:text-white hover:text-primary transition-colors cursor-pointer min-w-[38px] text-center shrink-0"
          title="Restaurar tamanho padrão (100%)"
        >
          {scale}%
        </button>
      </div>

      <button
        type="button"
        onClick={() => (expanded ? updateScale(scale + STEP) : handleOpen())}
        disabled={expanded && scale >= MAX_SCALE}
        className="p-1.5 rounded-full hover:bg-white/25 text-stone-800 dark:text-white disabled:opacity-35 transition-colors cursor-pointer shrink-0"
        title={expanded ? 'Aumentar tamanho da letra (+5%)' : 'Ajustar tamanho da letra'}
        aria-label="Aumentar tamanho da letra"
      >
        <ZoomIn className="w-4 h-4" />
      </button>
    </div>
  );
}
