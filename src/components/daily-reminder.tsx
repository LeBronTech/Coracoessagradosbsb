'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Bell, BellOff, BookOpen, Calendar, Heart, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

const STORAGE_REMINDERS_KEY = 'csbsb_reminders_v2';
const STORAGE_ACTIVE_NOVENA_KEY = 'csbsb_active_novena';
const STORAGE_LEGACY_ENABLED_KEY = 'csbsb_reminder_enabled';
const STORAGE_LEGACY_TIME_KEY = 'csbsb_reminder_time';

type ReminderCategoryKey =
  | 'activeNovena'
  | 'saintOfDay'
  | 'marianConsecration'
  | 'saintJosephConsecration';

interface ReminderItem {
  enabled: boolean;
  time: string;
  lastSent?: string;
}

type RemindersState = Record<ReminderCategoryKey, ReminderItem>;

interface ActiveNovenaInfo {
  id: string;
  title: string;
}

const DEFAULT_REMINDERS: RemindersState = {
  activeNovena: { enabled: false, time: '08:00' },
  saintOfDay: { enabled: false, time: '07:30' },
  marianConsecration: { enabled: false, time: '12:00' },
  saintJosephConsecration: { enabled: false, time: '19:00' },
};

const REMINDER_META: Array<{
  key: ReminderCategoryKey;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    key: 'activeNovena',
    label: 'Novena em execução',
    description: 'Lembrete para rezar a novena aberta atualmente.',
    icon: Sparkles,
  },
  {
    key: 'saintOfDay',
    label: 'Santo do Dia',
    description: 'Conferir a história e a oração do santo de hoje.',
    icon: Calendar,
  },
  {
    key: 'marianConsecration',
    label: 'Espaço Mariano / Consagração',
    description: 'Rezar a leitura e oração diária da Consagração Mariana.',
    icon: Heart,
  },
  {
    key: 'saintJosephConsecration',
    label: 'Consagração a São José',
    description: 'Acompanhar o dia atual da consagração a São José.',
    icon: BookOpen,
  },
];

export function DailyReminder() {
  const { toast } = useToast();
  const [mounted, setMounted] = useState(false);
  const [reminders, setReminders] = useState<RemindersState>(DEFAULT_REMINDERS);
  const [activeNovena, setActiveNovena] = useState<ActiveNovenaInfo | null>(null);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setMounted(true);
    timerRef.current = setTimeout(() => setExpanded(false), 4000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const savedRaw = localStorage.getItem(STORAGE_REMINDERS_KEY);
    if (savedRaw) {
      try {
        const parsed = JSON.parse(savedRaw) as Partial<RemindersState>;
        setReminders({
          activeNovena: { ...DEFAULT_REMINDERS.activeNovena, ...parsed.activeNovena },
          saintOfDay: { ...DEFAULT_REMINDERS.saintOfDay, ...parsed.saintOfDay },
          marianConsecration: { ...DEFAULT_REMINDERS.marianConsecration, ...parsed.marianConsecration },
          saintJosephConsecration: {
            ...DEFAULT_REMINDERS.saintJosephConsecration,
            ...parsed.saintJosephConsecration,
          },
        });
      } catch {
        // Ignora JSON inválido e mantém padrão
      }
    } else {
      const legacyEnabled = localStorage.getItem(STORAGE_LEGACY_ENABLED_KEY) === 'true';
      const legacyTime = localStorage.getItem(STORAGE_LEGACY_TIME_KEY);
      if (legacyEnabled || legacyTime) {
        setReminders((prev) => ({
          ...prev,
          activeNovena: {
            enabled: legacyEnabled,
            time: legacyTime || prev.activeNovena.time,
          },
        }));
      }
    }

    const loadActiveNovena = () => {
      const raw = localStorage.getItem(STORAGE_ACTIVE_NOVENA_KEY);
      if (!raw) {
        setActiveNovena(null);
        return;
      }
      try {
        const parsed = JSON.parse(raw) as ActiveNovenaInfo;
        if (parsed?.id && parsed?.title) {
          setActiveNovena(parsed);
        }
      } catch {
        setActiveNovena(null);
      }
    };

    loadActiveNovena();
    window.addEventListener('csbsb-active-novena-changed', loadActiveNovena);
    window.addEventListener('storage', loadActiveNovena);
    return () => {
      window.removeEventListener('csbsb-active-novena-changed', loadActiveNovena);
      window.removeEventListener('storage', loadActiveNovena);
    };
  }, []);

  const persistReminders = (next: RemindersState) => {
    setReminders(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_REMINDERS_KEY, JSON.stringify(next));
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;

    const hasAnyEnabled = Object.values(reminders).some((item) => item.enabled);
    if (!hasAnyEnabled) return;

    const sendNotification = async (title: string, body: string) => {
      const options = { body, icon: '/favicon.ico' };
      try {
        if ('serviceWorker' in navigator) {
          const reg = await navigator.serviceWorker.ready;
          if (reg && reg.showNotification) {
            await reg.showNotification(title, options);
            return;
          }
        }
      } catch {
        // Fallback para Notification API direta
      }
      new Notification(title, options);
    };

    const checkReminders = () => {
      if (Notification.permission !== 'granted') return;
      const now = new Date();
      const todayKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
      let changed = false;
      const nextState: RemindersState = { ...reminders };

      (Object.keys(reminders) as ReminderCategoryKey[]).forEach((key) => {
        const item = reminders[key];
        if (!item.enabled || item.lastSent === todayKey) return;

        const [targetH, targetM] = item.time.split(':').map(Number);
        if (now.getHours() > targetH || (now.getHours() === targetH && now.getMinutes() >= targetM)) {
          nextState[key] = { ...item, lastSent: todayKey };
          changed = true;

          if (key === 'activeNovena') {
            const novenaTitle = activeNovena?.title || 'sua novena';
            void sendNotification(
              'Corações Sagrados - Hora da Novena',
              `Lembrete para rezar: ${novenaTitle}.`
            );
          } else if (key === 'saintOfDay') {
            void sendNotification(
              'Corações Sagrados - Santo do Dia',
              'Reserve um momento para conferir o Santo do Dia e sua oração.'
            );
          } else if (key === 'marianConsecration') {
            void sendNotification(
              'Corações Sagrados - Espaço Mariano',
              'Hora da sua leitura e oração diária da Consagração Mariana.'
            );
          } else if (key === 'saintJosephConsecration') {
            void sendNotification(
              'Corações Sagrados - Consagração a São José',
              'Reserve um momento para o dia de hoje da Consagração a São José.'
            );
          }
        }
      });

      if (changed) {
        persistReminders(nextState);
      }
    };

    checkReminders();
    const interval = setInterval(checkReminders, 15_000);
    return () => clearInterval(interval);
  }, [reminders, activeNovena]);

  const handleToggleCategory = async (key: ReminderCategoryKey, label: string) => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      toast({
        title: 'Notificações não suportadas',
        description: 'Seu navegador não suporta notificações.',
        variant: 'destructive',
      });
      return;
    }

    const current = reminders[key];
    if (current.enabled) {
      persistReminders({
        ...reminders,
        [key]: { ...current, enabled: false },
      });
      toast({ title: `Lembrete desativado: ${label}` });
      return;
    }

    const permission =
      Notification.permission === 'granted'
        ? 'granted'
        : await Notification.requestPermission();

    if (permission !== 'granted') {
      toast({
        title: 'Permissão negada',
        description: 'Ative as notificações nas configurações do navegador para receber o lembrete.',
        variant: 'destructive',
      });
      return;
    }

    persistReminders({
      ...reminders,
      [key]: { ...current, enabled: true, lastSent: undefined },
    });
    toast({
      title: `Lembrete ativado: ${label}`,
      description: `Você será lembrado todos os dias às ${current.time}.`,
    });
  };

  const handleTimeChange = (key: ReminderCategoryKey, newTime: string) => {
    persistReminders({
      ...reminders,
      [key]: { ...reminders[key], time: newTime, lastSent: undefined },
    });
  };

  const activeCount = Object.values(reminders).filter((item) => item.enabled).length;
  const anyEnabled = activeCount > 0;
  const pathname = usePathname();

  if (!mounted || pathname?.startsWith('/espaco-mariano')) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          onMouseEnter={() => {
            if (timerRef.current) clearTimeout(timerRef.current);
            setExpanded(true);
          }}
          onMouseLeave={() => {
            if (timerRef.current) clearTimeout(timerRef.current);
            setExpanded(false);
          }}
          aria-label="Lembretes diários de oração"
          title={
            anyEnabled
              ? `${activeCount} ${activeCount === 1 ? 'lembrete ativo' : 'lembretes ativos'}`
              : 'Configurar lembretes de oração'
          }
          className="fixed bottom-4 right-4 z-40 flex items-center justify-center rounded-full bg-white/20 dark:bg-slate-900/20 backdrop-blur-md border border-white/30 dark:border-white/15 text-stone-800 dark:text-white shadow-lg hover:bg-white/30 transition-all duration-300 p-3 cursor-pointer"
        >
          {anyEnabled ? (
            <Bell className="h-4 w-4 shrink-0" />
          ) : (
            <BellOff className="h-4 w-4 shrink-0 opacity-80" />
          )}
          <span
            className={`overflow-hidden whitespace-nowrap text-xs font-semibold transition-[max-width,opacity,margin] duration-300 ease-in-out ${
              expanded ? 'max-w-[150px] opacity-100 ml-1.5' : 'max-w-0 opacity-0 ml-0 pointer-events-none'
            }`}
          >
            {anyEnabled ? `Lembretes (${activeCount})` : 'Lembretes'}
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Lembretes Diários de Oração</DialogTitle>
          <DialogDescription>
            Configure lembretes separados para a novena em execução e para os demais momentos de oração.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3 pt-2">
          {REMINDER_META.map(({ key, label, description, icon: Icon }) => {
            const item = reminders[key];
            const isNovena = key === 'activeNovena';
            return (
              <div
                key={key}
                className="rounded-xl border border-border/70 bg-muted/30 p-3 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <div className="mt-0.5 rounded-lg bg-primary/10 p-1.5 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold leading-tight">{label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {isNovena
                          ? activeNovena
                            ? `Atualmente aberta: ${activeNovena.title}`
                            : 'Nenhuma novena aberta no momento.'
                          : description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <input
                    id={`reminder-time-${key}`}
                    aria-label={`Horário para ${label}`}
                    type="time"
                    value={item.time}
                    onChange={(e) => handleTimeChange(key, e.target.value)}
                    className="rounded-md border border-input bg-background px-2.5 py-1 text-sm"
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant={item.enabled ? 'outline' : 'default'}
                    onClick={() => void handleToggleCategory(key, isNovena && activeNovena ? activeNovena.title : label)}
                  >
                    {item.enabled ? 'Desativar' : 'Ativar'}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
