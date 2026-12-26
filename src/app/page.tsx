'use client';

import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import SaintSelector from '@/components/saint-selector';
import NovenaDisplay from '@/components/novena-display';
import { LoadingScreen } from '@/components/loading-screen';
import SaintOfTheDay, { type SaintOfTheDayRef } from '@/components/saint-of-the-day';
import WeeklyDevotions from '@/components/weekly-devotions';
import { saints, months, novenaData, saintsOfTheDay } from '@/lib/data';
import type { Saint } from '@/lib/data';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '@/components/ui/sheet';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Menu, ChevronLeft, ChevronRight, BookOpen, MapPin, Users, Sparkles, CheckCircle2, Flame, RotateCcw, Calendar, Search, X } from 'lucide-react';
import { cn, getProxiedImageUrl } from '@/lib/utils';
import { parse, differenceInDays, getYear } from 'date-fns';
import Image from 'next/image';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { AlertCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LilyIcon } from '@/components/weekly-devotions';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ConfessionTimesModal } from '@/components/confession-times-modal';

export type Theme = 'theme-default' | 'theme-dark-gray' | 'theme-light-gray' | 'theme-red' | 'theme-green';



const marianDevotions = [
  {
    name: 'N. S. do Rosário',
    imageUrl: '/images/postimg/2669v1gr_nsr.jpg',
    novenaId: 'rosario',
    feastDay: '07 de Outubro',
    description: `
            <h4>1. Origem da Devoção do Rosário</h4>
            <p>A devoção a Nossa Senhora do Rosário remonta ao século XIII, ligada tradicionalmente a <strong>São Domingos de Gusmão</strong>, que teria recebido o Rosário da própria Virgem Maria como uma arma espiritual para combater as heresias. A festa de 7 de outubro comemora a <strong>Vitória de Lepanto</strong> (1571), atribuída à intercessão da Virgem através do Rosário.</p>

            <h4>2. Contexto de Pompeia</h4>
            <p>No século XIX, o Vale de Pompeia, sobre as ruínas da antiga cidade romana, era um local de <strong>miséria social e abandono espiritual</strong>.</p>
            
            <h4>3. A Figura de Bartolo Longo e o Rosário</h4>
            <p>Em 1872, o advogado <strong>Bartolo Longo</strong> (hoje Beato), recém-convertido, sentiu o chamado para evangelizar a região. Uma inspiração divina o guiou: <strong>\'Salva esta gente, Bartolo! Propaga o Rosário.\'</strong> Ele dedicou-se a ensinar esta oração aos camponeses.</p>

            <h4>4. O Santuário e a Devoção em Pompeia</h4>
            <p>Em 1875, Bartolo Longo adquiriu um quadro deteriorado da Virgem do Rosário. Após ser restaurado, a devoção cresceu rapidamente devido a inúmeros milagres. Isso levou à construção do imponente <strong>Santuário de Nossa Senhora do Rosário de Pompeia</strong>. Bartolo Longo também fundou importantes obras de caridade, estabelecendo-se como o "Apóstolo do Rosário".</p>
        `
  },
  { name: 'N. S. Aparecida', imageUrl: '/images/postimg/Lsyj4XMh_4011bde1376c5422265a41f3a652c540.jpg', novenaId: 'aparecida', feastDay: '12 de Outubro' },
  { name: 'Apresentação de N.S.', imageUrl: '/images/postimg/3Js86PzK_image.png', novenaId: 'apresentacao_ns', feastDay: '21 de Novembro' },
  { name: 'N.S. da Saúde', imageUrl: '/images/postimg/RCdhqSqh_image.png', novenaId: 'ns_saude', feastDay: '21 de Novembro' },
  { name: 'N.S. das Graças', imageUrl: '/images/postimg/SsBDK7HJ_Design-sem-nome-2.png', novenaId: 'gracas', feastDay: '27 de Novembro' },
  { name: 'Imaculada Conceição', imageUrl: '/images/santos/ext_87fee87d8282.png', novenaId: 'imaculada_conceicao', feastDay: '08 de Dezembro' },
]



const getRealSaintIdFromHash = (hashStr: string): string => {
  if (!hashStr) return "";
  const cleanHash = decodeURIComponent(hashStr).trim().replace(/^#/, '');
  const normalized = cleanHash.replace(/-/g, '_').toLowerCase();

  if (normalized === 'santa_rita' || normalized === 'rita_cassia' || normalized === 'santa_rita_cassia') {
    const hasSantaRitaCassia = saints.some(s => s.id === 'santa_rita_cassia');
    if (hasSantaRitaCassia) return 'santa_rita_cassia';
    return 'rita_cassia';
  }

  // Verificar correspondência exata de ID ou normalizada
  const exact = saints.find(s => s.id.toLowerCase() === normalized || s.id.toLowerCase() === cleanHash.toLowerCase());
  if (exact) return exact.id;

  // Verificar se bate com âncora
  const byAnchor = saints.find(s => getAnchorForSaint(s.id).toLowerCase() === normalized || getAnchorForSaint(s.id).toLowerCase() === cleanHash.toLowerCase());
  if (byAnchor) return byAnchor.id;

  return cleanHash;
};

const getAnchorForSaint = (id: string): string => {
  if (!id) return "";
  if (id === "santa_rita_cassia" || id === "rita_cassia") return "santa_rita";
  if (id === "natal_sao_leao" || id === "natal_familia") return "natal";
  return id;
};

import { useRouter } from 'next/navigation';

let globalHasLoaded = false;

export default function Home() {
  const router = useRouter();
  const { toast } = useToast();
  const [selectedMonth, setSelectedMonth] = useState<string>(months[new Date().getMonth()]);
  const [selectedSaintId, setSelectedSaintId] = useState<string | null>(null);
  const [novenaSearchQuery, setNovenaSearchQuery] = useState('');
  const [isNovenaSearchOpen, setIsNovenaSearchOpen] = useState(false);
  const novenaSearchInputRef = useRef<HTMLInputElement>(null);
  const [saintDaySearchQuery, setSaintDaySearchQuery] = useState('');
  const [isSaintDaySearchOpen, setIsSaintDaySearchOpen] = useState(false);
  const saintDaySearchInputRef = useRef<HTMLInputElement>(null);
  const [hydrated, setHydrated] = useState(false);
  const [theme, setTheme] = useState<Theme>('theme-dark-gray');
  const saintOfTheDayRef = useRef<SaintOfTheDayRef>(null);
  const saintOfTheDaySectionRef = useRef<HTMLDivElement>(null);
  const novenaSectionRef = useRef<HTMLDivElement>(null);
  const novenaDisplaySectionRef = useRef<HTMLDivElement>(null);
  const scrollTimeoutRef = useRef<number | null>(null);
  const [isSaintOfTheDayOpen, setIsSaintOfTheDayOpen] = useState(false);
  const [isSaintOfTheDayToday, setIsSaintOfTheDayToday] = useState(true);
  const [showAdminAssistente, setShowAdminAssistente] = useState(false);
  const [showJoseNovenaDialog, setShowJoseNovenaDialog] = useState(false);
  const [isJoseDialogOpen, setIsJoseDialogOpen] = useState(false);
  const [isMarianDialogOpen, setIsMarianDialogOpen] = useState(false);
  const [marianCarouselApi, setMarianCarouselApi] = useState<CarouselApi>()
  const [marianCarouselCurrent, setMarianCarouselCurrent] = useState(0)
  const [isRosarioDescriptionOpen, setIsRosarioDescriptionOpen] = useState(false);
  const [scrollTarget, setScrollTarget] = useState<'novena' | 'title' | null>(null);
  const [showNatalNovenaDialog, setShowNatalNovenaDialog] = useState(false);
  const [closestSaintId, setClosestSaintId] = useState<string | null>(null);
  const [isHamburgerRed, setIsHamburgerRed] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const [navigatingTheme, setNavigatingTheme] = useState<string>('default');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [loadingFinished, setLoadingFinished] = useState(typeof window !== 'undefined' ? globalHasLoaded : false);
  const scrollPosRef = useRef(0);

  useEffect(() => {
    const handleWindowScroll = () => {
      scrollPosRef.current = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
    };
    window.addEventListener('scroll', handleWindowScroll, { passive: true });
  return () => window.removeEventListener('scroll', handleWindowScroll);
  }, []);
  const [userProgress, setUserProgress] = useState<{ 
    completed: number; 
    ongoing: { id: string; name: string; day: number; totalDays: number; imageUrl?: string; path?: string; colorTheme?: 'primary' | 'blue' | 'green' }[];
    completedList: { id: string; name: string; totalDays: number; imageUrl?: string; path?: string; colorTheme?: 'primary' | 'blue' | 'green' }[];
  }>({ completed: 0, ongoing: [], completedList: [] });

  const calculateProgress = useCallback(() => {
    if (typeof window === 'undefined') return;
    
    let completedCount = 0;
    const ongoingItems: { id: string; name: string; day: number; totalDays: number; imageUrl?: string; path?: string; colorTheme?: 'primary' | 'blue' | 'green' }[] = [];
    const completedItems: { id: string; name: string; totalDays: number; imageUrl?: string; path?: string; colorTheme?: 'primary' | 'blue' | 'green' }[] = [];

    // 1. Novenas Tradicionais
    Object.keys(novenaData).forEach(id => {
      const novena = novenaData[id];
      const saint = saints.find(s => s.id === id) || (id.startsWith('natal') ? { name: 'Novena de Natal', imageUrl: 'https://iili.io/ffgFVsI.jpg' } : null);
      if (!saint) return;

      const versionIds = ['tradicional', ...(novena.versions?.map(v => v.id) || [])];

      versionIds.forEach(vId => {
        const storageKey = `novena_completed_${id}_${vId}`;
        const saved = localStorage.getItem(storageKey);
        if (saved) {
          try {
            const completedDays = JSON.parse(saved);
            const daysDone = Object.values(completedDays).filter(Boolean).length;
            const totalDays = vId === 'tradicional' ? novena.days.length : (novena.versions?.find(v => v.id === vId)?.days.length || 0);

            if (daysDone >= totalDays && totalDays > 0) {
              completedCount++;
              if (!completedItems.some(item => item.id === id)) {
                completedItems.push({ 
                  id, 
                  name: saint.name, 
                  totalDays, 
                  imageUrl: (saint as any).imageUrl 
                });
              }
            } else if (daysDone > 0) {
              const lastDay = Math.max(...Object.keys(completedDays).map(Number).filter(k => completedDays[k]));
              if (!ongoingItems.some(item => item.id === id)) {
                ongoingItems.push({ 
                  id, 
                  name: saint.name, 
                  day: Math.min(lastDay + 1, totalDays), 
                  totalDays,
                  imageUrl: (saint as any).imageUrl 
                });
              }
            }
          } catch (e) {}
        }
      });
    });

    // 2. Consagração a Nossa Senhora (Espaço Mariano - 30 ou 33 Dias)
    const marianSaved = localStorage.getItem("mariano-consagracao-completed");
    const marianModeStr = localStorage.getItem("mariano-consagracao-total-days");
    const marianTotalDays = marianModeStr === "33" ? 33 : 30;
    if (marianSaved) {
      try {
        const marianDays = JSON.parse(marianSaved);
        if (Array.isArray(marianDays) && marianDays.length > 0) {
          const daysDone = marianDays.length;
          if (daysDone >= marianTotalDays) {
            completedCount++;
            if (!completedItems.some(item => item.id === "consagracao_mariana")) {
              completedItems.push({
                id: "consagracao_mariana",
                name: `Consagração a Nossa Senhora (${marianTotalDays} Dias)`,
                totalDays: marianTotalDays,
                imageUrl: "https://iili.io/KpYhaae.png",
                path: "/espaco-mariano?secao=consagracao#consagracao",
                colorTheme: "blue"
              });
            }
          } else {
            let activeMarianDay = Math.max(...marianDays);
            const savedCurrentDay = localStorage.getItem("mariano-consagracao-current-day");
            if (savedCurrentDay) {
              const p = parseInt(savedCurrentDay, 10);
              if (!isNaN(p) && p >= 1 && p <= marianTotalDays) {
                activeMarianDay = p;
              }
            }
            // Lógica 00h (virada de meia-noite)
            const savedDates = localStorage.getItem("mariano-consagracao-completed-dates");
            if (savedDates) {
              try {
                const datesObj = JSON.parse(savedDates);
                const todayStr = new Date().toLocaleDateString('en-CA');
                if (marianDays.includes(activeMarianDay) && datesObj[activeMarianDay.toString()] && datesObj[activeMarianDay.toString()] < todayStr) {
                  if (activeMarianDay + 1 <= marianTotalDays) {
                    activeMarianDay = activeMarianDay + 1;
                  }
                }
              } catch (e) {}
            }

            if (!ongoingItems.some(item => item.id === "consagracao_mariana")) {
              ongoingItems.push({
                id: "consagracao_mariana",
                name: `Consagração a Nossa Senhora (${marianTotalDays} Dias)`,
                day: Math.min(activeMarianDay, marianTotalDays),
                totalDays: marianTotalDays,
                imageUrl: "https://iili.io/KpYhaae.png",
                path: "/espaco-mariano?secao=consagracao#consagracao",
                colorTheme: "blue"
              });
            }
          }
        }
      } catch (e) {}
    }

    // 3. Consagração a São José (Espaço São José - 33 Dias)
    const joseSaved = localStorage.getItem("sao-jose-consagracao-completed");
    if (joseSaved) {
      try {
        const joseDays = JSON.parse(joseSaved);
        if (Array.isArray(joseDays) && joseDays.length > 0) {
          const daysDone = joseDays.length;
          if (daysDone >= 33) {
            completedCount++;
            if (!completedItems.some(item => item.id === "consagracao_sao_jose")) {
              completedItems.push({
                id: "consagracao_sao_jose",
                name: "Consagração a São José",
                totalDays: 33,
                imageUrl: "https://iili.io/KpYhc8u.png",
                path: "/sao-jose?secao=consagracao#consagracao",
                colorTheme: "green"
              });
            }
          } else {
            let activeJoseDay = Math.max(...joseDays);
            const savedCurrentDay = localStorage.getItem("sao-jose-consagracao-current-day");
            if (savedCurrentDay) {
              const p = parseInt(savedCurrentDay, 10);
              if (!isNaN(p) && p >= 1 && p <= 33) {
                activeJoseDay = p;
              }
            }
            // Lógica 00h (virada de meia-noite)
            const savedDates = localStorage.getItem("sao-jose-consagracao-completed-dates");
            if (savedDates) {
              try {
                const datesObj = JSON.parse(savedDates);
                const todayStr = new Date().toLocaleDateString('en-CA');
                if (joseDays.includes(activeJoseDay) && datesObj[activeJoseDay.toString()] && datesObj[activeJoseDay.toString()] < todayStr) {
                  if (activeJoseDay + 1 <= 33) {
                    activeJoseDay = activeJoseDay + 1;
                  }
                }
              } catch (e) {}
            }

            if (!ongoingItems.some(item => item.id === "consagracao_sao_jose")) {
              ongoingItems.push({
                id: "consagracao_sao_jose",
                name: "Consagração a São José",
                day: Math.min(activeJoseDay, 33),
                totalDays: 33,
                imageUrl: "https://iili.io/KpYhc8u.png",
                path: "/sao-jose?secao=consagracao#consagracao",
                colorTheme: "green"
              });
            }
          }
        }
      } catch (e) {}
    }

    setUserProgress({ completed: completedCount, ongoing: ongoingItems, completedList: completedItems });
  }, [saints]);

  useEffect(() => {
    if (hydrated) {
      calculateProgress();
    }
  }, [hydrated, calculateProgress]);

  useEffect(() => {
    if (isMenuOpen) {
      calculateProgress();
    }
  }, [isMenuOpen, calculateProgress]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleProgressUpdate = () => {
      setTimeout(() => {
        calculateProgress();
      }, 0);
    };
    window.addEventListener('novena-progress-updated', handleProgressUpdate);
    window.addEventListener('storage', handleProgressUpdate);
  return () => {
      window.removeEventListener('novena-progress-updated', handleProgressUpdate);
      window.removeEventListener('storage', handleProgressUpdate);
    };
  }, [calculateProgress]);

  useEffect(() => {
    if (!marianCarouselApi) return
    setMarianCarouselCurrent(marianCarouselApi.selectedScrollSnap())
    marianCarouselApi.on("select", () => {
      setMarianCarouselCurrent(marianCarouselApi.selectedScrollSnap())
    })
  }, [marianCarouselApi])

  useEffect(() => {
    const handlePopState = () => {
      if (isJoseDialogOpen) {
        setIsJoseDialogOpen(false);
      }
      if (isMarianDialogOpen) {
        setIsMarianDialogOpen(false);
      }
      if (showJoseNovenaDialog) {
        setShowJoseNovenaDialog(false);
      }
    };

    window.addEventListener('popstate', handlePopState);

  return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [isJoseDialogOpen, isMarianDialogOpen, showJoseNovenaDialog]);

  useEffect(() => {
    if (isJoseDialogOpen) {
      window.history.pushState({ modal: 'jose' }, '');
    }
    if (isMarianDialogOpen) {
      window.history.pushState({ modal: 'mariano' }, '');
    }
    if (showJoseNovenaDialog) {
      window.history.pushState({ modal: 'joseNovena' }, '');
    }
    if (showNatalNovenaDialog) {
      window.history.pushState({ modal: 'natalNovena' }, '');
    }
  }, [isJoseDialogOpen, isMarianDialogOpen, showJoseNovenaDialog, showNatalNovenaDialog]);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    const today = new Date();
    const todayOnlyDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    let initialMonth: string | null = null;
    let initialNovenaId: string | null = null;
    let initialMonthScroll: string | null = null;
    let initialSaintScrollId: string | null = null;

    const hash = window.location.hash.substring(1);
    const realHash = getRealSaintIdFromHash(hash);
    const saintFromHash = saints.find(s => s.id === realHash);

    if (saintFromHash) {
      const saintMonths = saintFromHash.month.split('/').map(m => m.trim());
      const currentMonthName = months[todayOnlyDate.getMonth()];
      initialMonth = saintMonths.includes(currentMonthName) ? currentMonthName : saintMonths[0];
      initialNovenaId = saintFromHash.id;
      initialMonthScroll = initialMonth;
      initialSaintScrollId = initialNovenaId;
      setScrollTarget('title');

      if (saintFromHash.id === 'santa_teresinha') {
        setTheme('theme-red');
      } else if (saintFromHash.id === 'sao_jose_operario' || saintFromHash.id === 'sao_jose_19_marco') {
        setTheme('theme-green');
      } else {
        setTheme('theme-dark-gray');
      }
    } else {
      const saintsWithDates = saints.map(s => {
        const [startDay, startMonth] = s.startDate.split('/').map(Number);
        const [endDay, endMonth] = s.endDate.split('/').map(Number);
        
        let startD = new Date(todayOnlyDate.getFullYear(), startMonth - 1, startDay);
        let endD = new Date(todayOnlyDate.getFullYear(), endMonth - 1, endDay);

        if (endMonth < startMonth) {
          if (todayOnlyDate.getMonth() < 6) {
            startD.setFullYear(todayOnlyDate.getFullYear() - 1);
          } else {
            endD.setFullYear(todayOnlyDate.getFullYear() + 1);
          }
        }

        const diffStart = startD.getTime() - todayOnlyDate.getTime();
        const daysUntilStart = Math.ceil(diffStart / (1000 * 60 * 60 * 24));

        return { saint: s, daysUntilStart, endD, startD };
      });

      const activeOrUpcoming = saintsWithDates
        .filter(item => item.endD >= todayOnlyDate)
        .sort((a, b) => {
          // 1. Novena que começa exatamente hoje tem prioridade máxima
          if (a.daysUntilStart === 0 && b.daysUntilStart !== 0) return -1;
          if (b.daysUntilStart === 0 && a.daysUntilStart !== 0) return 1;

          // 2. Novenas em andamento têm prioridade sobre novenas futuras
          const aIsActive = a.startD <= todayOnlyDate && a.endD >= todayOnlyDate;
          const bIsActive = b.startD <= todayOnlyDate && b.endD >= todayOnlyDate;

          if (aIsActive && !bIsActive) return -1;
          if (!aIsActive && bIsActive) return 1;

          if (aIsActive && bIsActive) {
            return Math.abs(a.daysUntilStart) - Math.abs(b.daysUntilStart);
          }

          return a.daysUntilStart - b.daysUntilStart;
        });

      const closestSaint = activeOrUpcoming[0] || saintsWithDates[0];

      if (closestSaint) {
        initialSaintScrollId = closestSaint.saint.id;
        const saintMonths = closestSaint.saint.month.split('/').map(m => m.trim());
        const currentMonthName = months[todayOnlyDate.getMonth()];
        initialMonthScroll = saintMonths.includes(currentMonthName) ? currentMonthName : saintMonths[0];
      }
    }

    if (initialMonth) {
      setSelectedMonth(initialMonth);
      if (initialNovenaId) setSelectedSaintId(initialNovenaId);
    } else if (initialMonthScroll) {
      setSelectedMonth(initialMonthScroll);
    }

    if (initialSaintScrollId) {
      setClosestSaintId(initialSaintScrollId);
    }

    // Listener para mudanças de hash enquanto o usuário está na página
    const handleHashChange = () => {
      const newHash = window.location.hash.substring(1);
      const realHash = getRealSaintIdFromHash(newHash);
      const saint = saints.find(s => s.id === realHash);
      if (saint) {
        const saintMonths = saint.month.split('/').map(m => m.trim());
        const currentMonthName = months[new Date().getMonth()];
        const targetMonth = saintMonths.includes(currentMonthName) ? currentMonthName : saintMonths[0];
        
        setSelectedMonth(targetMonth);
        setSelectedSaintId(saint.id);
        setClosestSaintId(saint.id);
        setScrollTarget('title');

        if (saint.id === 'santa_teresinha') {
          setTheme('theme-red');
        } else if (saint.id === 'sao_jose_operario' || saint.id === 'sao_jose_19_marco') {
          setTheme('theme-green');
        } else {
          setTheme('theme-dark-gray');
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);

    // Flash hamburger button red for 4 seconds when confession popup appears
    setTimeout(() => {
      setIsHamburgerRed(true);
      setTimeout(() => setIsHamburgerRed(false), 4000);
    }, 300);

  return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [hydrated]);

  useEffect(() => {
    if (selectedSaintId === 'santa_teresinha') {
      setTheme('theme-red');
    } else if (selectedSaintId === 'sao_jose_operario' || selectedSaintId === 'sao_jose_19_marco') {
      setTheme('theme-green');
    } else if (selectedSaintId) {
      setTheme('theme-dark-gray');
    }
  }, [selectedSaintId]);


  const smoothScrollToElement = (target: HTMLElement | null, customOffset?: number) => {
    if (!target) return;

    const isScrollable = (node: Element | null) => {
      if (!node || node === document.documentElement) return false;
      const style = getComputedStyle(node as Element);
      const overflowY = style.overflowY;
  return (overflowY === 'auto' || overflowY === 'scroll') && (node as HTMLElement).scrollHeight > (node as HTMLElement).clientHeight;
    }

    let ancestor: Element | null = target.parentElement;
    while (ancestor && !isScrollable(ancestor)) {
      ancestor = ancestor.parentElement;
    }

    const headerOffset = customOffset !== undefined ? customOffset : 32; // maior respiro no topo após a rolagem

    if (!ancestor || ancestor === document.documentElement || ancestor === document.body) {
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    } else {
      const ancestorRect = (ancestor as HTMLElement).getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const topWithin = targetRect.top - ancestorRect.top + (ancestor as HTMLElement).scrollTop - headerOffset;
      (ancestor as HTMLElement).scrollTo({ top: topWithin, behavior: 'smooth' });
    }
  }

  useEffect(() => {
    if (selectedSaintId && hydrated) {
      history.pushState({ novenaId: selectedSaintId }, '', '#' + getAnchorForSaint(selectedSaintId));
      
      if (scrollTarget && loadingFinished) {
        if (scrollTimeoutRef.current) window.clearTimeout(scrollTimeoutRef.current);
        scrollTimeoutRef.current = window.setTimeout(() => {
          requestAnimationFrame(() => {
            const selectorContainer = document.getElementById('saint-selector-container');
            if (selectorContainer) {
                smoothScrollToElement(selectorContainer as HTMLElement, 0);
            } else if (novenaDisplaySectionRef.current) {
                smoothScrollToElement(novenaDisplaySectionRef.current);
            }
            setScrollTarget(null);
          });
        }, 100); // Pequeno atraso para garantir que o DOM esteja pronto após o unmount do loading
      }
    }

  return () => {
      if (scrollTimeoutRef.current) {
        window.clearTimeout(scrollTimeoutRef.current);
        scrollTimeoutRef.current = null;
      }
    }
  }, [selectedSaintId, hydrated, scrollTarget, loadingFinished]);

  // Restaurar a posição exata de rolagem quando o usuário volta de um dos espaços
  useEffect(() => {
    if (hydrated) {
      const savedScroll = sessionStorage.getItem('home_return_scroll_pos');
      if (savedScroll !== null) {
        const targetScroll = parseInt(savedScroll, 10);
        if (!isNaN(targetScroll)) {
          window.scrollTo({ top: targetScroll, behavior: 'instant' });
          const t1 = setTimeout(() => {
            window.scrollTo({ top: targetScroll, behavior: 'instant' });
          }, 60);
          const t2 = setTimeout(() => {
            window.scrollTo({ top: targetScroll, behavior: 'instant' });
            sessionStorage.removeItem('home_return_scroll_pos');
          }, 350);
  return () => {
            clearTimeout(t1);
            clearTimeout(t2);
          };
        }
      }
    }
  }, [hydrated]);

  useEffect(() => {
    if (loadingFinished && hydrated) {
      if (sessionStorage.getItem('home_return_scroll_pos')) {
        return;
      }
      const hash = window.location.hash;
      const hasSaintHash = hash && saints.some(s => getAnchorForSaint(s.id) === hash.substring(1) || s.id === hash.substring(1));
      if (!hasSaintHash) {
        const timer = setTimeout(() => {
          window.scrollTo({ top: 0 });
        }, 100);
  return () => clearTimeout(timer);
      }
    }
  }, [loadingFinished, hydrated]);

  const selectedNovena = useMemo(
    () => (selectedSaintId ? novenaData[selectedSaintId] : null),
    [selectedSaintId]
  );

  const selectedSaint = useMemo(
    () => {
      if (selectedSaintId === 'natal_sao_leao') {
        return {
          id: 'natal_sao_leao',
          name: 'São Leão Magno',
          imageUrl: '/images/santos/ext_b3599b38eead.jpg',
          month: 'Dezembro',
          startDate: '16/12',
          endDate: '24/12',
          feastDay: '25 de Dezembro'
        };
      }
      if (selectedSaintId === 'natal_familia') {
        return {
          id: selectedSaintId,
          name: 'Novena de Natal',
          imageUrl: 'https://iili.io/ffgFVsI.jpg',
          month: 'Dezembro',
          startDate: '16/12',
          endDate: '24/12',
          feastDay: '25 de Dezembro'
        };
      }
      return saints.find(saint => saint.id === selectedSaintId) || null;
    },
    [selectedSaintId]
  );



  const handleSelectSaint = (id: string) => {
    if (id === 'natal') {
      handleNavigateToNovena('natal_familia');
      return;
    }
    // Se clicar na novena já selecionada, desseleciona para voltar ao estado com o contorno pontilhado
    if (selectedSaintId === id) {
      setSelectedSaintId(null);
      if (typeof window !== 'undefined') {
        history.pushState(null, '', window.location.pathname);
      }
      return;
    }
    setSelectedSaintId(id);
    const saint = saints.find(s => s.id === id);
    if (saint) {
      const saintMonths = saint.month.split('/').map(m => m.trim());
      // Se o mês selecionado atualmente já contém este santo, não altera o mês para evitar recriação do carrossel
      if (!saintMonths.includes(selectedMonth)) {
        setSelectedMonth(saintMonths[0]);
      }
    }
    
    // Tema específico por santo: Santa Terezinha é vermelha, São José é verde, demais voltam para o cinza padrão
    if (id === 'santa_teresinha') {
      setTheme('theme-red');
    } else if (id === 'sao_jose_operario' || id === 'sao_jose_19_marco') {
      setTheme('theme-green');
    } else {
      setTheme('theme-dark-gray');
    }

    // Acionar a rolagem suave até a novena selecionada
    setScrollTarget('title');
  };

  const handleMonthChange = (month: string) => {
    setSelectedMonth(month);
  };

  // Preload images for current month com debounce para não engasgar a rolagem
  useEffect(() => {
    if (!hydrated) return;
    
    const timer = setTimeout(() => {
      const monthSaints = saints.filter(s => s.month.split('/').map(m => m.trim()).includes(selectedMonth));
      monthSaints.forEach(saint => {
        const img = new (window as any).Image();
        img.src = saint.imageUrl;
      });
    }, 350);

  return () => clearTimeout(timer);
  }, [selectedMonth, hydrated, saints]);

  const handleSaintOfTheDayNavigation = (direction: 'prev' | 'next') => {
    setIsSaintOfTheDayOpen(false); // Close accordion before navigating
    // Add a small delay to allow the accordion to close before changing the slide
    setTimeout(() => {
      saintOfTheDayRef.current?.navigate(direction);
      saintOfTheDaySectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);
  }

  const handleSaintOfTheDayGoToToday = () => {
    setIsSaintOfTheDayOpen(false);
    setTimeout(() => {
      saintOfTheDayRef.current?.goToToday();
      saintOfTheDaySectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);
  }

  const handleNavigateToNovena = (saintId: string) => {
    setShowJoseNovenaDialog(false);
    setShowNatalNovenaDialog(false);
    setIsJoseDialogOpen(false);
    setIsMarianDialogOpen(false);

    const saint = saints.find(s => s.id === saintId);
    if (saint) {
      const saintMonths = saint.month.split('/').map(m => m.trim());
      if (!saintMonths.includes(selectedMonth)) {
        setSelectedMonth(saintMonths[0]);
      }
      setSelectedSaintId(saintId);
      // Aguarda o fechamento do diálogo (animação) antes de rolar
      // para garantir que a rolagem com comportamento 'smooth' fique visível.
      setTimeout(() => setScrollTarget('title'), 220);
    } else if (saintId === 'natal_sao_leao' || saintId === 'natal_familia') {
      setSelectedMonth('Dezembro');
      setSelectedSaintId(saintId);
      setTimeout(() => setScrollTarget('title'), 220);
    }
  }

  const handlePageTransition = (e: React.MouseEvent<HTMLElement>, url: string) => {
    e.preventDefault();
    try {
      const currentScroll = window.scrollY || scrollPosRef.current || 0;
      sessionStorage.setItem('home_return_scroll_pos', currentScroll.toString());
    } catch (err) {
      console.error('Error saving scroll position', err);
    }
    setIsMenuOpen(false);
    if (url.includes('sao-jose')) {
      setNavigatingTheme('sao-jose');
    } else if (url.includes('espaco-mariano')) {
      setNavigatingTheme('espaco-mariano');
    } else if (url.includes('encontre-seu-lugar')) {
      setNavigatingTheme('encontre-seu-lugar');
    } else {
      setNavigatingTheme('default');
    }
    setIsNavigating(true);
    // Delay de 1000ms para exibir a transição pulsante antes de navegar
    setTimeout(() => {
        router.push(url);
    }, 1000); 
  };

  const allSaintDaySearchItems = useMemo(() => {
    const normalize = (val: string) =>
      val.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

    const items: {
      month: string;
      day: number;
      saintIndex: number;
      name: string;
      imageUrl: string;
      searchKey: string;
    }[] = [];

    saintsOfTheDay.forEach((entry) => {
      const monthIdx = months.indexOf(entry.month) + 1;
      const paddedDay = String(entry.day).padStart(2, '0');
      const paddedMonth = String(monthIdx).padStart(2, '0');
      entry.saints.forEach((s, idx) => {
        items.push({
          month: entry.month,
          day: entry.day,
          saintIndex: idx,
          name: s.name,
          imageUrl: s.imageUrl,
          searchKey: normalize(`${s.name} ${entry.day} de ${entry.month} ${paddedDay}/${paddedMonth}`),
        });
      });
    });

    return items;
  }, []);

  const filteredSaintDayResults = useMemo(() => {
    const q = saintDaySearchQuery
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
    if (!q) return [];
    return allSaintDaySearchItems.filter((item) => item.searchKey.includes(q));
  }, [saintDaySearchQuery, allSaintDaySearchItems]);

  return (
    <React.Fragment>
      <LoadingScreen 
        isLoading={isNavigating || (!globalHasLoaded && !hydrated)} 
        theme={isNavigating ? navigatingTheme : 'default'}
        onFinished={() => {
          if (!isNavigating) {
            setLoadingFinished(true);
            globalHasLoaded = true;
          }
        }} 
      />
      
      <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
        {/* Botão de abrir (visível apenas quando o menu está fechado) */}
        {!isMenuOpen && (
          <Button
            variant="outline"
            size="icon"
            onClick={() => {
              calculateProgress();
              setIsMenuOpen(true);
            }}
            className={`fixed top-2 left-2 z-[100] transition-all duration-700 shadow-xl border-2 ${
              isHamburgerRed
                ? 'bg-red-700 text-white border-red-700 scale-110 shadow-red-500/40'
                : 'bg-white/20 backdrop-blur-md text-primary border-primary/30 hover:bg-white/40'
            } rounded-full w-12 h-12`}
          >
            <Menu className="h-6 w-6" />
            <span className="sr-only">Abrir menu</span>
          </Button>
        )}
        <SheetContent 
          side="left" 
          hideClose
          className="w-[88vw] sm:w-[420px] p-0 border-r-[3px] border-black/20 shadow-2xl backdrop-blur-3xl transition-all duration-500 flex flex-col h-full overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(255, 255, 255, 0.75), rgba(255, 255, 255, 0.65)), url('${getProxiedImageUrl("https://iili.io/BszsZNa.jpg")}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          {/* Top Bar Fixa com botão de fechar e título */}
          <div className="p-4 sm:p-5 bg-white/70 backdrop-blur-md shadow-sm border-b border-black/5 flex items-center justify-between shrink-0 relative z-20">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsMenuOpen(false)}
              className={`transition-all duration-500 shadow-md border-2 ${
                isHamburgerRed
                  ? 'bg-red-700 text-white border-red-700 hover:bg-red-800'
                  : 'bg-white/90 text-primary border-primary/30 hover:bg-white'
              } rounded-full w-10 h-10`}
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Fechar menu</span>
            </Button>
            <SheetTitle 
              onClick={() => setShowAdminAssistente(prev => !prev)}
              className="text-xl font-brand text-gray-800 text-center flex-1 mr-10 cursor-pointer select-none transition-colors hover:text-stone-950 active:scale-95"
              title="Menu"
            >
              Menu
            </SheetTitle>
            <SheetDescription className="sr-only">Menu principal de navegação.</SheetDescription>
          </div>

          {/* Conteúdo com rolagem contínua */}
          <div className="flex-1 overflow-y-auto custom-sidebar-scrollbar p-5 space-y-6">
            {/* Atalhos Rápidos */}
            <div className="flex flex-col gap-3">
              <ConfessionTimesModal>
                <Button variant="outline" className="w-full justify-start gap-2.5 bg-white/40 backdrop-blur-md hover:bg-white/60 text-primary border-2 border-primary/40 font-bold shadow-sm transition-all hover:scale-[1.01]">
                  <AlertCircle className="h-5 w-5 text-primary" />
                  Horários de Confissão
                </Button>
              </ConfessionTimesModal>

              <Link href="/espaco-mariano" className="w-full" onClick={(e) => handlePageTransition(e, '/espaco-mariano')}>
                <Button
                  className="w-full justify-start gap-2.5 bg-blue-900 hover:bg-blue-950 text-white shadow-sm transition-all hover:scale-[1.01]"
                >
                  <Image src={getProxiedImageUrl("https://iili.io/KpYhaae.png")} alt="Nossa Senhora" width={22} height={22} className="w-5 h-5 object-contain" />
                  Espaço Mariano
                </Button>
              </Link>

              <Link href="/encontre-seu-lugar" className="w-full" onClick={(e) => handlePageTransition(e, '/encontre-seu-lugar')}>
                <Button
                  className="w-full justify-start gap-2.5 bg-red-900 hover:bg-red-950 text-white shadow-sm transition-all hover:scale-[1.01]"
                >
                  <Image src={getProxiedImageUrl("https://iili.io/B5cDUbI.png")} alt="Encontre seu lugar" width={22} height={22} className="w-5 h-5 object-contain" />
                  Encontre Seu Lugar
                </Button>
              </Link>

              <Link href="/sao-jose" className="w-full" onClick={(e) => handlePageTransition(e, '/sao-jose')}>
                <Button
                  className="w-full justify-start gap-2.5 bg-green-900 hover:bg-green-950 text-white shadow-sm transition-all hover:scale-[1.01]"
                >
                  <Image src={getProxiedImageUrl("https://iili.io/KpYhc8u.png")} alt="São José" width={22} height={22} className="w-5 h-5 object-contain" />
                  Espaço São José
                </Button>
              </Link>

              {showAdminAssistente && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                  <Link href="/assistente" className="w-full" onClick={(e) => handlePageTransition(e, '/assistente')}>
                    <Button
                      className="w-full justify-start gap-2.5 bg-stone-700 hover:bg-stone-800 text-stone-100 border border-stone-600/40 shadow-sm font-semibold font-brand transition-all hover:scale-[1.01]"
                    >
                      <Sparkles className="h-5 w-5 text-amber-300 animate-pulse" />
                      Assistente de Textos
                    </Button>
                  </Link>
                </div>
              )}
            </div>

            {/* SEÇÃO DE PROGRESSO DAS NOVENAS */}
            <div className="pt-4 border-t border-stone-300/70 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-brand text-gray-800 flex items-center gap-2">
                  <span className="text-xl">📈</span> Seu Progresso
                </h3>
                <span className="text-xs bg-stone-200/80 text-stone-700 font-semibold px-2.5 py-0.5 rounded-full">
                  Devoção
                </span>
              </div>

              {/* Cards de Resumo */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/85 backdrop-blur-md p-3.5 rounded-2xl shadow-sm border border-emerald-200/70 flex flex-col">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Concluídas</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                  <p className="text-2xl font-extrabold text-emerald-700 font-brand">{userProgress.completed}</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">Novenas rezadas</p>
                </div>

                <div className="bg-white/85 backdrop-blur-md p-3.5 rounded-2xl shadow-sm border border-primary/20 flex flex-col">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">Em curso</span>
                    <Flame className="w-4 h-4 text-amber-600" />
                  </div>
                  <p className="text-2xl font-extrabold text-primary font-brand">{userProgress.ongoing.length}</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">Novenas ativas</p>
                </div>
              </div>

              {/* Lista: Novenas em Andamento */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between px-1">
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-amber-600" />
                    Em andamento ({userProgress.ongoing.length})
                  </p>
                </div>

                {userProgress.ongoing.length > 0 ? (
                  <div className="space-y-2.5">
                    {userProgress.ongoing.map((item) => {
                      const pct = Math.min(100, Math.round((item.day / item.totalDays) * 100));
                      const isBlue = item.colorTheme === 'blue';
                      const isGreen = item.colorTheme === 'green';
  return (
                        <div
                          key={item.id}
                          onClick={(e) => {
                            if (item.path) {
                              handlePageTransition(e, item.path);
                            } else {
                              handleNavigateToNovena(item.id);
                            }
                            setIsMenuOpen(false);
                          }}
                          className={cn(
                            "w-full bg-white/95 backdrop-blur-sm p-3.5 rounded-2xl shadow-sm border transition-all group cursor-pointer text-left block",
                            isBlue
                              ? "border-blue-200/90 hover:border-blue-500 hover:shadow-md hover:shadow-blue-500/10"
                              : isGreen
                              ? "border-emerald-200/90 hover:border-emerald-500 hover:shadow-md hover:shadow-emerald-500/10"
                              : "border-stone-200/90 hover:border-primary/50 hover:shadow-md"
                          )}
                        >
                          <div className="flex items-center gap-3">
                            {item.imageUrl ? (
                              <Image
                                src={getProxiedImageUrl(item.imageUrl)}
                                alt={item.name}
                                width={44}
                                height={44}
                                className={cn(
                                  "w-11 h-11 rounded-full object-cover shadow-sm shrink-0 group-hover:scale-105 transition-transform",
                                  isBlue
                                    ? "border-2 border-blue-400/50"
                                    : isGreen
                                    ? "border-2 border-emerald-400/50"
                                    : "border-2 border-primary/30"
                                )}
                              />
                            ) : (
                              <div
                                className={cn(
                                  "w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm shrink-0",
                                  isBlue
                                    ? "bg-blue-100 text-blue-700"
                                    : isGreen
                                    ? "bg-emerald-100 text-emerald-700"
                                    : "bg-primary/10 text-primary"
                                )}
                              >
                                ✞
                              </div>
                            )}

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-1">
                                <h4
                                  className={cn(
                                    "font-brand font-bold text-sm transition-colors truncate",
                                    isBlue
                                      ? "text-blue-950 group-hover:text-blue-700"
                                      : isGreen
                                      ? "text-stone-900 group-hover:text-emerald-700"
                                      : "text-gray-800 group-hover:text-primary"
                                  )}
                                >
                                  {item.name}
                                </h4>
                                <span
                                  className={cn(
                                    "text-[11px] px-2 py-0.5 rounded-full font-bold whitespace-nowrap shrink-0 border",
                                    isBlue
                                      ? "bg-blue-50 text-blue-700 border-blue-200"
                                      : isGreen
                                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                      : "bg-primary/10 text-primary border-primary/20"
                                  )}
                                >
                                  Dia {item.day} de {item.totalDays}
                                </span>
                              </div>

                              {/* Barra de Progresso elegante e fina */}
                              <div
                                className={cn(
                                  "mt-2 w-full rounded-full h-1.5 overflow-hidden border",
                                  isBlue
                                    ? "bg-blue-100/80 border-blue-200/60"
                                    : isGreen
                                    ? "bg-emerald-100/80 border-emerald-200/60"
                                    : "bg-stone-100 border-stone-200/80"
                                )}
                              >
                                <div
                                  className={cn(
                                    "h-full rounded-full transition-all duration-500",
                                    isBlue
                                      ? "bg-gradient-to-r from-blue-600 to-indigo-600"
                                      : isGreen
                                      ? "bg-gradient-to-r from-emerald-600 to-teal-600"
                                      : "bg-gradient-to-r from-primary to-amber-600"
                                  )}
                                  style={{ width: `${pct}%` }}
                                />
                              </div>

                              <div className="flex items-center justify-between mt-1 text-[11px] text-gray-500">
                                <span className={isBlue ? "text-blue-700 font-medium" : ""}>
                                  {pct}% concluído
                                </span>
                                <span
                                  className={cn(
                                    "font-semibold group-hover:underline",
                                    isBlue
                                      ? "text-blue-700"
                                      : isGreen
                                      ? "text-emerald-700"
                                      : "text-primary"
                                  )}
                                >
                                  Rezar hoje →
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-dashed border-stone-300 text-center">
                    <p className="text-xs text-stone-600">
                      Nenhuma novena ou consagração em andamento no momento. Escolha uma abaixo para iniciar!
                    </p>
                  </div>
                )}
              </div>

              {/* Lista: Novenas Concluídas */}
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center justify-between px-1">
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Concluídas ({userProgress.completedList.length})
                  </p>
                </div>

                {userProgress.completedList.length > 0 ? (
                  <div className="space-y-2">
                    {userProgress.completedList.map((item) => {
                      const isBlue = item.colorTheme === 'blue';
  return (
                        <div
                          key={item.id}
                          onClick={(e) => {
                            if (item.path) {
                              handlePageTransition(e, item.path);
                            } else {
                              handleNavigateToNovena(item.id);
                            }
                            setIsMenuOpen(false);
                          }}
                          className={cn(
                            "w-full bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-sm border transition-all group cursor-pointer flex items-center justify-between gap-3 text-left",
                            isBlue
                              ? "border-blue-100/90 hover:border-blue-400 hover:shadow-md"
                              : "border-emerald-100/90 hover:border-emerald-300 hover:shadow-md"
                          )}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {item.imageUrl ? (
                              <Image
                                src={getProxiedImageUrl(item.imageUrl)}
                                alt={item.name}
                                width={36}
                                height={36}
                                className={cn(
                                  "w-9 h-9 rounded-full object-cover shadow-sm shrink-0",
                                  isBlue
                                    ? "border border-blue-500/40"
                                    : "border border-emerald-500/40"
                                )}
                              />
                            ) : (
                              <div
                                className={cn(
                                  "w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shrink-0",
                                  isBlue
                                    ? "bg-blue-100 text-blue-700"
                                    : "bg-emerald-100 text-emerald-700"
                                )}
                              >
                                ✓
                              </div>
                            )}
                            <div className="min-w-0">
                              <h4
                                className={cn(
                                  "font-brand font-bold text-sm transition-colors truncate",
                                  isBlue
                                    ? "text-gray-800 group-hover:text-blue-800"
                                    : "text-gray-800 group-hover:text-emerald-800"
                                )}
                              >
                                {item.name}
                              </h4>
                              <p className="text-[11px] text-gray-500">
                                {item.totalDays} dias concluídos
                              </p>
                            </div>
                          </div>

                          <span
                            className={cn(
                              "text-[11px] border px-2 py-0.5 rounded-full font-bold flex items-center gap-1 shrink-0 transition-colors",
                              isBlue
                                ? "bg-blue-50 text-blue-700 border-blue-200/80 group-hover:bg-blue-100"
                                : "bg-emerald-50 text-emerald-700 border-emerald-200/80 group-hover:bg-emerald-100"
                            )}
                          >
                            <RotateCcw className="w-3 h-3" /> Rezar
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-dashed border-stone-300 text-center">
                    <p className="text-xs text-stone-500">
                      Ao completar os dias de uma novena ou consagração, seu progresso ficará registrado aqui.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      <div className={cn(
          "transition-all duration-700 ease-in-out", 
          (globalHasLoaded || hydrated) && !isNavigating ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-[100%] animate-gate-up"
      )}>
        <div className="container mx-auto p-4 md:p-8 max-w-5xl text-stone-900">

          <Header />
          <WeeklyDevotions onLiturgyClick={() => saintOfTheDayRef.current?.openAndScrollToLiturgy()} />

          <div className="relative mt-12" ref={saintOfTheDaySectionRef}>
            <div className="flex justify-center -mb-px relative z-30">
              <div className="relative flex flex-col items-center">
                <div className={cn(
                  "bg-gray-100/70 backdrop-blur-md rounded-t-3xl border-t border-x border-white/30 shadow-[0_-8px_20px_-8px_rgba(0,0,0,0.15)] relative z-20 transition-all duration-300 ease-out flex items-center justify-center overflow-hidden",
                  isSaintDaySearchOpen ? "w-[min(92vw,380px)] px-3 py-1.5" : "px-7 py-2"
                )}>
                  {!isSaintDaySearchOpen ? (
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-brand text-center text-stone-800 tracking-wide whitespace-nowrap">
                        Santo do Dia
                      </h2>
                      <button
                        type="button"
                        onClick={() => {
                          setIsSaintDaySearchOpen(true);
                          setTimeout(() => saintDaySearchInputRef.current?.focus(), 40);
                        }}
                        aria-label="Pesquisar santo do dia"
                        title={saintDaySearchQuery ? `Continuar pesquisa: "${saintDaySearchQuery}"` : "Pesquisar santo do dia"}
                        className={cn(
                          "w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer active:scale-95 relative",
                          saintDaySearchQuery.trim()
                            ? "text-primary bg-white/80 ring-1 ring-primary/30"
                            : "text-stone-600 hover:text-primary hover:bg-white/70"
                        )}
                      >
                        <Search className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="relative w-full flex items-center animate-in fade-in zoom-in-95 duration-200">
                      <Search className="w-4 h-4 text-primary shrink-0 ml-1.5" />
                      <input
                        ref={saintDaySearchInputRef}
                        type="text"
                        value={saintDaySearchQuery}
                        onChange={(e) => setSaintDaySearchQuery(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Escape') {
                            setSaintDaySearchQuery('');
                            setIsSaintDaySearchOpen(false);
                          }
                        }}
                        placeholder="Pesquisar santo do dia ou data..."
                        aria-label="Pesquisar santo do dia em tempo real"
                        className="w-full bg-transparent px-2.5 py-1 text-sm text-stone-800 placeholder:text-stone-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setSaintDaySearchQuery('');
                          setIsSaintDaySearchOpen(false);
                        }}
                        aria-label="Fechar pesquisa"
                        title="Fechar pesquisa"
                        className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-stone-500 hover:text-stone-800 hover:bg-white/70 transition-colors cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {isSaintDaySearchOpen && saintDaySearchQuery.trim() !== '' && (
                  <div className="absolute top-full mt-1 w-[min(92vw,380px)] max-h-72 overflow-y-auto rounded-2xl bg-white/95 backdrop-blur-md border border-stone-200 shadow-2xl z-40 divide-y divide-stone-100">
                    {filteredSaintDayResults.length > 0 ? (
                      filteredSaintDayResults.map((item) => (
                        <button
                          key={`${item.month}-${item.day}-${item.saintIndex}`}
                          type="button"
                          onClick={() => {
                            saintOfTheDayRef.current?.selectSaintByDate(item.month, item.day, item.saintIndex);
                            setIsSaintDaySearchOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-3.5 py-2.5 text-left hover:bg-stone-100/90 transition-colors cursor-pointer"
                        >
                          <img
                            src={getProxiedImageUrl(item.imageUrl)}
                            alt={item.name}
                            className="w-9 h-9 rounded-full object-cover shrink-0 border border-stone-200"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-stone-800 truncate">{item.name}</p>
                            <p className="text-xs text-stone-500">{item.day} de {item.month}</p>
                          </div>
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-4 text-center text-xs text-stone-500">
                        Nenhum santo encontrado para "{saintDaySearchQuery.trim()}".
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
            <SaintOfTheDay
              ref={saintOfTheDayRef}
              triggerTheme={theme}
              isOpenInitially={isSaintOfTheDayOpen}
              onToggle={setIsSaintOfTheDayOpen}
              onIsTodayChange={setIsSaintOfTheDayToday}
            />
            <div
              className={cn(
                "absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 flex flex-col items-center justify-center z-20"
              )}
            >
              <div className="flex items-center justify-center gap-2">
                <Button
                  variant="outline"
                  className="h-8 px-4 bg-white/70 backdrop-blur-sm text-primary hover:bg-primary hover:text-primary-foreground shadow-lg border-primary/20 border"
                  onClick={(e) => { e.stopPropagation(); e.currentTarget.blur(); handleSaintOfTheDayNavigation('prev'); }}
                >
                  Dia anterior
                </Button>
                <Button
                  variant="outline"
                  className="h-8 px-4 bg-white/70 backdrop-blur-sm text-primary hover:bg-primary hover:text-primary-foreground shadow-lg border-primary/20 border"
                  onClick={(e) => { e.stopPropagation(); e.currentTarget.blur(); handleSaintOfTheDayNavigation('next'); }}
                >
                  Próximo dia
                </Button>
              </div>

              {/* Botão Hoje abaixo dos botões centralizado, surgindo apenas quando não for o dia atual */}
              <div
                className={cn(
                  "absolute top-full mt-2 flex items-center justify-center transition-all duration-300 ease-out",
                  !isSaintOfTheDayToday
                    ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                    : "opacity-0 -translate-y-2 scale-90 pointer-events-none"
                )}
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="h-7 px-3.5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md text-primary hover:bg-primary hover:text-primary-foreground shadow-md border-primary/30 border text-xs font-semibold rounded-full flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    e.currentTarget.blur();
                    handleSaintOfTheDayGoToToday();
                  }}
                  title="Voltar para a data de hoje"
                >
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                  Hoje
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-20 w-full flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/espaco-mariano" onClick={(e) => handlePageTransition(e, '/espaco-mariano')}>
              <button className="flex flex-row items-center justify-center gap-3 px-4 py-3 bg-blue-900/90 text-white rounded-lg shadow-md cursor-pointer transition-all hover:scale-105 hover:shadow-xl w-auto">
                <Image src={getProxiedImageUrl("https://iili.io/KpYhaae.png")} alt="Nossa Senhora" width={24} height={24} className="w-6 h-6 object-contain" />
                <span className="font-brand text-sm text-center font-semibold">Espaço Mariano</span>
              </button>
            </Link>

            <Link href="/encontre-seu-lugar" onClick={(e) => handlePageTransition(e, '/encontre-seu-lugar')}>
              <button className="flex flex-row items-center justify-center gap-3 px-4 py-3 bg-red-900/90 text-white rounded-lg shadow-md cursor-pointer transition-all hover:scale-105 hover:shadow-xl w-auto">
                <Image src={getProxiedImageUrl("https://iili.io/B5cDUbI.png")} alt="Encontre seu lugar" width={24} height={24} className="w-6 h-6 object-contain" />
                <span className="font-brand text-sm text-center font-semibold">Encontre Seu Lugar</span>
              </button>
            </Link>

            <Link href="/sao-jose" onClick={(e) => handlePageTransition(e, '/sao-jose')}>
              <button className="flex flex-row items-center justify-center gap-3 px-4 py-3 bg-green-900/90 text-white rounded-lg shadow-md cursor-pointer transition-all hover:scale-105 hover:shadow-xl w-auto">
                <Image src={getProxiedImageUrl("https://iili.io/KpYhc8u.png")} alt="São José" width={24} height={24} className="w-6 h-6 object-contain" />
                <span className="font-brand text-sm text-center font-semibold">Espaço São José</span>
              </button>
            </Link>

          </div>


          <div ref={novenaSectionRef} className="mt-16">
            <div className="flex justify-center -mb-px">
              <div className={cn(
                "bg-gray-100/70 backdrop-blur-md rounded-t-3xl border-t border-x border-white/30 shadow-[0_-8px_20px_-8px_rgba(0,0,0,0.15)] relative z-20 transition-all duration-300 ease-out flex items-center justify-center overflow-hidden",
                isNovenaSearchOpen ? "w-[min(92vw,380px)] px-3 py-1.5" : "px-7 py-2"
              )}>
                {!isNovenaSearchOpen ? (
                  <div className="flex items-center gap-2">
                    <h2 id="saints-nav-title" className="text-base font-brand text-center text-stone-800 tracking-wide whitespace-nowrap">
                      Novenas de {selectedMonth}
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        setIsNovenaSearchOpen(true);
                        setTimeout(() => novenaSearchInputRef.current?.focus(), 40);
                      }}
                      aria-label="Pesquisar novena do santo"
                      title="Pesquisar novena do santo"
                      className="w-7 h-7 rounded-full flex items-center justify-center text-stone-600 hover:text-primary hover:bg-white/70 transition-all cursor-pointer active:scale-95"
                    >
                      <Search className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="relative w-full flex items-center animate-in fade-in zoom-in-95 duration-200">
                    <Search className="w-4 h-4 text-primary shrink-0 ml-1.5" />
                    <input
                      ref={novenaSearchInputRef}
                      type="text"
                      value={novenaSearchQuery}
                      onChange={(e) => setNovenaSearchQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') {
                          setNovenaSearchQuery('');
                          setIsNovenaSearchOpen(false);
                        }
                      }}
                      placeholder="Pesquisar novena ou santo..."
                      aria-label="Pesquisar novena ou santo em tempo real"
                      className="w-full bg-transparent px-2.5 py-1 text-sm text-stone-800 placeholder:text-stone-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setNovenaSearchQuery('');
                        setIsNovenaSearchOpen(false);
                      }}
                      aria-label="Fechar pesquisa"
                      title="Fechar pesquisa"
                      className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-stone-500 hover:text-stone-800 hover:bg-white/70 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div id="saint-selector-container" className="bg-gray-100/70 backdrop-blur-sm rounded-xl shadow-lg p-4 relative border border-white/20">
              <SaintSelector
                saints={saints}
                months={months}
                selectedMonth={selectedMonth}
                onMonthChange={handleMonthChange}
                selectedSaintId={selectedSaintId}
                onSaintSelect={handleSelectSaint}
                closestSaintId={closestSaintId}
                searchQuery={novenaSearchQuery}
              />
            </div>
          </div>

          <div className="mt-8" ref={novenaDisplaySectionRef}>
            <NovenaDisplay
              novena={selectedNovena ?? undefined}
              saint={selectedSaint ?? undefined}
              theme={theme}
              setTheme={setTheme}
              onSwitchNovena={handleNavigateToNovena}
            />
          </div>
          <Footer />
        </div>
      </div>
      <AlertDialog open={showJoseNovenaDialog} onOpenChange={setShowJoseNovenaDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Qual novena a São José você gostaria de rezar?</AlertDialogTitle>
            <AlertDialogDescription>
              A Igreja dedica dois dias a São José, com diferentes ênfases em sua missão.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => handleNavigateToNovena('sao_jose')}>
              São José, Esposo da Virgem Maria (19 de Março)
            </AlertDialogAction>
            <AlertDialogAction onClick={() => handleNavigateToNovena('sao_jose_operario')}>
              São José Operário (1 de Maio)
            </AlertDialogAction>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={showNatalNovenaDialog} onOpenChange={setShowNatalNovenaDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Qual Novena de Natal você gostaria de rezar?</AlertDialogTitle>
            <AlertDialogDescription>
              Escolha entre as meditações profundas de São Leão Magno ou a novena para rezar em família.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col gap-2 sm:flex-row">
            <AlertDialogAction onClick={() => handleNavigateToNovena('natal_sao_leao')}>
              Novena com São Leão Magno
            </AlertDialogAction>
            <AlertDialogAction onClick={() => handleNavigateToNovena('natal_familia')}>
              Novena de Natal em Família
            </AlertDialogAction>
            <AlertDialogAction onClick={() => handleNavigateToNovena('natal_aci_digital')}>
              Novena de Natal (ACI Digital)
            </AlertDialogAction>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <ConfessionTimesModal />
      </React.Fragment>
    );
}
