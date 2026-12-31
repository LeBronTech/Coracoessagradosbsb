'use client';

import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';
import AutoHeight from 'embla-carousel-auto-height';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Copy, ChevronDown, ChevronLeft, ChevronRight, Check, Maximize2, X, Hand, Lightbulb, RotateCcw } from 'lucide-react';
import { cn, formatSaintName, getProxiedImageUrl, getFullSaintName, getSaintIntercession, getDropCapClass } from '@/lib/utils';
import type { Saint, Novena, NovenaVersion } from '@/lib/data';
import type { Theme } from '@/app/page';
import Image from 'next/image';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { FallingRosePetals, SantaTerezinhaRosesOverlay } from '@/components/falling-rose-petals';
import { SantaTerezinhaGloryCounter } from '@/components/santa-terezinha-counter';
import { PrayerModal } from '@/components/prayer-modal';


const themeClasses: Record<Theme, string> = {
  'theme-default': 'bg-[#949da4] text-white',
  'theme-dark-gray': 'bg-gray-700 text-white',
  'theme-light-gray': 'bg-gray-100 text-stone-800',
  'theme-red': 'bg-primary text-white',
  'theme-green': 'bg-[#14532d] text-white',
};

const themeDotClasses: Record<Theme, string> = {
  'theme-default': 'bg-[#949da4]',
  'theme-dark-gray': 'bg-gray-700',
  'theme-light-gray': 'bg-gray-100',
  'theme-red': 'bg-primary',
  'theme-green': 'bg-[#14532d]',
};

// Gradient overlay for the blurred image background - lighter at top, theme color at bottom
const themeGradientOverlay: Record<Theme, string> = {
  'theme-default': 'from-[#949da4]/40 via-[#949da4]/75 to-[#949da4]/95',
  'theme-dark-gray': 'from-gray-700/40 via-gray-700/75 to-gray-700/95',
  'theme-light-gray': 'from-gray-100/40 via-gray-100/80 to-gray-100/95',
  'theme-red': 'from-[#8B0000]/40 via-[#8B0000]/75 to-[#8B0000]/95',
  'theme-green': 'from-[#15803d]/80 via-[#052e16]/95 to-[#011a11]/100',
};

// Gradient overlay for the header cover - specific colors per theme
const themeHeaderOverlay: Record<Theme, string> = {
  'theme-default': 'from-black/30 via-black/50 to-black/65',
  'theme-dark-gray': 'from-black/30 via-black/50 to-black/65',
  'theme-light-gray': 'from-black/20 via-black/40 to-black/60',
  'theme-red': 'from-[#8B0000]/30 via-[#5a0000]/60 to-[#3a0000]/85',
  'theme-green': 'from-[#16a34a]/30 via-[#14532d]/60 to-[#052e16]/85',
};

interface NovenaDisplayProps {
  saint: Saint | null;
  novena: Novena | null;
  theme: Theme;
  setTheme: (theme: Theme | ((prev: Theme) => Theme)) => void;
}

function ThemeSelector({ theme, setTheme }: { theme: Theme, setTheme: (theme: Theme | ((prev: Theme) => Theme)) => void }) {
  return (
    <div className="h-9 sm:h-10 flex items-center justify-end gap-2 sm:gap-2.5 bg-background/50 backdrop-blur-sm px-2.5 sm:px-3 rounded-full z-30 shrink-0">
      {(['theme-dark-gray', 'theme-default', 'theme-light-gray', 'theme-red', 'theme-green'] as Theme[]).map((t) => (
        <button
          key={t}
          onClick={() => setTheme(t)}
          title={`Tema ${t.split('-')[1]}`}
          className={cn(
            'w-5 h-5 rounded-full cursor-pointer transition-all duration-200 border-2 border-white/70 shadow-md',
            'hover:scale-115',
            theme === t ? 'scale-125 shadow-lg ring-2 ring-white/90 ring-offset-2 ring-offset-transparent' : '',
            themeDotClasses[t]
          )}
        />
      ))}
    </div>
  );
}

function cleanDayTitle(title?: string, dayLabel?: string): string {
  if (!title) return '';
  const cleaned = title.replace(/^\s*(\d+º?\s*dia|dia\s*\d+|primeiro\s*dia|segundo\s*dia|terceiro\s*dia|quarto\s*dia|quinto\s*dia|sexto\s*dia|sétimo\s*dia|oitavo\s*dia|nono\s*dia)\s*([–\-—:]\s*)?/i, '').trim();
  if (!cleaned || /^oração\s+do\s+(\d+º?|primeiro|segundo|terceiro|quarto|quinto|sexto|sétimo|oitavo|nono)\s+dia$/i.test(cleaned)) {
    return '';
  }
  if (dayLabel && cleaned.toLowerCase() === dayLabel.toLowerCase()) {
    return '';
  }
  return cleaned;
}

export function enrichPrayerHtml(html: string): string {
  if (!html) return '';

  let inAnchorOrButton = false;
  return html.replace(/(<\/?[a-zA-Z0-9]+[^>]*>)|([^<]+)/g, (match, tag, text) => {
    if (tag) {
      if (/^<(a|button)\b/i.test(tag)) {
        inAnchorOrButton = true;
      } else if (/^<\/(a|button)>/i.test(tag)) {
        inAnchorOrButton = false;
      }
      return tag;
    }
    if (!text || inAnchorOrButton) return text || '';

    let res = text;

    // Destaca trechos onde se pede para colocar a intenção / fazer o pedido em bloco próprio centralizado
    res = res.replace(
      /(\(?\b(?:coloque|diga|apresente|apresentar|faça|eleve|mencionar|mencione|indique|acrescente|pedir|pede-se|peça|reze\s+pela)\s+(?:aqui\s+)?(?:com\s+confiança\s+)?(?:a\s+|o\s+)?(?:sua|vossa|tua|suas|vossas|tuas|seu)?\s*(?:intenção|intenções|necessidade|graça|prece|pedido)\b[^.<]*\)?\.?|\(?\b(?:pense\s+(?:em|na)\s+(?:sua|vossa|tua)\s+necessidade|faça\s+o\s+seu\s+pedido|momento\s+de\s+silêncio)\b[^.<]*\)?\.?|\[minha intenção\]\.?)/gi,
      (m: string) => {
        return `<span class="block my-3 mx-auto max-w-md text-center rounded-xl border border-current/25 bg-black/15 dark:bg-white/10 px-4 py-2.5 font-bold tracking-wide shadow-sm">${m}</span>`;
      }
    );

    // Contexto de oração pedida/rezada (evita transformar meras citações explicativas em botão)
    const prayerCtx = `(?:^|[\\s(>]|\\b(?:rezar|reze|rezemos|rezai|dizer|diga|digamos|orar|ore|oremos|um|uma|dois|duas|três|tres|nove|1|3|9|e|,)\\s+)`;

    // Pai-Nosso / Pai Nosso / Pais-Nossos / Pais Nossos / Pater Noster
    res = res.replace(
      new RegExp(`(${prayerCtx})(Pais[- ]Nossos|Pais Nossos|Pai[- ]Nosso|Pai Nosso|Pater Noster)\\b`, 'gi'),
      (_m: string, prefix: string, word: string) => {
        return `${prefix}<button type="button" class="inline-prayer-pill" data-prayer-id="pai-nosso" title="Toque para abrir a oração completa do Pai Nosso">${word} <span class="pill-icon">📖</span></button>`;
      }
    );

    // Ave-Maria / Ave Maria / Ave-Marias / Ave Marias
    res = res.replace(
      new RegExp(`(${prayerCtx})(Ave[- ]Marias|Ave Marias|Ave[- ]Maria|Ave Maria)\\b`, 'gi'),
      (_m: string, prefix: string, word: string) => {
        return `${prefix}<button type="button" class="inline-prayer-pill" data-prayer-id="ave-maria" title="Toque para abrir a oração completa da Ave Maria">${word} <span class="pill-icon">📖</span></button>`;
      }
    );

    // Glória ao Pai / Glória à Santíssima Trindade
    res = res.replace(
      new RegExp(`(${prayerCtx})(Glórias? ao Pai|Glória à Santíssima Trindade)\\b`, 'gi'),
      (_m: string, prefix: string, word: string) => {
        return `${prefix}<button type="button" class="inline-prayer-pill" data-prayer-id="gloria" title="Toque para abrir a oração do Glória ao Pai">${word} <span class="pill-icon">📖</span></button>`;
      }
    );

    // Standalone "Glória" apenas quando precedido de Ave-Maria (ex: "Ave-Maria, Glória" ou "Ave Maria e Glória")
    res = res.replace(/(Ave[- ]Marias?(?:<\/button>)?(?:[,;]|\s+e\s+))\s*(Glórias?)([\s.,;]|$)/gi, (_m: string, prefix: string, word: string, suffix: string) => {
      return `${prefix} <button type="button" class="inline-prayer-pill" data-prayer-id="gloria" title="Toque para abrir a oração do Glória ao Pai">${word} <span class="pill-icon">📖</span></button>${suffix}`;
    });

    // Credo / Creio em Deus Pai
    res = res.replace(
      new RegExp(`(${prayerCtx})(Credo|Creio em Deus Pai)\\b`, 'g'),
      (_m: string, prefix: string, word: string) => {
        return `${prefix}<button type="button" class="inline-prayer-pill" data-prayer-id="credo" title="Toque para abrir a oração do Credo">${word} <span class="pill-icon">📖</span></button>`;
      }
    );

    // Salve Rainha / Salve-Rainha
    res = res.replace(
      new RegExp(`(${prayerCtx})(Salve[- ]Rainha|Salve Rainha)\\b`, 'gi'),
      (_m: string, prefix: string, word: string) => {
        return `${prefix}<button type="button" class="inline-prayer-pill" data-prayer-id="salve-rainha" title="Toque para abrir a oração da Salve Rainha">${word} <span class="pill-icon">📖</span></button>`;
      }
    );

    // Referências bíblicas (ex: João 1, 9; Lc 1, 45; 1Cor 13, 7; Filipenses 2, 6-11)
    res = res.replace(
      /\b((?:[123]\s*)?(?:João|Jo|Lucas|Lc|Mateus|Mt|Marcos|Mc|Romanos|Rm|Coríntios|Cor|Gálatas|Gl|Efésios|Ef|Filipenses|Fl|Colossenses|Cl|Tessalonicenses|Ts|Timóteo|Tm|Tito|Tt|Hebreus|Hb|Tiago|Tg|Pedro|Pd|Judas|Jd|Apocalipse|Ap|Gênesis|Gn|Êxodo|Ex|Levítico|Lv|Números|Nm|Deuteronômio|Dt|Salmos?|Sl|Provérbios|Pv|Isaías|Is|Jeremias|Jr|Ezequiel|Ez|Daniel|Dn|Atos|At)\s+\d+,\s*\d+(?:[-–]\d+)?)/g,
      (m: string) => {
        return `<button type="button" class="inline-prayer-pill" data-prayer-id="biblia:${m}" title="Toque para abrir a passagem bíblica">${m} <span class="pill-icon">📖</span></button>`;
      }
    );

    return res;
  });
}

function NovenaContent({
  htmlContent,
  enableDropCap = true,
  onOpenPrayer,
}: {
  htmlContent: string;
  enableDropCap?: boolean;
  onOpenPrayer?: (id: string) => void;
}) {
  const dropCapClass = enableDropCap ? getDropCapClass(htmlContent) : '';
  const enrichedHtml = enrichPrayerHtml(htmlContent);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = (e.target as HTMLElement).closest('[data-prayer-id]');
    if (target && onOpenPrayer) {
      const prayerId = target.getAttribute('data-prayer-id');
      if (prayerId) {
        e.preventDefault();
        e.stopPropagation();
        onOpenPrayer(prayerId);
      }
    }
  };

  return (
    <div
      className={dropCapClass}
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: enrichedHtml }}
    />
  );
}

const HIGH_RES_MAPPING: Record<string, string> = {
  "https://i.postimg.cc/T1H1QJ47/africa-icon.jpg": "https://i.postimg.cc/13mwvvXv/africa-icon.jpg",
  "https://i.postimg.cc/dQWhqJVJ/americas-icon.jpg": "https://i.postimg.cc/g2z8ggjs/americas-icon.jpg",
  "/images/postimg/KjsjQDHk_anunciacao.png": "https://i.postimg.cc/pLWzssrQ/anunciacao.png",
  "https://i.postimg.cc/qqZqQx5R/apresentacao-do-senhor.jpg": "https://i.postimg.cc/JzrZpp0Z/apresentacao-do-senhor.jpg",
  "/images/postimg/XN2rVnY6_asia-icon.jpg": "https://i.postimg.cc/c4Mf7pxH/asia-icon.jpg",
  "https://i.postimg.cc/wxW169jQ/europa-icon-white.jpg": "https://i.postimg.cc/KvynMGy0/europa-icon-white.jpg",
  "https://i.postimg.cc/VvN5jVDf/europe-icon.jpg": "https://i.postimg.cc/CLVjqhVj/europe-icon.jpg",
  "/images/postimg/Y0Sj1sbt_fra-angelico.png": "https://i.postimg.cc/Y2F604Tf/fra-angelico.png",
  "https://i.postimg.cc/DZ684TQR/imaculado-coracao-maria.jpg": "https://i.postimg.cc/xjmv8kBd/imaculado-coracao-maria.jpg",
  "https://i.postimg.cc/fWHVwMRX/nome-maria.png": "https://i.postimg.cc/L5jLb7jQ/nome-maria.png",
  "https://i.postimg.cc/MT5vfS00/nossa-senhora-loreto.jpg": "https://i.postimg.cc/mk7C5q7X/nossa-senhora-loreto.jpg",
  "https://i.postimg.cc/W1Zz6r67/ns-abadia.png": "https://i.postimg.cc/rs5xPb5N/ns-abadia.png",
  "/images/santos/ext_5d3d66a10c60.png": "https://i.postimg.cc/rs5xPb5S/ns-akita.png",
  "/images/postimg/0yKMWhxK_ns-anjos.jpg": "https://i.postimg.cc/Bb2HVy2F/ns-anjos.jpg",
  "/images/santos/ext_7c63ada700e2.jpg": "https://i.postimg.cc/nrqBP5q9/ns-anunciacao.jpg",
  "https://i.postimg.cc/tTpsgT6g/ns-assuncao.jpg": "https://i.postimg.cc/0j7DB376/ns-assuncao.jpg",
  "/images/santos/ext_e7ecc357cb76.jpg": "https://i.postimg.cc/qq2y5Y2R/ns-assuncao-nz.jpg",
  "/images/santos/ext_986dd39ad1a8.jpg": "https://i.postimg.cc/FRM0GmkS/ns-auxiliadora.jpg",
  "/images/postimg/854jfSdv_ns-auxiliadora-australia.jpg": "https://i.postimg.cc/FRM0GmkY/ns-auxiliadora-australia.jpg",
  "/images/postimg/QCnCSJyV_ns-banneux.png": "/images/postimg/cHpfTZgp_ns-banneux.png",
  "https://i.postimg.cc/Y9RhLHN8/ns-boa-morte.png": "https://i.postimg.cc/mDzQQhDJ/ns-boa-morte.png",
  "/images/postimg/50g6QV57_ns-boa-viagem.jpg": "https://i.postimg.cc/LXYzzhXV/ns-boa-viagem.jpg",
  "/images/postimg/cH0vJH3m_ns-bom-conselho.jpg": "https://i.postimg.cc/qRh88gRx/ns-bom-conselho.jpg",
  "https://i.postimg.cc/J7Ts1Rzy/ns-bom-despacho.jpg": "https://i.postimg.cc/MTMyyXTR/ns-bom-despacho.jpg",
  "/images/postimg/2yXyT7Kd_ns-cafe.png": "https://i.postimg.cc/N0P69Rg1/ns-cafe.png",
  "/images/santos/ext_affc56c0d342.jpg": "https://i.postimg.cc/DzYrJ12X/ns-cana.jpg",
  "/images/postimg/d1wh01Cn_ns-candeias.jpg": "https://i.postimg.cc/GpSF8vcB/ns-candeias.jpg",
  "/images/postimg/769fJk1V_ns-caravaggio.jpg": "https://i.postimg.cc/Ls0tYjHh/ns-caravaggio.jpg",
  "/images/santos/ext_0920c38d8c0f.png": "https://i.postimg.cc/g0BVX3Yc/ns-consolacao.png",
  "https://i.postimg.cc/9MCDfM9r/ns-consolata.jpg": "https://i.postimg.cc/jjkHwysR/ns-consolata.jpg",
  "/images/postimg/MKNXQtRp_ns-copacabana.png": "https://i.postimg.cc/TPPj3tXp/ns-copacabana.png",
  "/images/postimg/W1qFWxjc_ns-covadonga.png": "https://i.postimg.cc/1zz03vZ4/ns-covadonga.png",
  "/images/santos/ext_a75f77cc44fc.jpg": "https://i.postimg.cc/YSSNCdw0/ns-desatadora.jpg",
  "/images/santos/ext_de7d41bd2d12.jpg": "https://i.postimg.cc/R001ZgzF/ns-desterro.jpg",
  "https://i.postimg.cc/DZ684TQY/ns-divina-providencia.jpg": "https://i.postimg.cc/jjj6SMrR/ns-divina-providencia.jpg",
  "/images/postimg/3R1d0Tjt_ns-dores-semana-santa.jpg": "https://i.postimg.cc/YSSNCdwM/ns-dores-semana-santa.jpg",
  "/images/santos/ext_c6d2e77e6e53.jpg": "https://i.postimg.cc/bvv0wmj8/ns-dores-setembro.jpg",
  "/images/santos/ext_863d0a3d4cca.jpg": "https://i.postimg.cc/mrr3gmGG/ns-estrela.jpg",
  "/images/santos/ext_3ccd321ec06e.jpg": "https://i.postimg.cc/Jhh3zpC9/ns-estrela-do-mar-pacifico.jpg",
  "/images/postimg/cH0vJH31_ns-fatima.jpg": "https://i.postimg.cc/k55NgTPz/ns-fatima.jpg",
  "/images/santos/ext_351507e102a9.png": "https://i.postimg.cc/nh2Yx6gg/ns-filipinas.png",
  "/images/postimg/52zyqvqY_ns-gloria.png": "https://i.postimg.cc/GmKJRZVM/ns-gloria.png",
  "/images/postimg/J7Ts1RzW_ns-gracas-cimbres.png": "https://i.postimg.cc/Bnpc3dkm/ns-gracas-cimbres.png",
  "/images/postimg/NfSLHbTw_ns-impossiveis.jpg": "https://i.postimg.cc/XYLcWTmQ/ns-impossiveis.jpg",
  "/images/postimg/bwnrHbHn_ns-itauna.png": "https://i.postimg.cc/qvwXr9SX/ns-itauna.png",
  "/images/postimg/RZthQfQc_ns-kibeho.png": "https://i.postimg.cc/GmKJRZVy/ns-kibeho.png",
  "https://i.postimg.cc/Y2XvptCK/ns-la-salette.jpg": "/images/postimg/7Z9M4pd5_ns-la-salette.jpg",
  "/images/postimg/ZRSdyHGJ_ns-la-vang.png": "https://i.postimg.cc/Z54F1T7P/ns-la-vang.png",
  "/images/santos/ext_01a2329d7cf2.jpg": "/images/postimg/7ZwMpxsS_ns-lagrimas.jpg",
  "/images/santos/ext_998bb7acda85.png": "https://i.postimg.cc/qv4X9kbn/ns-laus.png",
  "/images/postimg/J7Ts1Rzr_ns-loreto-1.png": "https://i.postimg.cc/13scL9Cz/ns-loreto-1.png",
  "/images/postimg/RF4W0Ftw_ns-lourdes.jpg": "https://i.postimg.cc/g2mqfYSG/ns-lourdes.jpg",
  "/images/santos/ext_28d5f4ac17bc.png": "https://i.postimg.cc/vZbLpQqF/ns-lujan.png",
  "/images/santos/ext_9e525e06f8cd.png": "/images/postimg/8PhmKFHT_ns-luz.png",
  "https://i.postimg.cc/sXsM2XWG/ns-mae-rainha.jpg": "https://i.postimg.cc/sDp46BcR/ns-mae-rainha.jpg",
  "https://i.postimg.cc/TYwWmp4b/ns-medianeira.jpg": "https://i.postimg.cc/yYqTyh0G/ns-medianeira.jpg",
  "/images/postimg/J7Ts1Rz8_ns-medjugorje.png": "https://i.postimg.cc/VLyFW9XF/ns-medjugorje.png",
  "/images/santos/ext_3c33639d5602.png": "/images/postimg/X7MgkK9f_ns-mel.png",
  "https://i.postimg.cc/kGhGwvpf/ns-merces.png": "https://i.postimg.cc/Kc3NTp3T/ns-merces.png",
  "https://i.postimg.cc/0ySjdmdn/ns-monte-serrat.png": "https://i.postimg.cc/SQYr91YJ/ns-monte-serrat.png",
  "/images/santos/ext_af6f599e5404.png": "https://i.postimg.cc/ZYvcNsvq/ns-naju-2.png",
  "/images/santos/ext_3e08927690ef.jpg": "/images/postimg/XNB851B0_ns-natividade.jpg",
  "https://i.postimg.cc/tCTVPYMY/ns-nazareth.png": "https://i.postimg.cc/pV5Zjc5N/ns-nazareth.png",
  "https://i.postimg.cc/Hsx75VhP/ns-neves.jpg": "https://i.postimg.cc/vTntdDwt/ns-neves.jpg",
  "https://i.postimg.cc/T1H1QJ40/ns-oceania-1.png": "/images/postimg/8cvmVsgd_ns-oceania-1.png",
  "https://i.postimg.cc/7Yffhj5V/ns-oceania-2.jpg": "/images/postimg/8cvmVsgL_ns-oceania-2.jpg",
  "https://i.postimg.cc/sDvvxbM4/ns-oceania-geral.jpg": "https://i.postimg.cc/C58sVdpD/ns-oceania-geral.jpg",
  "https://i.postimg.cc/KjY4nHJk/ns-patrocinio.png": "https://i.postimg.cc/NFXkwLv9/ns-patrocinio.png",
  "/images/santos/ext_ad74bfad4d61.jpg": "https://i.postimg.cc/hvm1qhRd/ns-paz-oceania.jpg",
  "/images/postimg/FznzGVB0_ns-pellevoisin.png": "https://i.postimg.cc/NFXkwLvy/ns-pellevoisin.png",
  "/images/postimg/cCdwPhh5_ns-penha.jpg": "https://i.postimg.cc/J0X5WtCz/ns-penha.jpg",
  "https://i.postimg.cc/jSf2QNQ7/ns-penha-sp.png": "https://i.postimg.cc/j5m49Pm5/ns-penha-sp.png",
  "/images/postimg/G3jkv0hd_ns-perpetuo-socorro.jpg": "https://i.postimg.cc/wvZQPLZB/ns-perpetuo-socorro.jpg",
  "https://i.postimg.cc/vBhcxs75/ns-piedade.jpg": "https://i.postimg.cc/vBktjfkd/ns-piedade.jpg",
  "https://i.postimg.cc/yYdS9kbX/ns-pilar.jpg": "https://i.postimg.cc/rmK9QQh7/ns-pilar.jpg",
  "https://i.postimg.cc/SQZnymxY/ns-primavera.jpg": "https://i.postimg.cc/BvhgTdCF/ns-primavera.jpg",
  "/images/postimg/RVyqHGfh_ns-quinche.jpg": "https://i.postimg.cc/s2ncYtJf/ns-quinche.jpg",
  "https://i.postimg.cc/nrnBN22P/ns-rainha.jpg": "https://i.postimg.cc/bvYg2z1Y/ns-rainha.jpg",
  "https://i.postimg.cc/Kz2Mgf6h/ns-rainha-paz.jpg": "https://i.postimg.cc/pLJkT9hJ/ns-rainha-paz.jpg",
  "https://i.postimg.cc/qMzzqWNw/ns-remedios.jpg": "/images/postimg/52Sp0HYt_ns-remedios.jpg",
  "/images/postimg/28VVyg1b_ns-revelacao.png": "https://i.postimg.cc/HkgBd0xy/ns-revelacao.png",
  "/images/santos/ext_03689add306a.png": "https://i.postimg.cc/8zStNd5C/ns-rocio.png",
  "https://i.postimg.cc/xC5cN2Gp/ns-rosa-mistica.jpg": "https://i.postimg.cc/mgs8B3DB/ns-rosa-mistica.jpg",
  "https://i.postimg.cc/VLddv2JT/ns-rosario-argentina.jpg": "https://i.postimg.cc/VvXnVTXF/ns-rosario-argentina.jpg",
  "https://i.postimg.cc/ZRxyP3mD/ns-sagrado-coracao.jpg": "https://i.postimg.cc/MKRdC3zs/ns-sagrado-coracao.jpg",
  "/images/santos/ext_866c3eb41075.png": "/images/santos/ext_c60691e10dc8.jpg",
  "https://i.postimg.cc/L4yJHm8R/ns-saude-agosto.png": "https://i.postimg.cc/wxnwbYYs/ns-saude-agosto.png",
  "https://i.postimg.cc/FznzGVBc/ns-sheshan.png": "https://i.postimg.cc/9XsLNHHF/ns-sheshan.png",
  "/images/santos/ext_b4f4536a0943.jpg": "https://i.postimg.cc/3rkLBJVk/ns-sheshan-1.jpg",
  "/images/santos/ext_bc1369569e13.png": "https://i.postimg.cc/ryDhJF3M/ns-sheshan-2.png",
  "/images/postimg/HnTXFzzq_ns-sheshan-3.png": "https://i.postimg.cc/ZYWfcK25/ns-sheshan-3.png",
  "/images/postimg/bNssr4Zb_ns-soufanieh.jpg": "https://i.postimg.cc/8k7yHP30/ns-soufanieh.jpg",
  "/images/santos/ext_49cd6b610826.png": "https://i.postimg.cc/RqrJ1T8w/ns-walsingham.png",
  "/images/postimg/d3S3njxj_oceania-icon.jpg": "https://i.postimg.cc/xqrNGP7N/oceania-icon.jpg",
  "https://i.postimg.cc/2jH1zCS5/sagrada-familia.jpg": "https://i.postimg.cc/RqrJ1T80/sagrada-familia.jpg",
  "https://i.postimg.cc/FKjfmc7P/santa-ana.jpg": "https://i.postimg.cc/bdXS0RMz/santa-ana.jpg",
  "/images/postimg/LXp1ZDc5_santa-barbara.jpg": "https://i.postimg.cc/pyN5QB7x/santa-barbara.jpg",
  "/images/postimg/5twH1vXt_santa-bibiana.jpg": "/images/postimg/c6qt7cjS_santa-bibiana.jpg",
  "/images/santos/ext_3182b58190d2.png": "https://i.postimg.cc/WzqJJy5H/santa-brigida.png",
  "https://i.postimg.cc/W1Zz6r6p/santa-brigida-irlanda.png": "https://i.postimg.cc/j2nJJ1MZ/santa-brigida-irlanda.png",
  "/images/postimg/XN2rVnYw_santa-catarina-ricci.png": "https://i.postimg.cc/3N0DDqtt/santa-catarina-ricci.png",
  "/images/postimg/02FrwZmk_santa-eulalia.png": "https://i.postimg.cc/B6VKb3B7/santa-eulalia.png",
  "/images/postimg/7Yffhj5g_santa-juliana.png": "https://i.postimg.cc/mD5Hk4yd/santa-juliana.png",
  "/images/santos/ext_abf220cd3bac.jpg": "https://i.postimg.cc/QtyTCDJM/santo-ambrosio.jpg",
  "/images/santos/ext_6d1a63a04b7e.jpg": "https://i.postimg.cc/3RRG3Nm0/santo-andre-bobola.jpg",
  "/images/santos/ext_db57659f05ec.jpg": "https://i.postimg.cc/MTTBzHVH/santo-eloi.jpg",
  "/images/postimg/3JSmbgvb_sao-bento.png": "https://i.postimg.cc/j2nJJ18R/sao-bento.png",
  "/images/postimg/W3vkJ8BT_sao-bernardino-sena.jpg": "https://i.postimg.cc/TPTmHCPQ/sao-bernardino-sena.jpg",
  "https://i.postimg.cc/bNssr4GX/sao-bras.jpg": "/images/postimg/8CwW8MFm_sao-bras.jpg",
  "/images/postimg/7hLbgWm6_sao-damaso.jpg": "https://i.postimg.cc/Sx6CrwkZ/sao-damaso.jpg",
  "https://i.postimg.cc/ydsDNdRR/sao-francisco-xavier.jpg": "https://i.postimg.cc/3xXmBPYS/sao-francisco-xavier.jpg",
  "/images/santos/ext_0a8e009f62d5.png": "https://i.postimg.cc/6QzRsn7h/sao-joao-brito.png",
  "/images/santos/ext_82f07150ad7a.png": "https://i.postimg.cc/4NhzKYM1/sao-joao-diego.png",
  "/images/santos/ext_1bdf4ea9cb5c.jpg": "https://i.postimg.cc/y8400V4h/sao-joao-i.jpg",
  "/images/postimg/3xkmMdXV_sao-joao-nepomuceno.jpg": "https://i.postimg.cc/YCKQQpKx/sao-joao-nepomuceno.jpg",
  "/images/santos/ext_e303d953a24c.jpg": "https://i.postimg.cc/vH6W14jf/sao-nicolau.jpg",
  "/images/postimg/4dsY3dcZ_sao-pascoal-bailao.jpg": "/images/postimg/8PrhF73p_sao-pascoal-bailao.jpg",
  "/images/postimg/DwG0dsdS_sao-paulo-miki.png": "https://i.postimg.cc/kMHQXQj9/sao-paulo-miki.png",
  "/images/postimg/59pC6wnj_sao-pedro-celestino.jpg": "https://i.postimg.cc/dQf2t25z/sao-pedro-celestino.jpg",
  "/images/santos/ext_e61995aecb8a.jpg": "https://i.postimg.cc/XNPf7fs1/sao-sabas.jpg",
  "/images/santos/ext_30117bb24b8f.jpg": "https://i.postimg.cc/KcWPvP0s/sao-valeriano.jpg",
  "https://i.postimg.cc/ydsDNdRy/visitacao-ns.jpg": "https://i.postimg.cc/J7FN4NpF/visitacao-ns.jpg"
};

function getHighResUrl(url: string): string {
  if (!url) return '';
  return HIGH_RES_MAPPING[url] || url;
}

function cleanInitialPrayer(html: string): string {
  if (!html) return '';

  let cleaned = html;

  // 1. Remover parágrafos de indicação litúrgica de sinal da cruz
  cleaned = cleaned.replace(/<p[^>]*>\s*Fazer o sinal da cruz\.?\s*<\/p>/gi, '');
  cleaned = cleaned.replace(/<p[^>]*>\s*Inicia-se com o Sinal da Cruz[^<]*<\/p>/gi, '');
  cleaned = cleaned.replace(/<p[^>]*>\s*Pelo Sinal da Santa Cruz\s*[♱✞]?\s*<br\s*\/?>\s*Vinde Espírito Santo\s*[❦]?\s*<\/p>/gi, '');
  cleaned = cleaned.replace(/<p[^>]*>\s*Pelo Sinal da Santa Cruz\s*[♱✞]?\s*<br\s*\/?>\s*Em nome do Pai[^<]*<\/p>/gi, '');

  // 2. Remover fórmulas do Sinal da Cruz (ex: "Pelo sinal da Santa Cruz, livra-nos/livrai-me... Amém.")
  cleaned = cleaned.replace(/<p[^>]*>\s*[♱✞]?\s*Pelo sinal da Santa Cruz[^<]*<\/p>/gi, '');
  cleaned = cleaned.replace(/<p[^>]*>\s*[♱✞]?\s*Em nome do Pai,?\s*[♱✞]?\s*(?:e\s*)?do Filho\s*[♱✞]?\s*e\s*do\s*[♱✞]?\s*Espírito Santo\.?\s*Amém\.?\s*<\/p>/gi, '');
  cleaned = cleaned.replace(/<p[^>]*>\s*Comecemos,?\s*Em nome do Pai[^<]*<\/p>/gi, '');

  // 3. Remover títulos órfãos cuja única finalidade era introduzir o Sinal da Cruz já removido
  cleaned = cleaned.replace(/<h[3-6][^>]*>\s*Sinal da Cruz\s*<\/h[3-6]>/gi, '');
  cleaned = cleaned.replace(/<h[3-6][^>]*>\s*(?:Início da Novena|Oração Inicial(?:\s*\([^)]*\))?|Oração preparatória)\s*<\/h[3-6]>(?=\s*(?:<div[^>]*>)?\s*<h[3-6])/gi, '');
  cleaned = cleaned.replace(/<h[3-6][^>]*>\s*(?:Início da Novena|Oração Inicial(?:\s*\([^)]*\))?|Oração preparatória)\s*<\/h[3-6]>(?=\s*<div\s+class="[^"]*(?:bg-|rounded|prayer-block))/gi, '');

  // 4. Remover divs vazias que possam ter sobrado
  cleaned = cleaned.replace(/<div[^>]*>\s*<\/div>/gi, '');
  cleaned = cleaned.replace(/<div class="prayer-block">\s*<\/div>/gi, '');

  // 5. Verificar se sobrou conteúdo textual real (não apenas tags vazias)
  const textOnly = cleaned.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim();
  if (textOnly.length === 0) {
    return '';
  }

  return cleaned.trim();
}

export default function NovenaDisplay({ saint, novena, theme, setTheme, onSwitchNovena }: { saint?: Saint; novena?: Novena; theme: Theme; setTheme: (theme: Theme | ((prev: Theme) => Theme)) => void; onSwitchNovena?: (id: string) => void; }) {
  const autoHeightPlugin = useMemo(() => AutoHeight(), []);
  const [animationState, setAnimationState] = useState<'idle' | 'out' | 'in'>('idle');
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const [selectedVersionId, setSelectedVersionId] = useState<string>('tradicional');
  const activeVersion: NovenaVersion | null =
    novena?.versions?.find(v => v.id === selectedVersionId) ?? null;
  const days = activeVersion?.days ?? novena?.days ?? [];
  const [completedDays, setCompletedDays] = useState<Record<number, boolean>>({});
  const [isChanging, setIsChanging] = useState(false);
  const [currentOfficialDayIndex, setCurrentOfficialDayIndex] = useState<number | null>(null);

  const [alertInfo, setAlertInfo] = useState<{ title: string, description: React.ReactNode } | null>(null);
  const [isAlertExpanded, setIsAlertExpanded] = useState(false);
  const [isAutoDisplay, setIsAutoDisplay] = useState(false);
  const [showRoseRain, setShowRoseRain] = useState<boolean>(true);
  const [activePrayerId, setActivePrayerId] = useState<string | null>(null);
  const [isPrayerModalOpen, setIsPrayerModalOpen] = useState(false);

  const openPrayerModal = useCallback((prayerId: string) => {
    setActivePrayerId(prayerId);
    setIsPrayerModalOpen(true);
  }, []);

  const isAlertExpandedRef = useRef(isAlertExpanded);
  useEffect(() => {
    isAlertExpandedRef.current = isAlertExpanded;
  }, [isAlertExpanded]);

  const headerRef = useRef<HTMLElement>(null);
  const alertTimerRef = useRef<NodeJS.Timeout | null>(null);
  const dwellTimerRef = useRef<NodeJS.Timeout | null>(null);
  const hasUserClosedManuallyRef = useRef<boolean>(false);
  const lastScrollYRef = useRef<number>(0);
  const lastScrollTimeRef = useRef<number>(Date.now());
  const lastSaintIdRef = useRef<string | null>(null);
  const alertContainerRef = useRef<HTMLDivElement>(null);
  const novenaContentRef = useRef<HTMLDivElement>(null);

  // Verifica se o cabeçalho/bloco inicial da novena está visível e em foco na tela
  const isHeaderInView = useCallback(() => {
    const el = headerRef.current || (typeof document !== 'undefined' ? document.getElementById('novena-header') : null);
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    return rect.bottom > 140 && rect.top < vh * 0.85;
  }, []);

  // Verifica se o usuário rolou a página além do cabeçalho da novena para baixo
  const hasScrolledPastHeader = useCallback(() => {
    const el = headerRef.current || (typeof document !== 'undefined' ? document.getElementById('novena-header') : null);
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    return rect.bottom <= 120;
  }, []);

  // Função para acionar a expansão automática inteligente da dica
  const triggerAutoExpand = useCallback(() => {
    if (isAlertExpandedRef.current || hasUserClosedManuallyRef.current) return;

    setIsAlertExpanded(true);
    setIsAutoDisplay(true);

    if (alertTimerRef.current) clearTimeout(alertTimerRef.current);
    alertTimerRef.current = setTimeout(() => {
      // Se o usuário rolou além do cabeçalho, não recolhe para evitar salto de layout
      if (hasScrolledPastHeader()) {
        setIsAutoDisplay(false);
        alertTimerRef.current = null;
        return;
      }
      setIsAlertExpanded(false);
      setIsAutoDisplay(false);
      alertTimerRef.current = null;
    }, 12000);
  }, [hasScrolledPastHeader]);

  const startDwellTimer = useCallback(() => {
    if (dwellTimerRef.current) clearTimeout(dwellTimerRef.current);
    dwellTimerRef.current = setTimeout(() => {
      if (
        isHeaderInView() &&
        !isAlertExpandedRef.current &&
        !hasUserClosedManuallyRef.current
      ) {
        triggerAutoExpand();
      }
      dwellTimerRef.current = null;
    }, 2000);
  }, [isHeaderInView, triggerAutoExpand]);

  // Recurso inteligente: expande se o usuário ficar parado ou passar lentamente pelo bloco inicial (2s)
  // Caso passe rápido, cancela a expansão. Se retornar ao início e ficar 2s, expande também.
  useEffect(() => {
    if (!saint?.startDate) return;

    const el = headerRef.current || (typeof document !== 'undefined' ? document.getElementById('novena-header') : null);

    // Se já estiver visível no momento do carregamento ou seleção
    if (isHeaderInView() && !isAlertExpandedRef.current && !hasUserClosedManuallyRef.current) {
      startDwellTimer();
    }

    let observer: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry.isIntersecting) {
            if (!isAlertExpandedRef.current && !hasUserClosedManuallyRef.current && !dwellTimerRef.current) {
              startDwellTimer();
            }
          } else {
            if (dwellTimerRef.current) {
              clearTimeout(dwellTimerRef.current);
              dwellTimerRef.current = null;
            }
          }
        },
        { threshold: 0.25 }
      );
      observer.observe(el);
    }

    const handleScroll = () => {
      if (typeof window === 'undefined') return;

      const currentY = window.scrollY;
      const currentTime = Date.now();
      const timeDelta = Math.max(1, currentTime - lastScrollTimeRef.current);
      const distance = Math.abs(currentY - lastScrollYRef.current);
      const speed = distance / timeDelta; // px/ms

      lastScrollYRef.current = currentY;
      lastScrollTimeRef.current = currentTime;

      // Se desceu além do cabeçalho e havia timer de auto-fechar, cancela para não saltar o layout
      if (hasScrolledPastHeader() && alertTimerRef.current) {
        clearTimeout(alertTimerRef.current);
        alertTimerRef.current = null;
        setIsAutoDisplay(false);
      }

      // Se navegou para longe do cabeçalho (> 200px abaixo), reseta o fechamento manual
      // para que ao voltar ao topo e ficar 2s, possa re-expandir
      const headerEl = headerRef.current || document.getElementById('novena-header');
      if (headerEl) {
        const rect = headerEl.getBoundingClientRect();
        if (rect.bottom < -150) {
          hasUserClosedManuallyRef.current = false;
        }
      }

      const inView = isHeaderInView();

      if (!inView) {
        if (dwellTimerRef.current) {
          clearTimeout(dwellTimerRef.current);
          dwellTimerRef.current = null;
        }
      } else {
        if (isAlertExpandedRef.current || hasUserClosedManuallyRef.current) {
          if (dwellTimerRef.current) {
            clearTimeout(dwellTimerRef.current);
            dwellTimerRef.current = null;
          }
          return;
        }

        // Se estiver passando rápido pelo cabeçalho (speed > 0.8 px/ms), cancela
        if (speed > 0.8) {
          if (dwellTimerRef.current) {
            clearTimeout(dwellTimerRef.current);
            dwellTimerRef.current = null;
          }
        } else {
          // Passagem lenta ou parado: inicia/mantém contagem de 2s se ainda não ativa
          if (!dwellTimerRef.current) {
            startDwellTimer();
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      if (dwellTimerRef.current) clearTimeout(dwellTimerRef.current);
    };
  }, [saint?.id, isHeaderInView, hasScrolledPastHeader, startDwellTimer]);

  useEffect(() => {
    if (!saint) return;

    // Reset alert state somente se o santo mudou de fato
    if (saint.id !== lastSaintIdRef.current) {
      lastSaintIdRef.current = saint.id;
      setIsAlertExpanded(false);
      setIsAutoDisplay(false);
      hasUserClosedManuallyRef.current = false;
      if (alertTimerRef.current) {
        clearTimeout(alertTimerRef.current);
        alertTimerRef.current = null;
      }
      if (dwellTimerRef.current) {
        clearTimeout(dwellTimerRef.current);
        dwellTimerRef.current = null;
      }
    }

    if (saint.startDate) {
      const todayOnlyDate = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());

      const [startDayStr, startMonthStr] = saint.startDate.split('/');
      const [endDayStr, endMonthStr] = saint.endDate.split('/');
      const startMonth = Number(startMonthStr);
      const endMonth = Number(endMonthStr);

      let startD = new Date(todayOnlyDate.getFullYear(), startMonth - 1, Number(startDayStr));
      let endD = new Date(todayOnlyDate.getFullYear(), endMonth - 1, Number(endDayStr));

      if (endMonth < startMonth) {
        if (todayOnlyDate.getMonth() < 6) {
          startD.setFullYear(todayOnlyDate.getFullYear() - 1);
        } else {
          endD.setFullYear(todayOnlyDate.getFullYear() + 1);
        }
      }

      const isQuaresmaSaoMiguel = saint.id === 'quaresma_sao_miguel';
      const isSundayToday = todayOnlyDate.getDay() === 0;

      let officialDayIdx: number | null = null;
      let diffStart = 0;
      let diffEnd = 0;

      if (isQuaresmaSaoMiguel) {
        // Na Quaresma de São Miguel Arcanjo NÃO se contam os domingos nos 40 dias de penitência
        if (todayOnlyDate >= startD && todayOnlyDate <= endD) {
          if (isSundayToday) {
            // Aos domingos não há contagem de dia da Quaresma
            officialDayIdx = null;
          } else {
            let nonSundayCount = 0;
            let cur = new Date(startD);
            while (cur <= todayOnlyDate) {
              if (cur.getDay() !== 0) {
                nonSundayCount++;
              }
              cur.setDate(cur.getDate() + 1);
            }
            officialDayIdx = Math.min(nonSundayCount - 1, 39);
          }
        }
        diffStart = Math.ceil((todayOnlyDate.getTime() - startD.getTime()) / (1000 * 60 * 60 * 24));
        diffEnd = Math.ceil((endD.getTime() - todayOnlyDate.getTime()) / (1000 * 60 * 60 * 24));
      } else {
        diffStart = Math.ceil((todayOnlyDate.getTime() - startD.getTime()) / (1000 * 60 * 60 * 24));
        diffEnd = Math.ceil((endD.getTime() - todayOnlyDate.getTime()) / (1000 * 60 * 60 * 24));

        if (diffStart >= 0 && diffStart < (novena?.days?.length || 9)) {
          officialDayIdx = diffStart;
        } else {
          officialDayIdx = null;
        }
      }

      setCurrentOfficialDayIndex(officialDayIdx);

      // Detectar se é trezena ou quaresma baseado no título
      const isTrezena = novena?.novenaTitle?.toLowerCase().includes('trezena');
      const devocaoLabel = isQuaresmaSaoMiguel ? 'quaresma' : (isTrezena ? 'trezena' : 'novena');
      const devocaoLabelCap = isQuaresmaSaoMiguel ? 'Quaresma' : (isTrezena ? 'Trezena' : 'Novena');

      let title = "";
      let description: React.ReactNode = "";

      if (isQuaresmaSaoMiguel && todayOnlyDate >= startD && todayOnlyDate <= endD && isSundayToday) {
        title = "Domingo — Dia do Senhor";
        description = <>Hoje é domingo: na tradição católica, <strong>não se conta o domingo</strong> nos 40 dias de penitência da Quaresma de São Miguel. É dia de júbilo e descanso espiritual!</>;
      } else if (isQuaresmaSaoMiguel && officialDayIdx !== null) {
        if (officialDayIdx === 0) {
          title = "Inicia Hoje!";
          description = `A Quaresma de São Miguel Arcanjo começou oficialmente hoje (40 dias de combate espiritual, sem contar os domingos).`;
        } else if (officialDayIdx === 39) {
          title = "Último dia (40º Dia)";
          description = <>Atenção: hoje é o <strong>40º e último dia</strong> da Quaresma de São Miguel Arcanjo antes da grande festa dos Santos Arcanjos.</>;
        } else {
          title = "Quaresma em andamento";
          description = <>A Quaresma de São Miguel está hoje no <strong>{officialDayIdx + 1}º dia</strong> (desconsiderando os domingos). Junte-se às orações!</>;
        }
      } else if (diffStart === 0) {
        title = "Inicia Hoje!";
        description = `Esta ${devocaoLabel} começou oficialmente hoje. É o momento perfeito para iniciá-la.`;
      } else if (diffEnd === 0) {
        title = `Último dia (${diffStart + 1}º Dia)`;
        description = <>Atenção: hoje é o último dia oficial (<strong>{diffStart + 1}º Dia</strong>) desta {devocaoLabel} antes da sua grande festa.</>;
      } else if (diffStart > 0 && diffEnd > 0) {
        title = `${devocaoLabelCap} em andamento`;
        description = <>A {devocaoLabel} está atualmente no <strong>{diffStart + 1}º dia</strong>. Junte-se às orações!</>;
      } else {
        title = "Aviso";
        description = isQuaresmaSaoMiguel
          ? <>A data oficial inicia em <strong>{saint.startDate}</strong> (até 29/09, sem contar os domingos), mas você pode rezar em qualquer época do ano!</>
          : <>A data oficial inicia em <strong>{saint.startDate}</strong>, mas você pode iniciar e rezar esta {devocaoLabel} em qualquer época ou momento!</>;
      }

      setAlertInfo({ title, description });
    }
  }, [saint, novena]);



  const onSelect = useCallback(() => {
    if (!api) return;
    const newCurrent = api.selectedScrollSnap();
    setCurrent(newCurrent);
    if (saint && typeof window !== 'undefined') {
      const storageKey = `novena_current_day_${saint.id}_${selectedVersionId}`;
      localStorage.setItem(storageKey, newCurrent.toString());
    }
  }, [api, saint, selectedVersionId]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const activeId = saint?.id;
    const activeTitle = saint?.name;
    if (!activeId || !activeTitle) return;
    localStorage.setItem(
      'csbsb_active_novena',
      JSON.stringify({ id: activeId, title: activeTitle })
    );
    window.dispatchEvent(new Event('csbsb-active-novena-changed'));
  }, [saint?.id, saint?.name]);

  const scrollTo = useCallback((index: number) => {
    api?.scrollTo(index);
  }, [api]);

  useEffect(() => {
    if (novena) {
      setIsChanging(true);
      setAnimationState('out');

      const outTimer = setTimeout(() => {
        setAnimationState('in');
        setIsChanging(false);
        if (api) {
          if (saint && typeof window !== 'undefined') {
            const storageKey = `novena_current_day_${saint.id}_${selectedVersionId}`;
            const completedKey = `novena_completed_${saint.id}_${selectedVersionId}`;
            const datesKey = `novena_completed_dates_${saint.id}_${selectedVersionId}`;

            const saved = localStorage.getItem(storageKey);
            let targetIndex = 0;
            if (saved !== null) {
              const savedIndex = parseInt(saved, 10);
              if (!isNaN(savedIndex) && savedIndex >= 0) {
                targetIndex = savedIndex;
              }
            }

            // Lógica do relógio: se o dia foi marcado como concluído antes da meia-noite (data anterior a hoje):
            const completedRaw = localStorage.getItem(completedKey);
            const datesRaw = localStorage.getItem(datesKey);
            if (completedRaw && datesRaw) {
              try {
                const completedObj: Record<number, boolean> = JSON.parse(completedRaw);
                const datesObj: Record<number, string> = JSON.parse(datesRaw);
                const todayStr = new Date().toLocaleDateString('en-CA'); // 'YYYY-MM-DD' no fuso local

                if (completedObj[targetIndex] && datesObj[targetIndex] && datesObj[targetIndex] < todayStr) {
                  const totalDays = novena?.days?.length || 9;
                  if (targetIndex + 1 < totalDays) {
                    targetIndex = targetIndex + 1;
                    localStorage.setItem(storageKey, targetIndex.toString());
                  }
                }
              } catch (e) {
                // fallback seguro
              }
            }

            api.scrollTo(targetIndex, true);
            setCurrent(targetIndex);
          } else {
            api.scrollTo(0, true);
          }
        }
      }, 400); // Wait a bit more for scroll sync

      const inTimer = setTimeout(() => {
        setAnimationState('idle');
      }, 400 + 600);

      return () => {
        clearTimeout(outTimer);
        clearTimeout(inTimer);
      };
    }
  }, [saint, novena, api, selectedVersionId]);

  // Reset version when novena changes
  useEffect(() => {
    setSelectedVersionId('tradicional');
  }, [saint]);

  // Handle completed days state
  useEffect(() => {
    if (saint && typeof window !== 'undefined') {
      const storageKey = `novena_completed_${saint.id}_${selectedVersionId}`;
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        try {
          setCompletedDays(JSON.parse(saved));
        } catch (e) {
          setCompletedDays({});
        }
      } else {
        setCompletedDays({});
      }
    }
  }, [saint, selectedVersionId]);

  const toggleCompleted = useCallback((index: number) => {
    setCompletedDays(prev => {
      const isNowCompleted = !prev[index];
      const newState = { ...prev, [index]: isNowCompleted };
      if (saint && typeof window !== 'undefined') {
        const storageKey = `novena_completed_${saint.id}_${selectedVersionId}`;
        localStorage.setItem(storageKey, JSON.stringify(newState));

        // Registra data da conclusão no fuso local para virada de meia-noite
        const datesKey = `novena_completed_dates_${saint.id}_${selectedVersionId}`;
        const savedDatesRaw = localStorage.getItem(datesKey);
        let datesObj: Record<number, string> = {};
        if (savedDatesRaw) {
          try {
            datesObj = JSON.parse(savedDatesRaw);
          } catch (e) { }
        }

        if (isNowCompleted) {
          datesObj[index] = new Date().toLocaleDateString('en-CA'); // 'YYYY-MM-DD'
        } else {
          delete datesObj[index];
        }
        localStorage.setItem(datesKey, JSON.stringify(datesObj));
        const currentSaintId = saint.id;
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('novena-progress-updated', { detail: { novenaId: currentSaintId } }));
        }, 0);
      }

      // Se concluiu todos os dias da novena, faz rolagem suave até o bloco de parabéns!
      if (isNowCompleted) {
        const totalCompleted = Object.values(newState).filter(Boolean).length;
        if (totalCompleted === days.length && days.length > 0) {
          setTimeout(() => {
            const congratsElement = document.getElementById(`novena-opening-card-${index}`) || novenaContentRef.current;
            if (congratsElement) {
              congratsElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }, 150);
        }
      }

      return newState;
    });
  }, [saint, selectedVersionId, days.length]);

  // Monitor do relógio: às 00:00, se a novena foi marcada como concluída antes, pula pro próximo dia automaticamente
  useEffect(() => {
    if (!saint || !novena || !api || typeof window === 'undefined') return;

    let midnightTimeout: NodeJS.Timeout;

    const scheduleMidnightCheck = () => {
      const now = new Date();
      const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1);
      const msUntilMidnight = Math.max(1000, nextMidnight.getTime() - now.getTime());

      midnightTimeout = setTimeout(() => {
        const currentSnap = api.selectedScrollSnap();
        const completedKey = `novena_completed_${saint.id}_${selectedVersionId}`;
        const currentKey = `novena_current_day_${saint.id}_${selectedVersionId}`;
        const totalCount = novena.versions?.find(v => v.id === selectedVersionId)?.days?.length ?? novena.days?.length ?? 9;

        const completedRaw = localStorage.getItem(completedKey);
        if (completedRaw) {
          try {
            const completedObj: Record<number, boolean> = JSON.parse(completedRaw);
            // Pula exclusivamente se o dia atual foi marcado como concluído
            if (completedObj[currentSnap] && currentSnap + 1 < totalCount) {
              const nextDay = currentSnap + 1;
              localStorage.setItem(currentKey, nextDay.toString());
              api.scrollTo(nextDay);
              setCurrent(nextDay);
            }
          } catch (e) { }
        }

        scheduleMidnightCheck();
      }, msUntilMidnight);
    };

    scheduleMidnightCheck();

    return () => {
      if (midnightTimeout) clearTimeout(midnightTimeout);
    };
  }, [saint, novena, api, selectedVersionId]);



  const syncActiveSlideHeight = useCallback(() => {
    if (!api) return;
    const slideNodes = api.slideNodes();
    const currentIndex = api.selectedScrollSnap();
    const currentSlide = slideNodes[currentIndex];
    const container = api.containerNode();
    if (currentSlide && container) {
      const contentEl = (currentSlide.firstElementChild as HTMLElement) || currentSlide;
      const height = contentEl.getBoundingClientRect().height || contentEl.offsetHeight;
      if (height > 0) {
        container.style.height = `${Math.ceil(height)}px`;
      }
    }
  }, [api]);

  useEffect(() => {
    if (!api) {
      return;
    }
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());
    syncActiveSlideHeight();
    api.on("select", onSelect);
    api.on("select", syncActiveSlideHeight);
    api.on("reInit", syncActiveSlideHeight);
    window.addEventListener("resize", syncActiveSlideHeight);

    return () => {
      api.off("select", onSelect);
      api.off("select", syncActiveSlideHeight);
      api.off("reInit", syncActiveSlideHeight);
      window.removeEventListener("resize", syncActiveSlideHeight);
    };
  }, [api, onSelect, syncActiveSlideHeight]);

  // Garante que o carrossel re-inicialize e recalcule as alturas ao trocar de novena, versão ou dia
  useEffect(() => {
    if (!api) return;
    const timer = setTimeout(() => {
      api.reInit();
      syncActiveSlideHeight();
    }, 80);
    return () => clearTimeout(timer);
  }, [api, days, selectedVersionId, saint?.id, current, isChanging, syncActiveSlideHeight]);

  // O localStorage.setItem para o current day foi movido para o onSelect
  // para evitar sobrescrever o estado ao trocar de santo (quando current ainda é do santo anterior).

  const copyNovenaText = () => {
    if (!novena) return;

    const stripHtml = (html: string) => {
      let text = html
        .replace(/<p[^>]*>/g, '\n')
        .replace(/<\/p>/g, '\n')
        .replace(/<br\s*\/?>/g, '\n')
        .replace(/<h4[^>]*>/g, '\n\n')
        .replace(/<\/h4>/g, '\n')
        .replace(/<[^>]*>/g, '');

      text = text
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'");

      return text.split('\n').map(line => line.trim()).filter(line => line.length > 0).join('\n');
    };

    let fullText = `*${novena.novenaTitle.toUpperCase()}*\n\n`;
    fullText += `Pelo Sinal da Santa cruz ♱\nVinde Espírito santo ❦\n\n`;

    if (novena.initialPrayer) {
      fullText += `*ORAÇÃO INICIAL*\n\n${stripHtml(novena.initialPrayer)}\n\n`;
    }

    novena.days.forEach((day, index) => {
      fullText += `*${day.day.toUpperCase()} - ${day.title.toUpperCase()}*\n\n${stripHtml(day.content)}\n\n`;
    });

    if (novena.finalPrayer) {
      fullText += `*ORAÇÃO FINAL*\n\n${stripHtml(novena.finalPrayer)}\n\n`;
    }

    fullText += `\n_Fonte: Portal Corações Sagrados_`;

    navigator.clipboard.writeText(fullText).then(() => {
      alert('Texto completo da novena copiado com sucesso!');
    }).catch(err => {
      console.error('Erro ao copiar texto:', err);
    });
  };

  const scrollToNovenaStart = () => {
    if (novenaContentRef.current) {
      novenaContentRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };


  if (!novena || !saint) {
    return (
      <main className="flex flex-col items-center justify-center p-12 md:p-16 text-center bg-white/50 dark:bg-stone-900/40 backdrop-blur-sm border-2 border-dashed border-stone-300 hover:border-stone-400 dark:border-stone-600 rounded-3xl shadow-xs transition-all duration-300">
        <div className="font-headline text-5xl text-primary/60 mb-4 animate-pulse">✝</div>
        <h2 className="font-headline text-2xl tracking-wide text-stone-800 dark:text-stone-100">Bem-vindo ao Portal Corações Sagrados</h2>
        <p className="mt-2 text-muted-foreground max-w-md text-sm md:text-base text-stone-600 dark:text-stone-300">
          Selecione uma novena na barra acima para iniciar sua jornada de oração e reflexão.
        </p>
      </main>
    );
  }

  const { novenaTitle, description } = novena;
  const initialPrayer = activeVersion?.initialPrayer ?? novena.initialPrayer;
  const finalPrayer = activeVersion?.finalPrayer ?? novena.finalPrayer;

  const completedCount = Object.values(completedDays).filter(Boolean).length;
  const progress = (completedCount / (days.length || 1)) * 100;
  const isAllCompleted = completedCount === days.length && days.length > 0;

  const handleResetNovena = () => {
    if (saint && typeof window !== 'undefined') {
      const storageKey = `novena_completed_${saint.id}_${selectedVersionId}`;
      const datesKey = `novena_completed_dates_${saint.id}_${selectedVersionId}`;
      localStorage.removeItem(storageKey);
      localStorage.removeItem(datesKey);
      setCompletedDays({});
      window.dispatchEvent(new CustomEvent('novena-progress-updated', { detail: { novenaId: saint.id } }));
      api?.scrollTo(0);
      setCurrent(0);
      setTimeout(() => {
        scrollToNovenaStart();
      }, 100);
    }
  };

  const isLightTheme = theme === 'theme-light-gray';
  const isRedTheme = theme === 'theme-red';

  const getAnimationClass = () => {
    switch (animationState) {
      case 'out': return 'animate-fade-out';
      case 'in': return 'animate-fade-in';
      default: return '';
    }
  }

  const arrowClasses = isLightTheme
    ? "text-primary border-primary/50 hover:bg-primary hover:text-white"
    : "text-primary border-primary/50 hover:bg-primary hover:text-white";

  const isSpecialNovena = days.length === 2 && (days[0].title === 'Oração da Novena' || days[1].title === 'Breve história da Apresentação');
  const isQuaresma = Boolean(
    saint?.id === 'quaresma_sao_miguel' ||
    novena?.novenaTitle?.toLowerCase().includes('quaresma') ||
    saint?.name?.toLowerCase().includes('quaresma')
  );
  const isTrezena = Boolean(novena?.novenaTitle?.toLowerCase().includes('trezena'));
  const devocaoType = isQuaresma ? 'Quaresma' : (isTrezena ? 'Trezena' : 'Novena');

  const proseClasses = cn(
    "prose max-w-none prose-blockquote:text-inherit",
    isLightTheme ? "text-stone-800" : "text-white",
    isLightTheme ? "prose-blockquote:text-primary/90" : "prose-blockquote:text-white/90",
    isLightTheme ? "[&_.litany-response]:text-primary/90" : "[&_.litany-response]:text-white/80"
  );


  const isSantaTerezinha = Boolean(
    saint?.id === 'teresinha' ||
    saint?.id === 'santa_teresinha' ||
    novena?.novenaTitle?.toLowerCase().includes('terezinha') ||
    novena?.novenaTitle?.toLowerCase().includes('teresinha')
  );

  return (
    <main
      id="main-card"
      className={cn(
        'main-card glass-card rounded-3xl p-6 md:p-10 relative shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col gap-6 transition-all duration-700',
        themeClasses[theme],
        theme,
        getAnimationClass(),
        isSantaTerezinha && 'ring-2 ring-rose-400/50 shadow-[0_20px_60px_rgba(225,29,72,0.28)]'
      )}
      style={theme === 'theme-green' ? { backgroundColor: '#011a11', color: 'white' } : undefined}
    >
      {/* === Efeito de Rosas Decorativas e Animação de Pétalas Caindo para Santa Terezinha === */}
      {isSantaTerezinha && (
        <>
          <SantaTerezinhaRosesOverlay />
          <FallingRosePetals isActive={showRoseRain} />
        </>
      )}

      {/* === Blurred image background for the entire card === */}
      {saint && (
        <>
          <img
            src={getProxiedImageUrl((novena as any)?.image || saint.imageUrl)}
            alt=""
            aria-hidden
            className="absolute inset-0 w-full h-full object-cover blur-[50px] opacity-40 pointer-events-none transition-all duration-1000"
            style={{ objectPosition: (novena as any)?.imageObjectPosition || (saint as any)?.imageObjectPosition || 'center' }}
          />
          <div className={cn('absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/60 pointer-events-none', themeGradientOverlay[theme])} />
        </>
      )}

      <div className="flex items-center justify-between relative z-50 w-full px-2">
        <div className="flex items-center gap-2">
          <Button
            onClick={copyNovenaText}
            variant="ghost"
            size="icon"
            className={cn(
              'rounded-full h-9 w-9 sm:h-10 sm:w-10 shrink-0 border-2 bg-white/10 backdrop-blur-md transition-all hover:scale-110 active:scale-95 flex items-center justify-center',
              theme === 'theme-light-gray' || theme === 'theme-default'
                ? 'border-stone-200 hover:bg-black/5 text-stone-600'
                : 'border-white/20 hover:bg-white/10 text-white'
            )}
            title={days.length === 1 ? 'Copiar oração' : `Copiar texto dos ${days.length} dias`}
          >
            <Copy className="w-4 h-4 sm:w-5 sm:h-5" />
          </Button>

          {isSantaTerezinha && (
            <button
              onClick={() => setShowRoseRain(prev => !prev)}
              className={cn(
                "h-9 sm:h-10 px-3 sm:px-3.5 rounded-full text-xs font-semibold border backdrop-blur-md transition-all flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer shrink-0",
                showRoseRain
                  ? "bg-rose-500/25 text-white border-rose-300/60 hover:bg-rose-500/35 ring-1 ring-rose-400/50"
                  : "bg-white/15 text-stone-200 border-white/25 hover:bg-white/25"
              )}
              title={showRoseRain ? "Pausar chuva de pétalas vermelhas" : "Ativar chuva de pétalas vermelhas"}
            >
              <span className="text-sm">🌹</span>
              <span className="hidden sm:inline">Pétalas Vermelhas:</span>
              <span className="font-bold">{showRoseRain ? 'Ativa' : 'Pausada'}</span>
            </button>
          )}
        </div>

        <ThemeSelector theme={theme} setTheme={setTheme} />
      </div>

      {/* Faixa especial de promessa de Santa Terezinha */}
      {isSantaTerezinha && (
        <div className="relative z-20 -mt-2 -mb-2 mx-auto text-center px-4 py-1.5 bg-rose-950/40 backdrop-blur-md border border-rose-300/40 rounded-full shadow-lg">
          <p className="text-xs md:text-sm font-medium text-rose-100 flex items-center justify-center gap-2">
            <span className="animate-bounce">🌹</span>
            <span className="italic font-serif">“Do céu eu farei cair sobre a Terra uma chuva de Rosas”</span>
            <span className="animate-bounce">🌹</span>
          </p>
        </div>
      )}

      {/* Seletor de versão da Novena de Natal no cabeçalho (mesmo design da de São José) */}
      {saint?.id?.startsWith('natal') && onSwitchNovena && (
        <div className="mb-6 mt-2 relative z-10">
          <p className={cn('text-xs uppercase tracking-widest font-bold text-center mb-3 opacity-70')}>Escolha a versão da Novena de Natal</p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { id: 'natal_sao_leao', label: '✨ São Leão Magno' },
              { id: 'natal_familia', label: '🏠 Em Família' },
            ].map(v => (
              <button
                key={v.id}
                type="button"
                onClick={() => onSwitchNovena(v.id)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all cursor-pointer',
                  saint.id === v.id
                    ? 'bg-white text-[#14532d] border-white shadow-lg scale-105'
                    : 'bg-white/10 text-white border-white/30 hover:bg-white/20'
                )}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Seletor de versão da novena */}
      {novena.versions && novena.versions.length > 0 && (
        <div className="mb-6 mt-2 relative z-10">
          <p className={cn('text-xs uppercase tracking-widest font-bold text-center mb-3 opacity-70')}>Escolha a versão da novena</p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setSelectedVersionId('tradicional')}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all',
                selectedVersionId === 'tradicional'
                  ? 'bg-white text-[#14532d] border-white shadow-lg scale-105'
                  : 'bg-white/10 text-white border-white/30 hover:bg-white/20'
              )}
            >
              ✝ Tradicional
            </button>
            {novena.versions.map(v => (
              <button
                key={v.id}
                onClick={() => setSelectedVersionId(v.id)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all',
                  selectedVersionId === v.id
                    ? 'bg-white text-[#14532d] border-white shadow-lg scale-105'
                    : 'bg-white/10 text-white border-white/30 hover:bg-white/20'
                )}
              >
                {v.name}
              </button>
            ))}
          </div>
        </div>
      )}
      <header ref={headerRef} id="novena-header" className="w-full relative rounded-3xl mb-10 z-20 shadow-2xl border border-white/10">
        {/* === Container for blurred image background === */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
          <Image
            src={getProxiedImageUrl((novena as any)?.image || saint.imageUrl)}
            alt=""
            aria-hidden
            fill
            className="object-cover blur-2xl opacity-60"
            style={{ objectPosition: (novena as any)?.imageObjectPosition || (saint as any)?.imageObjectPosition || 'center' }}
            priority
          />
          <div className={cn("absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-transparent", themeHeaderOverlay[theme])} />
        </div>

        {/* === Content layer === */}
        <div className="relative z-10 flex flex-col p-6 md:p-8">
          {/* Título apenas para mobile - aparece no topo com espaçamento seguro */}
          <div className="md:hidden w-full text-center mb-6 px-2 relative z-20">
            <div className="flex flex-col items-center leading-tight">
              <span className="text-xs font-medium uppercase tracking-[0.2em] mb-1.5 text-white/70 drop-shadow">{devocaoType}</span>
              <h2 className="text-2xl sm:text-3xl font-bold font-brand text-white drop-shadow-lg leading-snug">
                {getFullSaintName(saint.name)}
              </h2>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 text-center md:text-left">
            {/* Square image with rounded corners — with zoom on hover and modal on click */}
            <div className="flex flex-col items-center gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <div className="relative group/img cursor-zoom-in flex-shrink-0 w-40 h-56 md:w-48 md:h-64 rounded-2xl overflow-hidden border-4 border-white/30 shadow-2xl transition-all duration-500 group-hover/img:scale-105 group-hover/img:shadow-white/20 ring-1 ring-white/10 bg-black/40">
                    <Image
                      src={getProxiedImageUrl((novena as any)?.image || saint.imageUrl)}
                      alt={saint.name}
                      fill
                      sizes="(max-width: 768px) 160px, 192px"
                      className="object-cover"
                      style={{
                        objectPosition: (novena as any)?.imageObjectPosition || (saint as any)?.imageObjectPosition || 'center'
                      }}
                      priority
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 rounded-2xl flex items-center justify-center pointer-events-none">
                      <Maximize2 className="w-6 h-6 text-white drop-shadow-lg" />
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent showCloseButton={false} className="max-w-[95vw] sm:max-w-[90vw] lg:max-w-[85vw] p-0 overflow-hidden bg-transparent border-none shadow-none focus:outline-none">
                  <DialogHeader className="sr-only">
                    <DialogTitle>{getFullSaintName(saint.name)}</DialogTitle>
                  </DialogHeader>

                  <div className="relative flex flex-col items-center justify-center gap-4">
                    <div className="relative flex items-center justify-center w-full min-h-[75vh] sm:min-h-[85vh] pt-12">
                      <div className="relative w-fit max-w-full">
                        {/* Custom Close Button — anchored to the image wrapper */}
                        <DialogClose className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 z-[110] p-1.5 rounded-full bg-black/70 hover:bg-black/90 backdrop-blur-md border border-white/40 text-white transition-all hover:scale-105 active:scale-95 shadow-xl">
                          <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </DialogClose>

                        <div className="relative">
                          <Image
                            src={getProxiedImageUrl(getHighResUrl((novena as any)?.image || saint.imageUrl))}
                            alt={saint.name}
                            width={1200}
                            height={1600}
                            className="max-h-[75vh] sm:max-h-[85vh] w-auto max-w-[95vw] object-contain rounded-lg drop-shadow-[0_0_50px_rgba(0,0,0,0.8)] animate-in zoom-in-95 duration-500"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-black/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
                      <h3 className="text-white font-brand text-lg sm:text-2xl drop-shadow-lg text-center">
                        {getFullSaintName(saint.name)}
                      </h3>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              <p className="text-[10px] md:text-xs font-bold text-white/60 uppercase tracking-widest flex items-center gap-1.5 animate-pulse">
                <Hand className="w-3 h-3" /> Clique para ver a imagem
              </p>
            </div>

            <div className="flex-1 min-w-0">
              {/* Título apenas para desktop - aparece ao lado da imagem */}
              <div className="hidden md:flex flex-col items-start leading-tight mb-4">
                <span className="text-sm md:text-base font-medium uppercase tracking-[0.2em] mb-1 text-white/70 drop-shadow">{devocaoType}</span>
                <h2 className="text-3xl md:text-4xl font-bold font-brand text-white drop-shadow-lg leading-tight">
                  {getFullSaintName(saint.name)}
                </h2>
              </div>

              <p className="italic text-white/85 drop-shadow text-sm md:text-base leading-relaxed">
                {description || ''}
              </p>
              {saint.startDate && (
                <div ref={alertContainerRef} className="mt-3 relative w-full">
                  {/* Linha de data, status e botão Dica */}
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                    {saint.isMartyr && (
                      <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-red-700 text-white shadow-lg animate-in fade-in zoom-in duration-300 uppercase tracking-widest">
                        Mártir
                      </span>
                    )}
                    <span className="inline-block text-xs font-bold px-4 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white border border-white/15 shadow-sm">
                      {devocaoType}: {saint.startDate} a {saint.endDate}
                    </span>

                    {/* Botão translúcido com lâmpada e nome 'Dica' em layout vermelho */}
                    <button
                      type="button"
                      onClick={() => {
                        const next = !isAlertExpanded;
                        setIsAlertExpanded(next);
                        setIsAutoDisplay(false);
                        if (!next) {
                          hasUserClosedManuallyRef.current = true;
                        } else {
                          hasUserClosedManuallyRef.current = false;
                        }
                        if (alertTimerRef.current) clearTimeout(alertTimerRef.current);
                        if (dwellTimerRef.current) clearTimeout(dwellTimerRef.current);
                      }}
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md transition-all duration-300 shadow-sm border cursor-pointer select-none",
                        isAlertExpanded
                          ? "bg-red-600/40 text-white border-red-400/70 shadow-[0_0_14px_rgba(239,68,68,0.45)] scale-[1.02]"
                          : "bg-red-950/40 hover:bg-red-900/60 text-red-200 border-red-500/40 hover:border-red-400/70 hover:scale-[1.02]"
                      )}
                      title="Ver dica de oração, intercessão e andamento da novena"
                    >
                      <Lightbulb className={cn(
                        "w-3.5 h-3.5 transition-transform duration-300",
                        isAlertExpanded ? "text-red-300 scale-110" : "text-red-400"
                      )} />
                      <span>Dica</span>
                      <span className={cn(
                        "text-[9px] transition-transform duration-300 opacity-80",
                        isAlertExpanded ? "rotate-180" : "rotate-0"
                      )}>
                        ▼
                      </span>
                    </button>
                  </div>

                  {/* Caixa translúcida expansível de Dica & Intercessão — Layout Vermelho */}
                  <div
                    className={cn(
                      "w-full transition-all duration-500 ease-in-out overflow-hidden",
                      isAlertExpanded
                        ? "max-h-[350px] opacity-100 mt-3 pointer-events-auto"
                        : "max-h-0 opacity-0 mt-0 pointer-events-none"
                    )}
                  >
                    <div className="relative p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-red-950/85 via-red-900/60 to-black/85 border border-red-500/40 text-white backdrop-blur-xl shadow-[0_15px_35px_rgba(0,0,0,0.5)] ring-1 ring-red-400/20 text-left">
                      {/* Cabeçalho com ícone de lâmpada e botão de fechar */}
                      <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-red-400/20">
                        <div className="flex items-center gap-2 text-red-200 font-semibold text-xs sm:text-sm">
                          <div className="p-1.5 rounded-full bg-red-600/30 border border-red-400/40 shadow-inner">
                            <Lightbulb className="w-3.5 h-3.5 text-red-300" />
                          </div>
                          <span className="tracking-wide">Dica & Intercessão</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setIsAlertExpanded(false);
                            setIsAutoDisplay(false);
                            hasUserClosedManuallyRef.current = true;
                            if (alertTimerRef.current) clearTimeout(alertTimerRef.current);
                            if (dwellTimerRef.current) clearTimeout(dwellTimerRef.current);
                          }}
                          className="text-white/70 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
                          title="Recolher dica"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Objetivo da oração / Graças pedidas */}
                      <div className="text-xs sm:text-sm text-white/95 leading-relaxed mb-3">
                        <span className="text-red-300 font-semibold block mb-0.5">Por que rezar e pedir nesta novena:</span>
                        <p className="text-white/90">
                          {getSaintIntercession(saint.id, saint.name)}
                        </p>
                      </div>

                      {/* Andamento da novena integrado */}
                      {alertInfo && (
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 pt-2.5 border-t border-red-400/20 text-[11px] sm:text-xs text-white/90">
                          <span className="inline-flex items-center w-fit px-2.5 py-0.5 rounded-full bg-red-600/40 text-red-100 font-semibold text-[10px] sm:text-[11px] border border-red-400/40 flex-shrink-0 shadow-sm">
                            {alertInfo.title}
                          </span>
                          <span className="leading-snug opacity-95">
                            {alertInfo.description}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </header>

      <div className="relative w-full">
        {isChanging && (
          <div className="absolute inset-0 z-[50] flex items-center justify-center bg-black/5 backdrop-blur-[2px] rounded-2xl min-h-[400px]">
            <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin" />
          </div>
        )}

        <div className="flex flex-col items-center justify-center gap-2 mb-6">
          <a
            href="https://chat.whatsapp.com/D08lyjhVqL8KyZfIovKYk5?mode=ems_copy_t"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'inline-flex items-center gap-2 rounded-lg px-4 py-2 transition-all duration-200',
              theme === 'theme-light-gray' ? 'bg-black/10 hover:bg-black/20 text-stone-800' : 'bg-white/10 hover:bg-white/20 text-white'
            )}
          >
            <svg className="w-5 h-5 text-[#25D366] shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.312-4.984-4.359-5.141-4.562-.156-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.063-2.516.281-.297.609-.375.813-.375.203 0 .406.016.578.016.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.688-.141.281.109 1.781.844 2.094 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
            </svg>
            <span className="text-sm font-semibold">{devocaoType} também disponível no nosso grupo do WhatsApp. (clique aqui)</span>
          </a>
          <a
            href="https://www.instagram.com/coracoessagradosbsb"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'inline-flex items-center gap-2 rounded-lg px-4 py-2 transition-all duration-200',
              theme === 'theme-light-gray' ? 'bg-black/10 hover:bg-black/20 text-stone-800' : 'bg-white/10 hover:bg-white/20 text-white'
            )}
          >
            <Image src={getProxiedImageUrl("https://iili.io/Kpy9S3P.png")} alt="Instagram" width={20} height={20} className="w-5 h-5" />
            <span className="text-sm font-semibold">Segue a gente no Insta</span>
          </a>
        </div>

        <Carousel
          plugins={[autoHeightPlugin]}
          setApi={setApi}
          className={cn("w-full transition-opacity duration-500", isChanging ? "opacity-0" : "opacity-100")}
          opts={{ watchDrag: false }}
        >



          {days.length > 1 && (
            <div ref={novenaContentRef} className="flex flex-col gap-3 mb-4">
              <div className="flex flex-col items-center gap-2 w-full">
                {/* Primeira Linha: Dias 1 a 5 */}
                <div className="flex flex-wrap gap-2 justify-center">
                  {days.slice(0, 5).map((day, index) => {
                    const isToday = currentOfficialDayIndex === index;
                    const isCurrent = current === index;
                    return (
                      <button
                        key={index}
                        onClick={() => scrollTo(index)}
                        className={cn(
                          'px-3 py-1 flex items-center gap-1.5 text-sm font-semibold rounded-full transition-all duration-200 border border-transparent',
                          isCurrent
                            ? (theme === 'theme-light-gray' ? 'bg-primary text-white' : 'bg-white text-primary')
                            : (theme === 'theme-light-gray' ? 'bg-black/10 text-stone-600 hover:bg-black/20' : 'bg-white/10 text-white hover:bg-white/20'),
                          isToday && !isCurrent ? (theme === 'theme-light-gray' ? 'border-primary/50 bg-primary/10' : 'border-white/50 bg-white/20') : ''
                        )}
                      >
                        {isSpecialNovena ? (index === 0 ? 'Oração' : 'História') : `Dia ${index + 1}`}
                        {completedDays[index] && <Check className="w-3.5 h-3.5" />}
                      </button>
                    );
                  })}
                </div>
                {/* Segunda Linha: Dias 6+ */}
                {days.length > 5 && (
                  <div className="flex flex-wrap gap-2 justify-center">
                    {days.slice(5).map((day, idx) => {
                      const index = idx + 5;
                      const isToday = currentOfficialDayIndex === index;
                      const isCurrent = current === index;
                      return (
                        <button
                          key={index}
                          onClick={() => scrollTo(index)}
                          className={cn(
                            'px-3 py-1 flex items-center gap-1.5 text-sm font-semibold rounded-full transition-all duration-200 border border-transparent',
                            isCurrent
                              ? (theme === 'theme-light-gray' ? 'bg-primary text-white' : 'bg-white text-primary')
                              : (theme === 'theme-light-gray' ? 'bg-black/10 text-stone-600 hover:bg-black/20' : 'bg-white/10 text-white hover:bg-white/20'),
                            isToday && !isCurrent ? (theme === 'theme-light-gray' ? 'border-primary/50 bg-primary/10' : 'border-white/50 bg-white/20') : ''
                          )}
                        >
                          {isSpecialNovena ? (index === 0 ? 'Oração' : 'História') : `Dia ${index + 1}`}
                          {completedDays[index] && <Check className="w-3.5 h-3.5" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-3">
                {/* BARRA DE PROGRESSO SEGMENTADA */}
                <div className="flex gap-1.5 w-full h-2.5 mb-2">
                  {Array.from({ length: days.length || 9 }).map((_, i) => (
                    <div
                      key={i}
                      className={cn(
                        "h-full flex-1 rounded-full transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] border border-white/10",
                        i < completedCount
                          ? "bg-primary shadow-[0_0_15px_rgba(var(--primary-rgb),0.6)] scale-y-125 translate-y-[-1px]"
                          : "bg-black/30 backdrop-blur-sm"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}



          <CarouselContent className="items-start transition-[height] duration-300 ease-out">
            {days.map((day, index) => (
              <CarouselItem key={`content-${index}`} className="h-auto">
                <div className="animate-fade-in">
                  {/* Bloco Litúrgico de Abertura Sagrada ou Parabéns ao Concluir */}
                  <div
                    id={`novena-opening-card-${index}`}
                    className={cn(
                      "novena-sacred-opening text-center my-4 py-3 px-4 rounded-xl max-w-sm mx-auto border transition-all duration-500 shadow-md backdrop-blur-md",
                      isAllCompleted
                        ? (isLightTheme
                          ? "bg-red-50 text-red-950 border-2 border-primary/50 shadow-lg"
                          : theme === 'theme-green'
                            ? "bg-emerald-950/70 text-white border-2 border-emerald-400/60 shadow-xl ring-1 ring-amber-300/30"
                            : "bg-red-950/70 text-white border-2 border-red-400/60 shadow-xl ring-1 ring-amber-300/30")
                        : (isLightTheme
                          ? "bg-stone-900/85 border-stone-700/80 shadow-md text-white select-none"
                          : "bg-white/25 border-white/40 shadow-lg ring-1 ring-white/20 text-white select-none")
                    )}
                  >
                    {isAllCompleted ? (
                      <div className="flex flex-col items-center gap-2 text-center animate-in fade-in zoom-in-95 duration-500">
                        <div className="text-3xl animate-bounce">🙏</div>
                        <h3 className="text-lg sm:text-xl font-bold font-brand tracking-wide leading-snug">
                          Parabéns! Você concluiu esta novena.
                        </h3>
                        <p className={cn(
                          "text-xs leading-relaxed max-w-xs",
                          isLightTheme ? "text-stone-700" : "text-white/85"
                        )}>
                          Deseja reiniciar sua jornada de oração para esta novena?
                        </p>
                        <Button
                          onClick={handleResetNovena}
                          size="sm"
                          className={cn(
                            "mt-1 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all hover:scale-105 shadow-md flex items-center gap-1.5",
                            "bg-primary text-white border border-white/20 hover:bg-red-800"
                          )}
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Sim, começar de novo
                        </Button>
                      </div>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => openPrayerModal('pelo-sinal')}
                          className="group block w-full text-center focus:outline-none cursor-pointer transition-transform hover:scale-[1.02]"
                          title="Toque para rezar a oração completa do Pelo Sinal da Santa Cruz"
                        >
                          <p className="font-gothic text-lg sm:text-xl tracking-wide leading-snug text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)] group-hover:text-amber-200 transition-colors">
                            Pelo Sinal da Santa cruz ♱
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => openPrayerModal('vinde-espirito')}
                          className="group block w-full text-center focus:outline-none cursor-pointer transition-transform hover:scale-[1.02] mt-0.5"
                          title="Toque para rezar a oração completa do Vinde Espírito Santo"
                        >
                          <p className="font-gothic text-lg sm:text-xl tracking-wide leading-snug text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)] group-hover:text-amber-200 transition-colors">
                            Vinde Espírito santo ❦
                          </p>
                        </button>
                        <span className="text-[10px] text-white/70 tracking-wider block mt-1 font-sans">
                          Toque para rezar a oração completa 📖
                        </span>
                      </>
                    )}
                  </div>

                  {(() => {
                    const cleanedInitial = initialPrayer ? cleanInitialPrayer(initialPrayer) : '';
                    if (!cleanedInitial) return null;
                    return (
                      <>
                        <div className={proseClasses}>
                          <div className={cn('initial-prayer-text', !isLightTheme ? '[&_strong]:text-white' : '')}>
                            <NovenaContent
                              htmlContent={cleanedInitial}
                              enableDropCap={false}
                              onOpenPrayer={openPrayerModal}
                            />
                          </div>
                        </div>
                        <div className="w-16 h-px bg-white/20 my-8 mx-auto"></div>
                      </>
                    );
                  })()}

                  {days.length > 1 && (
                    <div className="flex items-center justify-center gap-4 mb-4">
                      <CarouselPrevious className={cn("relative -left-0 top-0 translate-y-0", arrowClasses)} />
                      <p className="text-sm font-bold">
                        {isSpecialNovena ? (current === 0 ? 'Oração' : 'História') : `Dia ${current + 1}`}
                      </p>
                      <CarouselNext className={cn("relative -right-0 top-0 translate-y-0", arrowClasses)} />
                    </div>
                  )}

                  <div className={proseClasses}>
                    {day.day && !isSpecialNovena && <h3 className={cn("section-title text-2xl font-bold font-brand mb-2")}>{day.day}</h3>}
                    {(() => {
                      const displayTitle = cleanDayTitle(day.title, day.day);
                      return displayTitle ? (
                        <h4 className={cn("text-xl italic mb-4", isLightTheme ? 'text-stone-500' : 'text-stone-300')}>{displayTitle}</h4>
                      ) : null;
                    })()}

                    <div className="day-specific-content">
                      {(() => {
                        if (isSantaTerezinha && (day.content.includes('24 vezes') || day.content.includes('Para finalizar rezar:'))) {
                          let cleanHtml = day.content.trim();
                          if (cleanHtml.startsWith('<div class="day-specific-content">') && cleanHtml.endsWith('</div>')) {
                            cleanHtml = cleanHtml.slice('<div class="day-specific-content">'.length, -6).trim();
                          }

                          let before = cleanHtml;
                          let after = '';

                          const finishMarkerIndex = cleanHtml.indexOf('Para finalizar rezar:');
                          if (finishMarkerIndex !== -1) {
                            const divBeforeFinish = cleanHtml.lastIndexOf('<div', finishMarkerIndex);
                            if (divBeforeFinish !== -1) {
                              after = cleanHtml.slice(divBeforeFinish);
                            }
                          }

                          const glory24Index = cleanHtml.indexOf('Em seguida rezar 24 vezes');
                          if (glory24Index !== -1) {
                            const divBeforeGlory = cleanHtml.lastIndexOf('<div', glory24Index);
                            if (divBeforeGlory !== -1) {
                              before = cleanHtml.slice(0, divBeforeGlory);
                            }
                          } else if (finishMarkerIndex !== -1) {
                            const divBeforeFinish = cleanHtml.lastIndexOf('<div', finishMarkerIndex);
                            if (divBeforeFinish !== -1) {
                              before = cleanHtml.slice(0, divBeforeFinish);
                            }
                          }

                          return (
                            <>
                              <NovenaContent htmlContent={before} onOpenPrayer={openPrayerModal} />
                              <SantaTerezinhaGloryCounter dayIndex={index} />
                              {after && (
                                <NovenaContent
                                  htmlContent={after}
                                  enableDropCap={false}
                                  onOpenPrayer={openPrayerModal}
                                />
                              )}
                            </>
                          );
                        }
                        if (!day.content || !day.content.trim()) {
                          return (
                            <div className="py-8 px-4 text-center">
                              <p className="text-amber-600 dark:text-amber-400 font-semibold text-base mb-1">
                                Oração em preparação
                              </p>
                              <p className="text-muted-foreground text-sm">
                                As orações completas desta novena serão disponibilizadas em breve.
                              </p>
                            </div>
                          );
                        }
                        return (
                          <NovenaContent
                            htmlContent={day.content}
                            onOpenPrayer={openPrayerModal}
                          />
                        );
                      })()}
                    </div>
                  </div>

                  {(() => {
                    const combined = `${initialPrayer || ''} ${day.content || ''} ${finalPrayer || ''}`;
                    const hasIntention = /(\(?\b(?:coloque|diga|apresente|apresentar|faça|eleve|mencionar|mencione|indique|acrescente|pedir|pede-se|peça|reze\s+pela)\s+(?:aqui\s+)?(?:com\s+confiança\s+)?(?:a\s+|o\s+)?(?:sua|vossa|tua|suas|vossas|tuas|seu)?\s*(?:intenção|intenções|necessidade|graça|prece|pedido)\b|\(?\b(?:pense\s+(?:em|na)\s+(?:sua|vossa|tua)\s+necessidade|faça\s+o\s+seu\s+pedido|momento\s+de\s+silêncio)\b|\[minha intenção\])/i.test(combined);
                    if (hasIntention) return null;
                    return (
                      <div className="my-4 mx-auto max-w-md text-center rounded-xl border border-current/25 bg-black/15 dark:bg-white/10 px-4 py-2.5 text-sm font-bold tracking-wide shadow-sm">
                        (Faça um momento de silêncio e apresente a sua intenção particular)
                      </div>
                    );
                  })()}

                  {finalPrayer && (
                    <div className={proseClasses}>
                      <div className='final-prayer-text'>
                        <NovenaContent
                          htmlContent={finalPrayer}
                          enableDropCap={false}
                          onOpenPrayer={openPrayerModal}
                        />
                      </div>
                    </div>
                  )}

                  <div className="mt-4 flex flex-col items-center gap-3">
                    <Button
                      onClick={() => toggleCompleted(index)}
                      className={cn(
                        'inline-flex items-center gap-2 rounded-xl px-8 py-3.5 transition-all duration-300 font-bold text-sm uppercase tracking-wider',
                        completedDays[index]
                          ? 'bg-green-600 hover:bg-green-700 text-white border-transparent scale-105 shadow-[0_4px_14px_rgba(34,197,94,0.28)]'
                          : (isLightTheme
                            ? 'bg-white hover:bg-stone-50 text-stone-800 border-2 border-stone-200 shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)]'
                            : 'bg-white/10 hover:bg-white/20 text-white border-2 border-white/20 shadow-[0_4px_12px_rgba(0,0,0,0.18)] hover:shadow-[0_6px_16px_rgba(0,0,0,0.25)]')
                      )}
                    >
                      {completedDays[index] ? (
                        <>
                          <Check className="w-5 h-5 animate-in zoom-in duration-300" />
                          {isSpecialNovena ? 'Concluído' : `${index + 1}º Dia Concluído`}
                        </>
                      ) : (
                        isSpecialNovena ? 'Concluir' : `Concluir ${index + 1}º Dia`
                      )}
                    </Button>

                    {/* BARRA MENOR DE FEEDBACK SEGMENTADA */}
                    <div className="flex gap-1 w-56 h-2 mt-2">
                      {Array.from({ length: days.length || 9 }).map((_, i) => (
                        <div
                          key={i}
                          className={cn(
                            "h-full flex-1 rounded-full transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] border border-white/5",
                            i < completedCount
                              ? "bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.5)] scale-y-125"
                              : "bg-black/25 backdrop-blur-sm"
                          )}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          {days.length > 1 && (
            <div className="flex items-center justify-center gap-4 mt-8">
              <CarouselPrevious
                onClick={() => { api?.scrollPrev(); scrollToNovenaStart(); }}
                className={cn("relative -left-0 top-0 translate-y-0", arrowClasses)}
              />
              <p className="text-sm font-bold">
                {isSpecialNovena ? (current === 0 ? 'Oração' : 'História') : `Dia ${current + 1}`}
              </p>
              <CarouselNext
                onClick={() => { api?.scrollNext(); scrollToNovenaStart(); }}
                className={cn("relative -right-0 top-0 translate-y-0", arrowClasses)}
              />
            </div>
          )}
        </Carousel>

      </div>

      <PrayerModal
        isOpen={isPrayerModalOpen}
        prayerId={activePrayerId}
        onClose={() => setIsPrayerModalOpen(false)}
        onSelectPrayer={(id) => setActivePrayerId(id)}
      />
    </main>
  );
}
