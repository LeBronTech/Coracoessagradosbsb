'use client';

import { useState, useEffect, useMemo, useCallback, forwardRef, useImperativeHandle, useRef } from 'react';
import Image from 'next/image';
import { saintsOfTheDay, months as allMonths } from '@/lib/data';
import type { SaintStory } from '@/lib/data';
import { liturgicalCalendar, type LiturgicalDay } from '@/lib/liturgical-calendar';
import { BibleModal } from '@/components/bible-modal';
import { resolveSaintsWithPriority, getDynamicLiturgicalDay } from '@/lib/liturgy-engine';
import { findBiblePassage } from '@/lib/bible-cnbb-data';
import { cn, formatSaintName, getProxiedImageUrl, getDropCapClass } from '@/lib/utils';
import type { Theme as NovenaTheme } from '@/app/page';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronLeft, ChevronRight, Loader2, Info, Maximize2, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import useEmblaCarousel from 'embla-carousel-react';
import type { EmblaCarouselType, EmblaOptionsType } from 'embla-carousel';

interface LiturgicalColorDetail {
  title: string;
  name: string;
  meaning: string;
  usage: string;
  badgeClass: string;
  dotClass: string;
}

const LITURGICAL_COLORS_INFO: Record<string, LiturgicalColorDetail> = {
  Verde: {
    title: 'Cor Litúrgica Verde',
    name: 'Verde',
    meaning: 'Simboliza a esperança cristã, a vida nova, a constância e o amadurecimento espiritual na graça de Deus.',
    usage: 'Usada durante o Tempo Comum (a maior parte do ano litúrgico), recordando a caminhada fiel do discípulo que escuta e pratica a Palavra de Deus.',
    badgeClass: 'border-green-500 text-green-700 bg-green-50 hover:bg-green-100/80',
    dotClass: 'bg-green-600',
  },
  Branco: {
    title: 'Cor Litúrgica Branca',
    name: 'Branco',
    meaning: 'Simboliza a pureza, a santidade, a alegria pascal, a luz divina e a vitória de Cristo sobre a morte.',
    usage: 'Usada nos Tempos do Natal e da Páscoa; nas solenidades e festas do Senhor (exceto a Paixão), da Virgem Maria, dos Anjos e dos santos não mártires.',
    badgeClass: 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50',
    dotClass: 'bg-gray-400',
  },
  Vermelho: {
    title: 'Cor Litúrgica Vermelha',
    name: 'Vermelho',
    meaning: 'Simboliza o ardor do amor de Deus, o fogo do Espírito Santo e o sangue derramado no martírio por fidelidade a Cristo.',
    usage: 'Usada no Domingo de Ramos, Sexta-feira Santa, Domingo de Pentecostes, celebrações da Paixão do Senhor e nas festas dos Apóstolos, Evangelistas e Mártires.',
    badgeClass: 'border-red-500 text-red-700 bg-red-50 hover:bg-red-100/80',
    dotClass: 'bg-red-600',
  },
  Roxo: {
    title: 'Cor Litúrgica Roxa',
    name: 'Roxo',
    meaning: 'Simboliza a penitência, a sobriedade, a conversão do coração, o recolhimento e a humilde preparação espiritual.',
    usage: 'Usada no Tempo do Advento (espera pelo Natal), na Quaresma (preparação para a Páscoa) e nas celebrações e sufrágios pelos fiéis defuntos.',
    badgeClass: 'border-purple-500 text-purple-700 bg-purple-50 hover:bg-purple-100/80',
    dotClass: 'bg-purple-600',
  },
  Rosa: {
    title: 'Cor Litúrgica Rosa',
    name: 'Rosa',
    meaning: 'Simboliza uma suave pausa jubiloso e o alívio espiritual antecipado em meio ao clima austero de penitência.',
    usage: 'Usada apenas em dois domingos do ano: no 3º Domingo do Advento (Domingo Gaudete) e no 4º Domingo da Quaresma (Domingo Laetare).',
    badgeClass: 'border-pink-500 text-pink-700 bg-pink-50 hover:bg-pink-100/80',
    dotClass: 'bg-pink-600',
  },
};

const MONTH_CAROUSEL_OPTIONS: EmblaOptionsType = { loop: true, align: 'center', containScroll: false };

type Theme = 'light' | 'dark';

const themeDotClasses: Record<Theme, string> = {
  'light': 'bg-gray-100',
  'dark': 'bg-gray-700',
};

const seasonTranslation: Record<string, string> = {
  'Advent': 'Advento',
  'Christmas': 'Tempo do Natal',
  'Ordinary Time': 'Tempo Comum',
  'Lent': 'Quaresma',
  'Easter': 'Tempo da Páscoa'
};

// Cache global em memória para imagens já carregadas na sessão
const globalLoadedImages = new Set<string>();

function SingleSaintImage({ saint, isOpen }: { saint: SaintStory; isOpen: boolean }) {
  const proxiedUrl = getProxiedImageUrl(saint.imageUrl);
  const [prevUrl, setPrevUrl] = useState(proxiedUrl);
  const [isLoading, setIsLoading] = useState(() => !globalLoadedImages.has(proxiedUrl));
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  if (prevUrl !== proxiedUrl) {
    setPrevUrl(proxiedUrl);
    setIsLoading(!globalLoadedImages.has(proxiedUrl));
  }

  useEffect(() => {
    if (!isLoading) return;

    // Timeout de segurança: se após 2.5s o evento não disparar, libera a exibição da imagem
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, [proxiedUrl, isLoading]);

  return (
    <>
      <div
        onClick={(e) => {
          if (isOpen) {
            e.stopPropagation();
            setIsZoomOpen(true);
          }
        }}
        className={cn(
          "saint-image-wrapper single relative shrink-0",
          isOpen && "open group/img cursor-zoom-in"
        )}
      >
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/35 backdrop-blur-[2px] z-20 pointer-events-none animate-in fade-in duration-200">
            <Loader2 className="w-5 h-5 md:w-8 md:h-8 text-white animate-spin drop-shadow-md" />
          </div>
        )}
        <Image
          key={proxiedUrl}
          src={proxiedUrl}
          alt={saint.name}
          width={220}
          height={220}
          priority={true}
          onLoad={() => {
            if (proxiedUrl) globalLoadedImages.add(proxiedUrl);
            setIsLoading(false);
          }}
          onError={() => {
            setIsLoading(false);
          }}
          ref={(node) => {
            if (node && (node as any).complete && (node as any).naturalWidth > 0) {
              if (proxiedUrl) globalLoadedImages.add(proxiedUrl);
              setIsLoading(false);
            }
          }}
          className={cn(
            "saint-image transition-opacity duration-300 w-full h-full rounded-full object-cover",
            isLoading ? "opacity-20" : "opacity-100"
          )}
          style={{ objectPosition: (saint as any).imageObjectPosition ?? 'center' }}
        />
        {isOpen && (
          <div className="absolute inset-0 bg-black/25 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 rounded-full flex items-center justify-center pointer-events-none">
            <Maximize2 className="w-5 h-5 text-white drop-shadow-lg" />
          </div>
        )}
      </div>

      <Dialog open={isZoomOpen} onOpenChange={setIsZoomOpen}>
        <DialogContent
          showCloseButton={false}
          onClick={(e) => e.stopPropagation()}
          className="max-w-[95vw] sm:max-w-[90vw] lg:max-w-[85vw] p-0 overflow-hidden bg-transparent border-none shadow-none focus:outline-none"
        >
          <DialogHeader className="sr-only">
            <DialogTitle>{saint.name}</DialogTitle>
          </DialogHeader>
          <div className="relative flex flex-col items-center justify-center gap-4">
            <div className="relative flex items-center justify-center w-full min-h-[75vh] sm:min-h-[85vh] pt-12">
              <div className="relative w-fit max-w-full">
                <DialogClose className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 z-[110] p-1.5 rounded-full bg-black/70 hover:bg-black/90 backdrop-blur-md border border-white/40 text-white transition-all hover:scale-105 active:scale-95 shadow-xl cursor-pointer">
                  <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </DialogClose>
                <div className="relative">
                  <Image
                    src={proxiedUrl}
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
                {saint.name}
              </h3>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

function MultipleSaintImageItem({
  saint,
  index,
  isOpen,
  selectedIndex,
  onSelect,
}: {
  saint: SaintStory;
  index: number;
  isOpen: boolean;
  selectedIndex: number;
  onSelect?: (index: number) => void;
}) {
  const proxiedUrl = getProxiedImageUrl(saint.imageUrl);
  const [prevUrl, setPrevUrl] = useState(proxiedUrl);
  const [isLoading, setIsLoading] = useState(() => !globalLoadedImages.has(proxiedUrl));

  if (prevUrl !== proxiedUrl) {
    setPrevUrl(proxiedUrl);
    setIsLoading(!globalLoadedImages.has(proxiedUrl));
  }

  useEffect(() => {
    if (!isLoading) return;

    // Timeout de segurança: se após 2.5s o evento não disparar, libera a exibição da imagem
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, [proxiedUrl, isLoading]);

  return (
    <div
      onClick={(e) => {
        if (isOpen && onSelect) {
          e.stopPropagation();
          onSelect(index);
        }
      }}
      className={cn(
        "saint-image",
        `image-${index}`,
        "relative overflow-hidden flex items-center justify-center p-0",
        isOpen && index !== selectedIndex && "cursor-pointer hover:brightness-110 active:scale-95",
        isOpen && (index === selectedIndex ? 'saint-image--active' : 'saint-image--inactive')
      )}
      style={{
        cursor: isOpen && index !== selectedIndex ? 'pointer' : 'default',
        objectPosition: (saint as any).imageObjectPosition ?? 'center',
      }}
    >
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/35 backdrop-blur-[2px] rounded-full z-10 pointer-events-none animate-in fade-in duration-200">
          <Loader2 className="w-4 h-4 text-white animate-spin drop-shadow-md" />
        </div>
      )}
      <Image
        key={proxiedUrl}
        src={proxiedUrl}
        alt={saint.name}
        width={64}
        height={64}
        priority={true}
        onLoad={() => {
          if (proxiedUrl) globalLoadedImages.add(proxiedUrl);
          setIsLoading(false);
        }}
        onError={() => {
          setIsLoading(false);
        }}
        ref={(node) => {
          if (node && (node as any).complete && (node as any).naturalWidth > 0) {
            if (proxiedUrl) globalLoadedImages.add(proxiedUrl);
            setIsLoading(false);
          }
        }}
        className={cn(
          "w-full h-full object-cover rounded-full transition-opacity duration-300",
          isLoading ? "opacity-20" : "opacity-100"
        )}
        style={{ objectPosition: (saint as any).imageObjectPosition ?? 'center' }}
      />
    </div>
  );
}

function SaintImages({ saints, isOpen, selectedIndex, onSelect }: { saints: SaintStory[]; isOpen: boolean; selectedIndex: number; onSelect?: (index: number) => void; }) {
  if (saints.length === 1) {
    return <SingleSaintImage saint={saints[0]} isOpen={isOpen} />;
  }

  if (saints.length > 1) {
    return (
      <div className={cn("saint-image-wrapper multiple", `count-${saints.length}`, isOpen && "open")}>
        {saints.map((saint, index) => (
          <MultipleSaintImageItem
            key={saint.name + saint.imageUrl}
            saint={saint}
            index={index}
            isOpen={isOpen}
            selectedIndex={selectedIndex}
            onSelect={onSelect}
          />
        ))}
      </div>
    );
  }

  return null;
}


function ThemeSelector({ theme, setTheme }: { theme: Theme, setTheme: (theme: Theme) => void }) {
  return (
    <div className="absolute top-4 right-3 flex gap-2 bg-transparent px-2 py-1 rounded-full z-20">
      {(['light', 'dark'] as Theme[]).map((t) => (
        <button
          key={t}
          onClick={(e) => {
            e.stopPropagation();
            setTheme(t);
          }}
          title={`Tema ${t === 'light' ? 'Claro' : 'Escuro'}`}
          className={cn(
            'w-4 h-4 rounded-full cursor-pointer transition-all duration-200 border border-black/20 shadow-md',
            'hover:scale-110',
            theme === t ? 'scale-125 ring-2 ring-offset-2 ring-accent' : '',
            themeDotClasses[t]
          )}
        />
      ))}
    </div>
  );
}

export function SaintOfTheDaySkeleton() {
  return (
    <div className="p-4 md:p-6 bg-gray-100/70 backdrop-blur-sm rounded-xl shadow-lg mt-2 relative">
      <div className="flex items-center justify-between mb-2">
        <Skeleton className="h-10 w-10" />
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-10 w-10" />
      </div>
      <Skeleton className="h-24 w-full rounded-lg" />
    </div>
  );
};

export interface SaintOfTheDayRef {
  navigate: (direction: 'prev' | 'next') => void;
  openAndScrollToLiturgy: () => void;
  goToToday: () => void;
  selectSaintByDate: (month: string, day: number, saintIndex?: number) => void;
}

interface SaintOfTheDayProps {
  triggerTheme: NovenaTheme;
  isOpenInitially?: boolean;
  onToggle?: (isOpen: boolean) => void;
  onIsTodayChange?: (isToday: boolean) => void;
}

const SaintOfTheDay = forwardRef<SaintOfTheDayRef, SaintOfTheDayProps>(({ triggerTheme, isOpenInitially = false, onToggle, onIsTodayChange }, ref) => {
  const liturgySectionRef = useRef<HTMLDivElement>(null);
  const pendingSlideRef = useRef<number | null>(null);
  const pendingSaintIndexRef = useRef<number | null>(null);
  const pendingOpenRef = useRef<boolean>(false);
  const [openAccordion, setOpenAccordion] = useState(isOpenInitially);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedSaintInDayIndex, setSelectedSaintInDayIndex] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const [bibleModalData, setBibleModalData] = useState<{ ref: string; label: string } | null>(null);
  const [theme, setTheme] = useState<Theme>('light');
  const [isLiturgicalColorInfoOpen, setIsLiturgicalColorInfoOpen] = useState(false);
  const colorHoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleColorMouseEnter = () => {
    if (colorHoverTimeoutRef.current) clearTimeout(colorHoverTimeoutRef.current);
    setIsLiturgicalColorInfoOpen(true);
  };

  const handleColorMouseLeave = () => {
    if (colorHoverTimeoutRef.current) clearTimeout(colorHoverTimeoutRef.current);
    colorHoverTimeoutRef.current = setTimeout(() => {
      setIsLiturgicalColorInfoOpen(false);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (colorHoverTimeoutRef.current) clearTimeout(colorHoverTimeoutRef.current);
    };
  }, []);

  const months = useMemo(() => ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'], []);
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const [monthCarouselRef, monthCarouselApi] = useEmblaCarousel(MONTH_CAROUSEL_OPTIONS);

  useEffect(() => {
    const handlePopState = () => {
      if (openAccordion) {
        setOpenAccordion(false);
      }
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [openAccordion]);

  useEffect(() => {
    if (openAccordion) {
      window.history.pushState({ modal: 'saintOfTheDay' }, '');
    }
  }, [openAccordion]);

  const saintsForCurrentMonth = useMemo(() => {
    if (!selectedMonth) return [];
    return saintsOfTheDay.filter(day => day.month === selectedMonth);
  }, [selectedMonth]);

  // Calculate liturgical data dynamically to support multiannual cycles and movable feasts
  const liturgicalData = useMemo(() => {
    if (!selectedMonth) return null;
    const currentDayData = saintsForCurrentMonth[currentSlide];

    if (!currentDayData) return null;

    const monthIndex = allMonths.indexOf(currentDayData.month); // 0-11
    if (monthIndex === -1) return null;

    const currentYear = new Date().getFullYear();
    const date = new Date(currentYear, monthIndex, currentDayData.day);

    return getDynamicLiturgicalDay(date);
  }, [saintsForCurrentMonth, currentSlide, allMonths, selectedMonth]);

  const handleMonthChange = useCallback((monthIndex: number) => {
    const month = months[monthIndex];
    setSelectedMonth(month);

    // Se houver um slide pendente (definido pela navegação manual), usa-o. 
    // Caso contrário, reseta para 0.
    const targetSlide = pendingSlideRef.current !== null ? pendingSlideRef.current : 0;
    setCurrentSlide(targetSlide);
    pendingSlideRef.current = null;

    const targetSaintIdx = pendingSaintIndexRef.current !== null ? pendingSaintIndexRef.current : 0;
    setSelectedSaintInDayIndex(targetSaintIdx);
    pendingSaintIndexRef.current = null;

    if (pendingOpenRef.current) {
      pendingOpenRef.current = false;
      setOpenAccordion(true);
      onToggle?.(true);
    } else if (openAccordion) {
      setOpenAccordion(false);
    }
  }, [months, openAccordion, onToggle]);

  useEffect(() => {
    if (!monthCarouselApi) return;
    const onSelect = () => {
      if (monthCarouselApi) {
        const selectedIndex = monthCarouselApi.selectedScrollSnap();
        if (months[selectedIndex] !== selectedMonth) {
          handleMonthChange(selectedIndex);
        }
      }
    }
    monthCarouselApi.on('select', onSelect);

    return () => { monthCarouselApi.off('select', onSelect) };
  }, [monthCarouselApi, handleMonthChange, months, selectedMonth]);


  useEffect(() => {
    const today = new Date();
    const currentMonthName = allMonths[today.getMonth()];

    let initialMonth = 'Janeiro';
    if (months.includes(currentMonthName)) {
      initialMonth = currentMonthName;
    }
    setSelectedMonth(initialMonth);

    if (monthCarouselApi) {
      const targetIndex = months.indexOf(initialMonth);
      if (targetIndex !== -1) {
        monthCarouselApi.scrollTo(targetIndex, true);
      }
    }

    if (initialMonth === currentMonthName) {
      const dayOfMonth = today.getDate();
      const saintsForTodayMonth = saintsOfTheDay.filter(s => s.month === currentMonthName);
      const initialIndex = saintsForTodayMonth.findIndex(day => day.day >= dayOfMonth);
      const startIndex = initialIndex !== -1 ? initialIndex : 0;
      setCurrentSlide(startIndex);
    } else {
      setCurrentSlide(0);
    }

    setHydrated(true);
  }, [monthCarouselApi, months]);

  const handleNavigation = useCallback((direction: 'prev' | 'next') => {
    const totalSlides = saintsForCurrentMonth.length;
    if (totalSlides === 0 || !selectedMonth) return;

    const currentMonthIndex = months.indexOf(selectedMonth);

    if (direction === 'next') {
      if (currentSlide === totalSlides - 1) {
        // Encontra o próximo mês que tem santos
        let nextMonthIndex = (currentMonthIndex + 1) % 12;
        let found = false;

        for (let i = 0; i < 11; i++) {
          const month = months[nextMonthIndex];
          if (saintsOfTheDay.some(day => day.month === month)) {
            found = true;
            break;
          }
          nextMonthIndex = (nextMonthIndex + 1) % 12;
        }

        if (found) {
          pendingSlideRef.current = 0;
          monthCarouselApi?.scrollTo(nextMonthIndex);
        }
      } else {
        setCurrentSlide(prev => prev + 1);
        setSelectedSaintInDayIndex(0);
      }
    } else {
      if (currentSlide === 0) {
        // Encontra o mês anterior que tem santos
        let prevMonthIndex = (currentMonthIndex - 1 + 12) % 12;
        let found = false;

        for (let i = 0; i < 11; i++) {
          const month = months[prevMonthIndex];
          if (saintsOfTheDay.some(day => day.month === month)) {
            found = true;
            break;
          }
          prevMonthIndex = (prevMonthIndex - 1 + 12) % 12;
        }

        if (found) {
          const prevMonth = months[prevMonthIndex];
          const prevMonthSaints = saintsOfTheDay.filter(day => day.month === prevMonth);

          pendingSlideRef.current = prevMonthSaints.length - 1;
          monthCarouselApi?.scrollTo(prevMonthIndex);
        }
      } else {
        setCurrentSlide(prev => prev - 1);
        setSelectedSaintInDayIndex(0);
      }
    }

    if (openAccordion) {
      setOpenAccordion(false);
    }
  }, [saintsForCurrentMonth, selectedMonth, months, currentSlide, monthCarouselApi, openAccordion, saintsOfTheDay]);

  const openAndScrollToLiturgy = useCallback(() => {
    setOpenAccordion(true);
    onToggle?.(true);
    setTimeout(() => {
      if (liturgySectionRef.current) {
        liturgySectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 350);
  }, [onToggle]);

  const goToToday = useCallback(() => {
    const today = new Date();
    const currentMonthName = allMonths[today.getMonth()];
    const dayOfMonth = today.getDate();

    if (selectedMonth !== currentMonthName) {
      const targetIndex = months.indexOf(currentMonthName);
      if (targetIndex !== -1) {
        const saintsForTodayMonth = saintsOfTheDay.filter(s => s.month === currentMonthName);
        const exactIndex = saintsForTodayMonth.findIndex(day => day.day === dayOfMonth);
        const fallbackIndex = saintsForTodayMonth.findIndex(day => day.day >= dayOfMonth);
        const targetSlide = exactIndex !== -1 ? exactIndex : (fallbackIndex !== -1 ? fallbackIndex : 0);

        pendingSlideRef.current = targetSlide;
        monthCarouselApi?.scrollTo(targetIndex);
      }
    } else {
      const saintsForTodayMonth = saintsOfTheDay.filter(s => s.month === currentMonthName);
      const exactIndex = saintsForTodayMonth.findIndex(day => day.day === dayOfMonth);
      const fallbackIndex = saintsForTodayMonth.findIndex(day => day.day >= dayOfMonth);
      const targetSlide = exactIndex !== -1 ? exactIndex : (fallbackIndex !== -1 ? fallbackIndex : 0);

      setCurrentSlide(targetSlide);
      setSelectedSaintInDayIndex(0);
    }

    if (openAccordion) {
      setOpenAccordion(false);
      onToggle?.(false);
    }
  }, [months, selectedMonth, monthCarouselApi, openAccordion, onToggle]);

  const selectSaintByDate = useCallback((month: string, day: number, saintIndex = 0) => {
    const saintsForTargetMonth = saintsOfTheDay.filter(s => s.month === month);
    const exactIndex = saintsForTargetMonth.findIndex(d => d.day === day);
    const targetSlide = exactIndex !== -1 ? exactIndex : 0;

    if (selectedMonth !== month) {
      const targetMonthIndex = months.indexOf(month);
      if (targetMonthIndex !== -1) {
        pendingSlideRef.current = targetSlide;
        pendingSaintIndexRef.current = saintIndex;
        pendingOpenRef.current = true;
        monthCarouselApi?.scrollTo(targetMonthIndex);
      }
    } else {
      setCurrentSlide(targetSlide);
      setSelectedSaintInDayIndex(saintIndex);
      setOpenAccordion(true);
      onToggle?.(true);
    }
  }, [months, selectedMonth, monthCarouselApi, onToggle]);

  useImperativeHandle(ref, () => ({
    navigate: handleNavigation,
    openAndScrollToLiturgy,
    goToToday,
    selectSaintByDate,
  }));

  const toggleAccordion = () => {
    const newOpenState = !openAccordion;
    setOpenAccordion(newOpenState);
    onToggle?.(newOpenState);
  };

  const rawDayData = saintsForCurrentMonth[currentSlide];

  // Regra de Ouro Litúrgica: A comemoração da data móvel SEMPRE tem prioridade absoluta,
  // aparecendo em primeiro lugar (índice 0) e com destaque à frente do santo fixo do dia.
  const dayData = useMemo(() => {
    if (!rawDayData) return null;
    const monthIndex = allMonths.indexOf(rawDayData.month);
    if (monthIndex === -1) return rawDayData;

    const currentYear = new Date().getFullYear();
    const date = new Date(currentYear, monthIndex, rawDayData.day);

    const prioritizedSaints = resolveSaintsWithPriority(rawDayData.saints, date);
    return {
      ...rawDayData,
      saints: prioritizedSaints
    };
  }, [rawDayData, allMonths]);

  const prevIsTodayRef = useRef<boolean | null>(null);
  useEffect(() => {
    if (!dayData) return;
    const now = new Date();
    const currentMonthName = allMonths[now.getMonth()];
    const todayNum = now.getDate();
    const isShowingToday = dayData.month === currentMonthName && dayData.day === todayNum;
    if (prevIsTodayRef.current !== isShowingToday) {
      prevIsTodayRef.current = isShowingToday;
      onIsTodayChange?.(isShowingToday);
    }
  }, [dayData, onIsTodayChange]);

  if (!hydrated || !selectedMonth) {
    return <SaintOfTheDaySkeleton />;
  }

  if (!dayData) {
    return <div className="p-4 text-center text-gray-500">Nenhum santo encontrado para este mês.</div>;
  }

  const isOpen = openAccordion;
  const safeIndex = Math.min(isOpen ? selectedSaintInDayIndex : 0, dayData.saints.length - 1);
  const currentSaintData = dayData.saints[safeIndex];

  /* Removed useMemo from here */

  return (
    <div className="p-4 md:p-6 bg-gray-100/70 backdrop-blur-sm rounded-xl shadow-lg relative border border-white/20">
      <div className="flex items-center justify-between mb-2">
        <Button variant="ghost" size="icon" onClick={() => monthCarouselApi?.scrollPrev()}><ChevronLeft /></Button>
        <div className="overflow-hidden w-full" ref={monthCarouselRef}>
          <div className="flex">
            {months.map((month) => (
              <div key={month} className="flex-[0_0_100%] min-w-0">
                <p className="text-lg font-brand text-center text-primary font-bold">{month}</p>
              </div>
            ))}
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={() => monthCarouselApi?.scrollNext()}><ChevronRight /></Button>
      </div>
      <div className={cn("px-2")}>
        <div className={cn("relative group", isOpen && "is-open")}>
          <button
            onClick={toggleAccordion}
            className={cn(
              "flex-1 rounded-lg shadow-md hover:shadow-lg transition-colors duration-200 w-full saint-day-trigger relative text-left overflow-hidden",
              isOpen ? "rounded-b-none p-3.5 sm:p-5 md:p-6 lg:p-7 is-open" : "h-[96px] sm:h-[104px] md:h-[112px] p-3 sm:p-4",
              triggerTheme
            )}
          >
            {/* Background container with overflow-hidden to clip the blurred image */}
            <div className={cn("absolute inset-0 overflow-hidden pointer-events-none transform-gpu", isOpen ? "rounded-t-lg" : "rounded-lg")}>
              {/* Blurred saint image background - ultra leve e ágil */}
              <img
                key={currentSaintData.imageUrl}
                src={getProxiedImageUrl(currentSaintData.imageUrl)}
                alt=""
                aria-hidden
                className="absolute inset-0 w-full h-full object-cover blur-[10px] md:blur-[40px] scale-110 md:scale-[2] opacity-45 pointer-events-none transform-gpu"
                style={{
                  objectPosition: (currentSaintData as any).imageObjectPosition ?? 'center',
                  transform: 'translateZ(0)'
                }}
              />
              {/* Theme-colored overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-current/20 to-current/40 opacity-60 pointer-events-none" />
            </div>

            <div className={cn("flex items-center gap-2.5 sm:gap-4 md:gap-6 text-left w-full min-w-0 max-w-full relative z-10", !isOpen && "h-full")}>
              <SaintImages
                saints={dayData.saints}
                isOpen={isOpen}
                selectedIndex={selectedSaintInDayIndex}
                onSelect={setSelectedSaintInDayIndex}
              />
              <div className={cn(
                "flex flex-1 flex-col min-w-0 max-w-full overflow-hidden saint-name-container",
                !isOpen ? "items-start justify-center h-full" : (isOpen && dayData.saints.length > 1 ? "items-start md:items-end" : "items-start justify-center")
              )}>
                <div className={cn(
                  "date-capsule w-fit self-start flex items-center gap-1.5 sm:gap-2 shrink-0 max-w-full overflow-hidden",
                  isOpen && "text-xs md:text-right"
                )}>
                  {currentSaintData.isMartyr && (
                    <span className="text-[7.5px] sm:text-[8.5px] md:text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-red-700 text-white shadow-sm uppercase tracking-wider leading-none shrink-0 inline-flex items-center">
                      Mártir
                    </span>
                  )}
                  <span className="truncate min-w-0 text-[11px] sm:text-xs md:text-sm font-bold leading-none">
                    {dayData.day} de {dayData.month}
                  </span>
                </div>
                <div className={cn(
                  "font-brand font-semibold text-left flex flex-wrap gap-x-2 gap-y-0.5 items-center w-full min-w-0 max-w-full overflow-hidden transition-all duration-300",
                  !isOpen ? "mt-1 sm:mt-1.5" : "mt-1.5 sm:mt-2",
                  isOpen && dayData.saints.length > 1 && "md:justify-end"
                )}>
                  {(() => {
                    const visibleSaints = dayData.saints.filter(
                      (_, idx) => !isOpen || dayData.saints.length === 1 || idx === selectedSaintInDayIndex
                    );

                    // Pré-cálculo de comprimentos combinados para determinar classes de fonte de forma uniforme
                    const combinedMainLength = visibleSaints.reduce((acc, s) => {
                      const { main } = formatSaintName(s.name, true, isOpen);
                      return acc + main.length;
                    }, 0);

                    const combinedAdditionalLength = visibleSaints.reduce((acc, s) => {
                      const { additional } = formatSaintName(s.name, true, isOpen);
                      return acc + (additional ? additional.length : 0);
                    }, 0);

                    const totalCombinedLength = combinedMainLength + combinedAdditionalLength;

                    let ampFontSizeClass = "text-xs sm:text-sm";

                    return visibleSaints.map((s, idx, filteredSaints) => {
                      const { main, additional } = formatSaintName(s.name, true, isOpen);
                      const mainLen = main.length;
                      const addLen = additional ? additional.length : 0;

                      let mainFontSizeClass = "";
                      let addFontSizeClass = "";

                      if (isOpen) {
                        // Modo ABERTO (Modal)
                        // Escala inteligente no mobile e desktop para fluidez e estabilidade
                        if (mainLen > 20) {
                          mainFontSizeClass = "text-sm sm:text-base md:text-xl lg:text-2xl";
                        } else if (mainLen > 14) {
                          mainFontSizeClass = "text-base sm:text-lg md:text-2xl lg:text-3xl";
                        } else if (mainLen > 9) {
                          mainFontSizeClass = "text-lg sm:text-xl md:text-3xl lg:text-4xl";
                        } else {
                          mainFontSizeClass = "text-xl sm:text-2xl md:text-3xl lg:text-4xl";
                        }

                        if (addLen > 24) {
                          addFontSizeClass = "text-[10px] sm:text-xs md:text-sm lg:text-base mt-0.5";
                        } else if (addLen > 16) {
                          addFontSizeClass = "text-[11px] sm:text-xs md:text-base lg:text-lg mt-0.5 sm:mt-1";
                        } else if (addLen > 9) {
                          addFontSizeClass = "text-xs sm:text-sm md:text-base lg:text-lg mt-0.5 sm:mt-1";
                        } else {
                          addFontSizeClass = "text-sm sm:text-base md:text-lg lg:text-xl mt-0.5 sm:mt-1";
                        }
                      } else {
                        // Modo FECHADO: Padronizado para a altura ideal (exatamente como Todos os Santos)
                        if (dayData.saints.length > 1) {
                          // Múltiplos santos no card fechado
                          if (totalCombinedLength > 30) {
                            mainFontSizeClass = "text-[10px] sm:text-xs md:text-sm";
                            addFontSizeClass = "text-[8.5px] sm:text-[9px] md:text-[11px] -mt-0.5";
                            ampFontSizeClass = "text-[10px] sm:text-xs";
                          } else if (totalCombinedLength > 20) {
                            mainFontSizeClass = "text-[11px] sm:text-xs md:text-sm";
                            addFontSizeClass = "text-[9px] sm:text-[10px] md:text-xs -mt-0.5";
                            ampFontSizeClass = "text-[10px] sm:text-xs";
                          } else {
                            mainFontSizeClass = "text-xs sm:text-sm md:text-base";
                            addFontSizeClass = "text-[9.5px] sm:text-xs md:text-sm -mt-0.5";
                            ampFontSizeClass = "text-xs sm:text-sm";
                          }
                        } else {
                          // Santo único no card fechado
                          const hasAdditional = Boolean(additional);

                          if (hasAdditional) {
                            // Tem subtítulo (ex: Solenidade de Todos os Santos)
                            if (mainLen > 18) {
                              mainFontSizeClass = "text-xs sm:text-sm md:text-base";
                            } else if (mainLen > 12) {
                              mainFontSizeClass = "text-[13px] sm:text-base md:text-lg";
                            } else {
                              mainFontSizeClass = "text-sm sm:text-base md:text-lg";
                            }

                            if (addLen > 22) {
                              addFontSizeClass = "text-[9px] sm:text-[10px] md:text-xs -mt-0.5";
                            } else if (addLen > 14) {
                              addFontSizeClass = "text-[10px] sm:text-[11px] md:text-xs -mt-0.5";
                            } else {
                              addFontSizeClass = "text-[10.5px] sm:text-xs md:text-sm -mt-0.5";
                            }
                          } else {
                            // NÃO tem subtítulo (ex: S. Evaristo)
                            // Dimensionamento perfeito que garante que nunca empurre o card
                            if (mainLen > 18) {
                              mainFontSizeClass = "text-xs sm:text-sm md:text-base";
                            } else if (mainLen > 12) {
                              mainFontSizeClass = "text-sm sm:text-base md:text-lg";
                            } else if (mainLen > 7) {
                              mainFontSizeClass = "text-base sm:text-lg md:text-xl";
                            } else {
                              mainFontSizeClass = "text-base sm:text-lg md:text-xl";
                            }
                          }
                        }
                      }

                      return (
                        <div
                          key={s.name}
                          className={cn(
                            "flex items-center gap-1.5 min-w-0 max-w-full transition-all duration-300",
                            isOpen ? "w-full mb-0.5 sm:mb-1" : ""
                          )}
                        >
                          <div className={cn(
                            "flex flex-col leading-tight min-w-0 max-w-full overflow-hidden items-start text-left",
                            isOpen && dayData.saints.length > 1 && "md:items-end md:text-right"
                          )}>
                            <span
                              className={cn(
                                "font-bold font-brand truncate whitespace-nowrap block max-w-full tracking-tight transition-all duration-300",
                                mainFontSizeClass
                              )}
                              title={main}
                            >
                              {main}
                            </span>
                            {additional && (
                              <span
                                className={cn(
                                  "font-normal opacity-90 truncate whitespace-nowrap block max-w-full tracking-normal transition-all duration-300",
                                  addFontSizeClass
                                )}
                                title={additional}
                              >
                                {additional}
                              </span>
                            )}
                          </div>
                          {idx < filteredSaints.length - 1 && (
                            <span className={cn("opacity-40 font-light px-0.5 shrink-0", ampFontSizeClass)}>&</span>
                          )}
                        </div>
                      );
                    });
                  })()}
                </div>
              </div>
              <ChevronDown className={cn("h-4 w-4 shrink-0 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.35,1)]", isOpen && "rotate-180", "text-primary-foreground")} />
            </div>
          </button>

          <div
            className={cn(
              "grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.25,1,0.35,1)] transform-gpu",
              isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr] pointer-events-none"
            )}
            style={{ willChange: 'grid-template-rows' }}
          >
            <div className="overflow-hidden min-h-0">
              <div
                className={cn(
                  "relative p-4 sm:p-6 pt-10 sm:pt-12 rounded-b-lg shadow-inner-top saint-day-content transition-all duration-700 ease-[cubic-bezier(0.25,1,0.35,1)]",
                  isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none",
                  triggerTheme === 'theme-green' ? 'theme-dark' : `theme-${theme}`
                )}
                style={triggerTheme === 'theme-green' ? { backgroundColor: '#14532d', color: 'white' } : undefined}
              >
                <ThemeSelector theme={theme} setTheme={setTheme} />

                {dayData.saints.length > 1 && (
                  <div className="mb-4 flex justify-center gap-2">
                    {dayData.saints.map((saint, saintIndex) => {
                      const isGreen = triggerTheme === 'theme-green';
                      const activeTheme = isGreen ? 'dark' : theme;

                      return (
                        <Button
                          key={saint.name}
                          variant={selectedSaintInDayIndex === saintIndex ? 'default' : 'outline'}
                          size="sm"
                          onClick={(e) => { e.stopPropagation(); setSelectedSaintInDayIndex(saintIndex); }}
                          className={cn(
                            'transition-all duration-200',
                            activeTheme === 'light'
                              ? selectedSaintInDayIndex === saintIndex
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-black/5 hover:bg-black/10 text-primary'
                              : selectedSaintInDayIndex === saintIndex
                                ? 'bg-accent text-accent-foreground'
                                : 'bg-white/10 hover:bg-white/20 text-white'
                          )}
                        >
                          <div className="flex flex-col items-center leading-tight">
                            <span className="font-bold">{formatSaintName(saint.name, true, true).main}</span>
                            {formatSaintName(saint.name, true, true).additional && (
                              <span className="text-[9px] font-normal opacity-80">{formatSaintName(saint.name, true, true).additional}</span>
                            )}
                          </div>
                        </Button>
                      );
                    })}
                  </div>
                )}

                <div className="p-1">
                  {currentSaintData && (
                    <div
                      className={cn("prose prose-sm max-w-none pt-4", getDropCapClass(currentSaintData.story))}
                      dangerouslySetInnerHTML={{ __html: currentSaintData.story }}
                    />
                  )}

                  {liturgicalData && liturgicalData.readings && (
                    <div ref={liturgySectionRef}>
                      <div className="mt-8 pt-6 border-t border-gray-200/50">
                        <div className="mb-4">
                          <h3 className="font-brand text-xl font-bold text-primary flex items-center gap-2 mb-1">
                            <span className="text-2xl">📖</span> Liturgia do Dia
                          </h3>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary uppercase tracking-wider border border-primary/20">
                              {seasonTranslation[liturgicalData.season] || liturgicalData.season}
                            </span>
                            {currentSaintData?.name ? (
                              <span className="text-sm font-medium text-gray-600 italic">
                                {currentSaintData.name}, rogai por nós
                              </span>
                            ) : liturgicalData.description ? (
                              <span className="text-sm font-medium text-gray-600 italic">
                                {liturgicalData.description}
                              </span>
                            ) : null}
                          </div>
                        </div>
                        <div className="bg-white/50 rounded-lg p-4 space-y-4 shadow-sm border border-gray-100/50">

                          {liturgicalData.readings.firstReading && (
                            <button
                              type="button"
                              onClick={() => setBibleModalData({ ref: liturgicalData.readings?.firstReading ?? '', label: '1ª Leitura' })}
                              className="w-full text-left group rounded-lg p-1.5 -m-1.5 hover:bg-amber-50/80 transition-colors cursor-pointer"
                            >
                              <span className="text-xs font-bold uppercase text-gray-500 tracking-wider flex items-center justify-between">
                                <span>1ª Leitura</span>
                                <span className="text-[10px] text-amber-700 font-semibold opacity-80 group-hover:opacity-100">📖 Ler (CNBB)</span>
                              </span>
                              <p className="font-medium text-gray-800 group-hover:text-amber-900">{liturgicalData.readings.firstReading}</p>
                            </button>
                          )}

                          {liturgicalData.readings.psalm && (
                            <button
                              type="button"
                              onClick={() => setBibleModalData({ ref: liturgicalData.readings?.psalm ?? '', label: 'Salmo Responsorial' })}
                              className="w-full text-left group rounded-lg p-1.5 -m-1.5 hover:bg-amber-50/80 transition-colors cursor-pointer"
                            >
                              <span className="text-xs font-bold uppercase text-gray-500 tracking-wider flex items-center justify-between">
                                <span>Salmo Responsorial</span>
                                <span className="text-[10px] text-amber-700 font-semibold opacity-80 group-hover:opacity-100">📖 Ler (CNBB)</span>
                              </span>
                              <p className="font-medium text-gray-800 group-hover:text-amber-900">{liturgicalData.readings.psalm}</p>
                              {(() => {
                                const psalmPassage = findBiblePassage(liturgicalData.readings?.psalm ?? '');
                                if (!psalmPassage?.title) return null;
                                return (
                                  <p className="text-xs text-gray-600 italic leading-snug mt-0.5 line-clamp-2">
                                    R.: {psalmPassage.title}
                                  </p>
                                );
                              })()}
                            </button>
                          )}

                          {liturgicalData.readings.secondReading && (
                            <button
                              type="button"
                              onClick={() => setBibleModalData({ ref: liturgicalData.readings?.secondReading ?? '', label: '2ª Leitura' })}
                              className="w-full text-left group rounded-lg p-1.5 -m-1.5 hover:bg-amber-50/80 transition-colors cursor-pointer"
                            >
                              <span className="text-xs font-bold uppercase text-gray-500 tracking-wider flex items-center justify-between">
                                <span>2ª Leitura</span>
                                <span className="text-[10px] text-amber-700 font-semibold opacity-80 group-hover:opacity-100">📖 Ler (CNBB)</span>
                              </span>
                              <p className="font-medium text-gray-800 group-hover:text-amber-900">{liturgicalData.readings.secondReading}</p>
                            </button>
                          )}

                          {liturgicalData.readings.gospel && (
                            <button
                              type="button"
                              onClick={() => setBibleModalData({ ref: liturgicalData.readings?.gospel ?? '', label: 'Evangelho do Dia' })}
                              className="w-full text-left group border-l-4 border-primary pl-3 py-1.5 bg-primary/5 hover:bg-primary/10 rounded-r-md transition-colors cursor-pointer"
                            >
                              <span className="text-xs font-bold uppercase text-primary tracking-wider flex items-center justify-between pr-2">
                                <span>Evangelho</span>
                                <span className="text-[10px] text-primary font-semibold">📖 Abrir na Bíblia (CNBB)</span>
                              </span>
                              <p className="font-bold text-gray-900 text-lg font-brand">{liturgicalData.readings.gospel}</p>
                            </button>
                          )}

                          <BibleModal
                            reference={bibleModalData?.ref || null}
                            label={bibleModalData?.label}
                            isOpen={!!bibleModalData}
                            onClose={() => setBibleModalData(null)}
                          />
                          <div className="mt-2 flex justify-center">
                            {(() => {
                              const colorKey = liturgicalData.color || 'Verde';
                              const colorDetail = LITURGICAL_COLORS_INFO[colorKey] || {
                                title: `Cor Litúrgica ${colorKey}`,
                                name: colorKey,
                                meaning: 'Na Igreja Católica, as cores litúrgicas manifestam visualmente os mistérios da fé celebrados ao longo do ano.',
                                usage: 'Conforme as orientações da Instrução Geral sobre o Missal Romano (IGMR).',
                                badgeClass: 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50',
                                dotClass: 'bg-gray-400',
                              };

                              return (
                                <Popover open={isLiturgicalColorInfoOpen} onOpenChange={setIsLiturgicalColorInfoOpen}>
                                  <PopoverTrigger asChild>
                                    <button
                                      type="button"
                                      onClick={() => setIsLiturgicalColorInfoOpen(prev => !prev)}
                                      onMouseEnter={handleColorMouseEnter}
                                      onMouseLeave={handleColorMouseLeave}
                                      className={cn(
                                        "text-xs px-2.5 py-1 rounded-full border inline-flex items-center gap-1.5 transition-all duration-200 cursor-pointer shadow-xs hover:scale-105 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-primary/20",
                                        colorDetail.badgeClass
                                      )}
                                      title="Clique ou passe o mouse para ver o significado da cor litúrgica"
                                      aria-label={`Significado da cor litúrgica ${colorKey}`}
                                    >
                                      <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", colorDetail.dotClass)} />
                                      <span>Cor Litúrgica: <strong>{colorKey}</strong></span>
                                      <Info className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity shrink-0" />
                                    </button>
                                  </PopoverTrigger>
                                  <PopoverContent
                                    side="top"
                                    align="center"
                                    sideOffset={8}
                                    onMouseEnter={handleColorMouseEnter}
                                    onMouseLeave={handleColorMouseLeave}
                                    className="z-50 w-72 sm:w-80 p-3.5 bg-white/95 backdrop-blur-md border border-stone-200 shadow-xl rounded-xl text-stone-800 text-left animate-in fade-in-0 zoom-in-95"
                                  >
                                    <div className="space-y-2 text-left">
                                      <div className="flex items-center gap-2 pb-1.5 border-b border-gray-100">
                                        <span className={cn("w-2.5 h-2.5 rounded-full shrink-0", colorDetail.dotClass)} />
                                        <h4 className="font-bold text-xs uppercase tracking-wider text-gray-900 font-brand">
                                          {colorDetail.title}
                                        </h4>
                                      </div>
                                      <div>
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-0.5">
                                          Significado Espiritual
                                        </span>
                                        <p className="text-xs text-gray-700 leading-relaxed">
                                          {colorDetail.meaning}
                                        </p>
                                      </div>
                                      <div className="pt-1.5 border-t border-gray-100">
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-0.5">
                                          Quando é usada
                                        </span>
                                        <p className="text-[11px] text-gray-600 leading-relaxed italic">
                                          {colorDetail.usage}
                                        </p>
                                      </div>
                                    </div>
                                  </PopoverContent>
                                </Popover>
                              );
                            })()}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

SaintOfTheDay.displayName = 'SaintOfTheDay';

export default SaintOfTheDay;

